import type { BoxMotif } from '~/data/shopBoxes'

interface ArtworkProps {
  motif: BoxMotif
  inkColor: string
  accentColor: string
}

/**
 * Unique Swiss/Bauhaus/Op-Art geometric cover artwork for each boxed software edition.
 * Decorative SVG — always paired with aria-hidden="true".
 */
export function SoftwareBoxArtwork({ motif, inkColor, accentColor }: ArtworkProps) {
  switch (motif) {
    case 'nb3-lab':
      return (
        <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
          {/* Gravity guide lines */}
          <line x1="20" y1="16" x2="160" y2="16" stroke={inkColor} strokeOpacity="0.3" strokeWidth="1" />
          <line x1="20" y1="104" x2="160" y2="104" stroke={inkColor} strokeOpacity="0.3" strokeWidth="1" />
          <line x1="90" y1="8" x2="90" y2="112" stroke={inkColor} strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 3" />
          {/* Layered prism & falling gravity orbs */}
          <polygon points="32,96 78,24 124,96" fill="none" stroke={inkColor} strokeWidth="2.2" />
          <polygon points="56,96 102,24 148,96" fill={inkColor} fillOpacity="0.16" stroke={accentColor} strokeWidth="2" />
          <circle cx="90" cy="40" r="11" fill={accentColor} />
          <circle cx="90" cy="66" r="15" fill={inkColor} />
          <circle cx="90" cy="94" r="6" fill={accentColor} />
          {/* Registration corner ticks */}
          <path d="M18 28 V18 H28 M152 18 H162 V28 M18 92 V102 H28 M152 102 H162 V92" fill="none" stroke={inkColor} strokeOpacity="0.55" strokeWidth="1.2" />
        </svg>
      )

    case 'f1-race-engineer':
      return (
        <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
          {/* Swiss chicane concentric arcs */}
          <path d="M18 102 C18 42, 74 22, 162 22" fill="none" stroke={inkColor} strokeWidth="7" strokeOpacity="0.22" />
          <path d="M18 102 C18 54, 74 36, 162 36" fill="none" stroke={inkColor} strokeWidth="2.5" />
          <path d="M18 102 C18 68, 74 52, 162 52" fill="none" stroke={accentColor} strokeWidth="3.5" />
          {/* Checkered telemetry blocks */}
          <rect x="116" y="70" width="12" height="12" fill={inkColor} />
          <rect x="128" y="82" width="12" height="12" fill={inkColor} />
          <rect x="140" y="70" width="12" height="12" fill={inkColor} />
          <rect x="152" y="82" width="12" height="12" fill={accentColor} />
          <rect x="128" y="70" width="12" height="12" fill={inkColor} fillOpacity="0.22" />
          <rect x="140" y="82" width="12" height="12" fill={inkColor} fillOpacity="0.22" />
          {/* Telemetry pulse */}
          <polyline
            points="22,88 46,88 54,72 64,98 74,78 86,88 104,88"
            fill="none"
            stroke={accentColor}
            strokeWidth="2.2"
          />
          <circle cx="152" cy="36" r="5" fill={accentColor} />
        </svg>
      )

    case 'drawlings-3d':
      return (
        <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
          {/* Flat paper sheet on left */}
          <rect x="20" y="24" width="52" height="72" fill="none" stroke={inkColor} strokeWidth="2" />
          <circle cx="46" cy="48" r="10" fill={accentColor} />
          <polygon points="32,82 46,60 60,82" fill={inkColor} />
          {/* Projection rays */}
          <line x1="72" y1="36" x2="96" y2="26" stroke={inkColor} strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="72" y1="84" x2="96" y2="94" stroke={inkColor} strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Isometric 3D cube emerging on right */}
          <polygon points="126,22 158,39 126,56 94,39" fill={inkColor} />
          <polygon points="94,39 126,56 126,96 94,79" fill={accentColor} />
          <polygon points="158,39 126,56 126,96 158,79" fill={inkColor} fillOpacity="0.25" stroke={inkColor} strokeWidth="2" />
          <circle cx="126" cy="39" r="5" fill="#F2C93B" />
        </svg>
      )

    case 'mcp-ui-shop':
      return (
        <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
          {/* Modular Swiss retail grid */}
          <rect x="22" y="18" width="38" height="38" fill={accentColor} />
          <rect x="66" y="18" width="38" height="38" fill="none" stroke={inkColor} strokeWidth="2" />
          <circle cx="85" cy="37" r="10" fill={inkColor} />
          <rect x="22" y="62" width="82" height="38" fill={inkColor} fillOpacity="0.14" stroke={inkColor} strokeWidth="1.5" />
          {/* Hang-tag silhouette + barcode bars */}
          <path d="M116 18 H158 V100 H116 Z" fill={inkColor} />
          <circle cx="137" cy="32" r="5" fill="#1A1A1C" />
          <rect x="124" y="48" width="4" height="40" fill="#1A1A1C" />
          <rect x="131" y="48" width="2" height="40" fill="#1A1A1C" />
          <rect x="136" y="48" width="6" height="40" fill={accentColor} />
          <rect x="145" y="48" width="3" height="40" fill="#1A1A1C" />
          <rect x="150" y="48" width="2" height="40" fill="#1A1A1C" />
          {/* Inner modular pill */}
          <line x1="34" y1="81" x2="92" y2="81" stroke={inkColor} strokeWidth="3" />
        </svg>
      )

    case 'mcp-expansions':
      return (
        <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
          {/* Concentric booster-pack diamonds */}
          <polygon points="90,10 156,60 90,110 24,60" fill="none" stroke={inkColor} strokeOpacity="0.35" strokeWidth="1.5" />
          <polygon points="90,22 140,60 90,98 40,60" fill="none" stroke={inkColor} strokeWidth="2.2" />
          <polygon points="90,34 124,60 90,86 56,60" fill={accentColor} />
          <polygon points="90,46 108,60 90,74 72,60" fill="#1D6B4A" />
          {/* Expansion burst ticks */}
          <line x1="18" y1="60" x2="34" y2="60" stroke={accentColor} strokeWidth="2.5" />
          <line x1="146" y1="60" x2="162" y2="60" stroke={accentColor} strokeWidth="2.5" />
          <circle cx="34" cy="24" r="4" fill={inkColor} fillOpacity="0.55" />
          <circle cx="146" cy="96" r="4" fill={inkColor} fillOpacity="0.55" />
        </svg>
      )

    case 'time-machine':
      return (
        <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
          {/* Op-art concentric temporal aperture */}
          <circle cx="90" cy="60" r="46" fill="none" stroke={inkColor} strokeOpacity="0.28" strokeWidth="2" />
          <circle cx="90" cy="60" r="34" fill="none" stroke={inkColor} strokeWidth="2.5" strokeDasharray="14 6" />
          <circle cx="90" cy="60" r="22" fill={inkColor} fillOpacity="0.18" stroke={accentColor} strokeWidth="2.5" />
          {/* Sliced era wedge */}
          <path d="M90 60 L90 14 A46 46 0 0 1 136 60 Z" fill={accentColor} fillOpacity="0.88" />
          <circle cx="90" cy="60" r="8" fill={inkColor} />
          {/* Crosshair ticks */}
          <line x1="24" y1="60" x2="40" y2="60" stroke={inkColor} strokeWidth="2" />
          <line x1="140" y1="60" x2="156" y2="60" stroke={inkColor} strokeWidth="2" />
          <line x1="90" y1="106" x2="90" y2="115" stroke={inkColor} strokeWidth="2" />
        </svg>
      )

    case 'city-quest':
      return (
        <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
          {/* Swiss transit street grid */}
          <path d="M22 30 H158 M22 60 H158 M22 90 H158" stroke={inkColor} strokeOpacity="0.22" strokeWidth="1.5" />
          <path d="M46 14 V106 M90 14 V106 M134 14 V106" stroke={inkColor} strokeOpacity="0.22" strokeWidth="1.5" />
          {/* Active quest route */}
          <polyline
            points="46,90 46,60 90,60 90,30 134,30 134,90"
            fill="none"
            stroke={accentColor}
            strokeWidth="4.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          {/* Waypoint rings */}
          <circle cx="46" cy="90" r="7" fill={inkColor} />
          <circle cx="90" cy="60" r="9" fill="#BE185D" stroke={inkColor} strokeWidth="3" />
          <circle cx="134" cy="30" r="7" fill={accentColor} />
          <rect x="127" y="83" width="14" height="14" fill={inkColor} />
        </svg>
      )

    case 'postman-mcp-events':
      return (
        <svg viewBox="0 0 180 120" className="w-full h-full" aria-hidden="true">
          {/* Webhook broadcast rings */}
          <circle cx="56" cy="60" r="40" fill="none" stroke={inkColor} strokeOpacity="0.22" strokeWidth="1.5" />
          <circle cx="56" cy="60" r="28" fill="none" stroke={inkColor} strokeOpacity="0.45" strokeWidth="2" />
          <circle cx="56" cy="60" r="16" fill="none" stroke={accentColor} strokeWidth="2.5" />
          <circle cx="56" cy="60" r="7" fill={accentColor} />
          {/* Event stream horizontal rails */}
          <line x1="88" y1="36" x2="158" y2="36" stroke={inkColor} strokeWidth="2.5" />
          <line x1="98" y1="60" x2="158" y2="60" stroke={accentColor} strokeWidth="3.5" />
          <line x1="88" y1="84" x2="158" y2="84" stroke={inkColor} strokeOpacity="0.55" strokeWidth="2.5" />
          {/* Event packet nodes */}
          <rect x="136" y="30" width="12" height="12" fill={inkColor} />
          <circle cx="122" cy="60" r="6" fill={accentColor} />
          <rect x="144" y="78" width="12" height="12" fill={inkColor} fillOpacity="0.55" />
        </svg>
      )
  }
}

interface OpticalDiscProps {
  modelNo: string
  shortTitle: string
  pigment: string
  accentColor: string
}

/**
 * Tactile mini optical disc graphic for the unfolded manual.
 * Rotates gently on hover ONLY when prefers-reduced-motion: no-preference.
 */
export function OpticalDiscBadge({ modelNo, shortTitle, pigment, accentColor }: OpticalDiscProps) {
  return (
    <div className="shop-disc-wrap" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="shop-disc-svg w-full h-full">
        <defs>
          <linearGradient id={`disc-sheen-${modelNo}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F3EC" />
            <stop offset="32%" stopColor="#E4E1D6" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="68%" stopColor="#D7D3C7" />
            <stop offset="100%" stopColor="#ECEAE1" />
          </linearGradient>
        </defs>
        {/* Outer polycarbonate disc */}
        <circle cx="60" cy="60" r="56" fill={`url(#disc-sheen-${modelNo})`} stroke="#BDB8AA" strokeWidth="1.2" />
        {/* Iridescent sheen bands */}
        <path d="M60 60 L14 34 A54 54 0 0 1 42 10 Z" fill={pigment} fillOpacity="0.16" />
        <path d="M60 60 L106 86 A54 54 0 0 1 78 110 Z" fill={accentColor} fillOpacity="0.24" />
        {/* Printed half-arc label band */}
        <path
          d="M12 60 A48 48 0 0 1 108 60"
          fill="none"
          stroke={pigment}
          strokeWidth="12"
        />
        {/* Fine track rings */}
        <circle cx="60" cy="60" r="41" fill="none" stroke="#161616" strokeOpacity="0.12" strokeWidth="0.8" />
        <circle cx="60" cy="60" r="24" fill="none" stroke="#161616" strokeOpacity="0.18" strokeWidth="0.8" />
        {/* Printed micro-typography */}
        <text
          x="60"
          y="91"
          textAnchor="middle"
          fill="#161616"
          fontSize="7"
          fontFamily="IBM Plex Mono, monospace"
          fontWeight="600"
          letterSpacing="1.2"
        >
          {modelNo} · COMPACT
        </text>
        <text
          x="60"
          y="101"
          textAnchor="middle"
          fill="#55524B"
          fontSize="5.8"
          fontFamily="IBM Plex Mono, monospace"
          letterSpacing="0.8"
        >
          {shortTitle.toUpperCase().slice(0, 14)}
        </text>
        {/* Inner clamping ring & spindle hole */}
        <circle cx="60" cy="60" r="16" fill="#E8E5DC" stroke="#BDB8AA" strokeWidth="1" />
        <circle cx="60" cy="60" r="9" fill="#FFFEFA" stroke="#BDB8AA" strokeWidth="1" />
      </svg>
    </div>
  )
}

/**
 * Tactile bent-wire metallic paperclip gripping the top edge of select software boxes.
 */
export function PaperclipMark() {
  return (
    <svg
      viewBox="0 0 24 44"
      className="w-4 h-7 text-[#5A5750]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M8 34 V10 A5 5 0 0 1 18 10 V31 A3 3 0 0 1 12 31 V14" />
    </svg>
  )
}
