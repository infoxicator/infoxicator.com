import type { TorchSettings } from '~/components/TorchStudio'

const vertexSource = `
attribute vec2 position;
varying vec2 screenUV;

void main() {
  screenUV = position * vec2(0.5, -0.5) + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const fragmentSource = `
precision mediump float;
varying vec2 screenUV;
uniform sampler2D albedoMap;
uniform sampler2D normalMap;
uniform sampler2D depthMap;
uniform vec2 pointerUV;
uniform vec2 crop;
uniform vec2 aspect;
uniform int preset;
uniform bool portrait;
uniform float intensity;
uniform float specular;
uniform int view;

const float depthScale = 0.58;
const float lightHeight = 0.79;

float visibility(vec2 uv, float surfaceHeight, vec2 lightUV, float screenDistance) {
  vec2 direction = lightUV - uv;
  // Trace toward the light through the depth field. Keep the trace local and soften
  // the occlusion threshold with distance to approximate a small area light.
  float reach = min(0.88, 0.66 / max(screenDistance, 0.02));
  // Portrait depth gradients need more separation before they count as blockers.
  float bias = portrait ? 0.036 : 0.024;
  float softness = portrait ? 0.105 : 0.079;
  float occlusion = 0.0;
  for (int i = 1; i <= 8; i++) {
    float t = float(i) * reach / 8.0;
    vec2 sampleUV = uv + direction * t;
    float heightAlongRay = mix(surfaceHeight, lightHeight, t);
    float blocker = texture2D(depthMap, sampleUV).r * depthScale;
    float excess = blocker - heightAlongRay;
    float inside = step(0.0, sampleUV.x) * step(sampleUV.x, 1.0)
                 * step(0.0, sampleUV.y) * step(sampleUV.y, 1.0);
    occlusion = max(occlusion, inside * smoothstep(bias, softness + t * 0.035, excess));
  }
  return mix(portrait ? 0.45 : 0.07, 1.0, 1.0 - occlusion);
}

vec3 illuminate(vec2 uv, float depth, vec3 normal, vec3 albedo, vec2 lamp, vec3 color, float power) {
  vec2 delta = (lamp - screenUV) * aspect;
  float distance = length(delta);
  float cone = 1.0 - smoothstep(0.12, 0.78, distance);
  float hotspot = 1.0 - smoothstep(0.0, 0.32, distance);
  if (cone <= 0.0) return vec3(0.0);

  float surfaceHeight = depth * depthScale;
  vec3 light = normalize(vec3(delta * vec2(1.0, -1.0) * 1.65, lightHeight - surfaceHeight));
  vec3 halfway = normalize(light + vec3(0.0, 0.0, 1.0));
  float lambert = max(dot(normal, light), 0.0);
  float diffuse = pow(lambert, 1.55);
  float glint = pow(max(dot(normal, halfway), 0.0), portrait ? 30.0 : 42.0) * smoothstep(0.0, 0.26, lambert);
  vec2 lightUV = (lamp - 0.5) * crop + 0.5;
  float shadow = visibility(uv, surfaceHeight, lightUV, distance);
  vec3 reflection = mix(color, vec3(1.0, 0.95, 0.88), 0.24);
  return (albedo * diffuse * color + glint * (portrait ? 0.48 : 0.62) * specular * reflection)
       * (cone * (1.0 + 0.36 * hotspot) * shadow * power * intensity);
}

void main() {
  vec2 uv = (screenUV - 0.5) * crop + 0.5;
  if (view == 1) {
    gl_FragColor = vec4(texture2D(normalMap, uv).rgb, 1.0);
    return;
  }
  float depth = texture2D(depthMap, uv).r;
  if (view == 2) {
    gl_FragColor = vec4(vec3(depth), 1.0);
    return;
  }

  vec2 sway = clamp(pointerUV - 0.5, -0.6, 0.6);
  uv = clamp(uv + sway * crop * (depth - 0.45) * 0.024, 0.5 - crop * 0.5, 0.5 + crop * 0.5);
  depth = texture2D(depthMap, uv).r;
  vec3 albedo = pow(texture2D(albedoMap, uv).rgb, vec3(2.2));
  vec3 normal = normalize(texture2D(normalMap, uv).rgb * 2.0 - 1.0 + vec3(0.0, 0.0, 0.001));
  // Cool, low-level fill, expressed in display space before linearizing.
  vec3 fill = preset == 2 ? vec3(0.10, 0.12, 0.23) : vec3(0.12, 0.15, 0.21);
  if (portrait) fill = mix(fill, vec3(0.20, 0.23, 0.29), 0.55);
  vec3 lit = albedo * pow(fill, vec3(2.2));
  if (preset == 1) {
    vec2 rim = vec2(1.0 - pointerUV.x, 1.0 - pointerUV.y) + vec2(0.10, 0.12);
    lit += illuminate(uv, depth, normal, albedo, pointerUV, vec3(0.04, 0.85, 1.0), 1.85);
    lit += illuminate(uv, depth, normal, albedo, rim, vec3(1.0, 0.035, 0.55), 1.55);
  } else {
    // #FFE135 converted from sRGB to linear light.
    vec3 key = preset == 2 ? vec3(1.0, 0.753, 0.036) : vec3(1.0, 0.61, 0.30);
    lit += illuminate(uv, depth, normal, albedo, pointerUV, key, 1.9);
  }

  // Preserve the linear midtones, then ease bright peaks into a filmic shoulder.
  // Scale RGB together so the shoulder preserves the hue of the key.
  float peak = max(max(lit.r, lit.g), lit.b);
  float shoulder = 0.5 + 0.5 * (1.0 - exp(-2.0 * max(peak - 0.5, 0.0)));
  lit *= min(1.0, shoulder / max(peak, 0.0001));
  gl_FragColor = vec4(pow(max(lit, 0.0), vec3(1.0 / 2.2)), 1.0);
}
`

export function createRelighter(
  gl: WebGLRenderingContext,
  images: [HTMLImageElement, HTMLImageElement, HTMLImageElement],
  fit?: 'cover'
) {
  const program = gl.createProgram()
  const vertices = gl.createBuffer()
  const textures: WebGLTexture[] = []

  function dispose() {
    gl.useProgram(null)
    for (const texture of textures) gl.deleteTexture(texture)
    gl.deleteBuffer(vertices)
    gl.deleteProgram(program)
  }

  try {
    if (!program || !vertices) throw new Error('WebGL resource allocation failed')
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
      const shader = gl.createShader(type)
      if (!shader) throw new Error('WebGL shader allocation failed')
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      const compiled = gl.getShaderParameter(shader, gl.COMPILE_STATUS)
      if (compiled) gl.attachShader(program, shader)
      gl.deleteShader(shader)
      if (!compiled) throw new Error('WebGL shader compilation failed')
    }

    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('WebGL program linking failed')
    gl.useProgram(program)

    const position = gl.getAttribLocation(program, 'position')
    gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
    const samplers = ['albedoMap', 'normalMap', 'depthMap']
    images.forEach((image, index) => {
      const texture = gl.createTexture()
      if (!texture) throw new Error('WebGL texture allocation failed')
      textures.push(texture)
      gl.activeTexture(gl.TEXTURE0 + index)
      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
      gl.uniform1i(gl.getUniformLocation(program, samplers[index]), index)
    })

    if (gl.getError() !== gl.NO_ERROR) throw new Error('WebGL texture upload failed')

    const pointer = gl.getUniformLocation(program, 'pointerUV')
    const crop = gl.getUniformLocation(program, 'crop')
    const aspect = gl.getUniformLocation(program, 'aspect')
    gl.uniform1i(gl.getUniformLocation(program, 'portrait'), images[0].getAttribute('src') === '/profile.jpg' ? 1 : 0)
    const lightPreset = gl.getUniformLocation(program, 'preset')
    const beamIntensity = gl.getUniformLocation(program, 'intensity')
    const specularStrength = gl.getUniformLocation(program, 'specular')
    const viewMode = gl.getUniformLocation(program, 'view')
    const imageAspect = images[0].naturalWidth / images[0].naturalHeight

    return {
      draw(
        width: number, height: number, cssWidth: number, cssHeight: number,
        x: number, y: number, { preset, view, intensity, specular }: TorchSettings
      ) {
        const viewportAspect = cssWidth / cssHeight
        const shortEdge = Math.min(cssWidth, cssHeight)
        const scale = fit === 'cover' ? viewportAspect / imageAspect : 1
        gl.viewport(0, 0, width, height)
        gl.uniform2f(pointer, x, y)
        gl.uniform2f(crop, Math.min(1, scale), Math.min(1, 1 / scale))
        gl.uniform2f(aspect, cssWidth / shortEdge, cssHeight / shortEdge)
        gl.uniform1i(lightPreset, preset === 'neon' ? 1 : preset === 'banana' ? 2 : 0)
        gl.uniform1f(beamIntensity, intensity)
        gl.uniform1f(specularStrength, specular)
        gl.uniform1i(viewMode, view === 'normals' ? 1 : view === 'depth' ? 2 : 0)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      },
      dispose,
    }
  } catch (error) {
    dispose()
    throw error
  }
}
