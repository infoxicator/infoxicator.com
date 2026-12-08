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

void main() {
  // Work in display space for the light, and in image space for texture sampling.
  vec2 delta = (pointerUV - screenUV) * aspect * vec2(1.0, -1.0);
  vec2 uv = (screenUV - 0.5) * crop + 0.5;
  float depth = texture2D(depthMap, uv).r;
  vec2 parallax = clamp(delta * vec2(1.0, -1.0), -0.5, 0.5);
  uv += parallax * crop * (depth - 0.35) * 0.025;

  vec3 albedo = texture2D(albedoMap, uv).rgb;
  vec3 encodedNormal = texture2D(normalMap, uv).rgb * 2.0 - 1.0;
  vec3 normal = normalize(encodedNormal + vec3(0.0, 0.0, 0.001));
  vec3 light = normalize(vec3(delta, 0.55 - depth * 0.24));
  vec3 halfVector = normalize(light + vec3(0.0, 0.0, 1.0));

  float diffuse = max(dot(normal, light), 0.0);
  float specular = pow(max(dot(normal, halfVector), 0.0), 26.0) * diffuse;
  float beam = 1.0 - smoothstep(0.07, 0.95, length(delta));
  vec3 tungsten = vec3(1.0, 0.74, 0.46);
  vec3 linearAlbedo = pow(albedo, vec3(2.2));
  vec3 lit = linearAlbedo * (vec3(0.23) + tungsten * beam * (0.16 + 1.05 * diffuse));
  lit += tungsten * beam * specular * 0.15;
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
    const imageAspect = images[0].naturalWidth / images[0].naturalHeight

    return {
      draw(width: number, height: number, x: number, y: number) {
        const viewportAspect = width / height
        const shortEdge = Math.min(width, height)
        const scale = fit === 'cover' ? viewportAspect / imageAspect : 1
        gl.viewport(0, 0, width, height)
        gl.uniform2f(pointer, x, y)
        gl.uniform2f(crop, Math.min(1, scale), Math.min(1, 1 / scale))
        gl.uniform2f(aspect, width / shortEdge, height / shortEdge)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      },
      dispose,
    }
  } catch (error) {
    dispose()
    throw error
  }
}
