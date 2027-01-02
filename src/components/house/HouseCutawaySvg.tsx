import * as React from 'react'
import { HOUSE_ROOMS, type HouseRoomId } from '~/data/houseRooms'

interface HouseCutawaySvgProps {
  activeRoom: HouseRoomId
  onSelectRoom: (id: HouseRoomId) => void
}

const ROOM_HOTSPOTS: Record<
  HouseRoomId,
  { left: string; top: string; width: string; height: string; label: string; number: string }
> = {
  'echo-spot': {
    left: '12.73%',
    top: '25.31%',
    width: '36.59%',
    height: '28.44%',
    label: 'Inspect Room 01: Echo Spot Desk (Second Floor West Loft)',
    number: '01',
  },
  'agent-board': {
    left: '50.68%',
    top: '25.31%',
    width: '36.59%',
    height: '28.44%',
    label: 'Inspect Room 02: Agent Discussion Board (Second Floor East Studio)',
    number: '02',
  },
  'f1-pit-wall': {
    left: '12.73%',
    top: '56.25%',
    width: '36.59%',
    height: '30.31%',
    label: 'Inspect Room 03: F1 Pit Wall (Ground Floor West Telemetry)',
    number: '03',
  },
  'skills-shelf': {
    left: '50.68%',
    top: '56.25%',
    width: '36.59%',
    height: '30.31%',
    label: 'Inspect Room 04: Skills-over-MCP Shelf (Ground Floor East Library)',
    number: '04',
  },
}

export function HouseCutawaySvg({ activeRoom, onSelectRoom }: HouseCutawaySvgProps) {
  const [hoveredRoom, setHoveredRoom] = React.useState<HouseRoomId | null>(null)

  const roomOpacity = (id: HouseRoomId) => {
    if (activeRoom === id) return 1
    if (hoveredRoom === id) return 0.96
    return 0.78
  }

  return (
    <div className="house-cutaway-frame relative w-full select-none">
      {/* Architectural SVG Cutaway Illustration (decorative; paired with real accessible <button> hotspots below) */}
      <svg
        viewBox="0 0 880 640"
        className="w-full h-auto block"
        aria-hidden="true"
        role="presentation"
      >
        <defs>
          {/* Terracotta roof scalloped tile pattern */}
          <pattern id="riso-roof-tiles" width="24" height="16" patternUnits="userSpaceOnUse">
            <rect width="24" height="16" fill="#C2410C" />
            <path
              d="M0 16 Q6 6 12 16 Q18 6 24 16"
              fill="none"
              stroke="#9A3412"
              strokeWidth="1.2"
              opacity="0.7"
            />
            <path
              d="M-12 8 Q-6 -2 0 8 Q6 -2 12 8 Q18 -2 24 8"
              fill="none"
              stroke="#EA580C"
              strokeWidth="0.9"
              opacity="0.45"
            />
          </pattern>

          {/* Architectural masonry wall hatch */}
          <pattern id="riso-wall-hatch" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#E6DCC8" />
            <path d="M-2 8 L8 -2 M2 10 L10 2" stroke="#1E293B" strokeWidth="0.7" opacity="0.28" />
          </pattern>

          {/* Subtle drafting blueprint grid */}
          <pattern id="riso-draft-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#1E293B"
              strokeWidth="0.4"
              opacity="0.08"
            />
          </pattern>

          {/* Subtle loft beadboard */}
          <pattern id="riso-beadboard" width="14" height="20" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="20" stroke="#B45309" strokeWidth="0.6" opacity="0.14" />
          </pattern>

          {/* Subtle sage dot grain */}
          <pattern id="riso-sage-dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.65" fill="#3F6212" opacity="0.16" />
            <circle cx="7" cy="7" r="0.65" fill="#3F6212" opacity="0.1" />
          </pattern>

          {/* Corkboard texture */}
          <pattern id="riso-cork" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#DFC39D" />
            <circle cx="2" cy="3" r="0.7" fill="#9A6B36" opacity="0.32" />
            <circle cx="6" cy="6" r="0.6" fill="#7C4F20" opacity="0.24" />
          </pattern>
        </defs>

        {/* Outer Vellum Sheet Background */}
        <rect x="0" y="0" width="880" height="640" fill="#F6F1E7" />
        <rect x="16" y="16" width="848" height="608" fill="url(#riso-draft-grid)" />

        {/* Architectural Plate Double Border */}
        <rect x="16" y="16" width="848" height="608" fill="none" stroke="#1E293B" strokeWidth="1.5" />
        <rect x="22" y="22" width="836" height="596" fill="none" stroke="#1E293B" strokeWidth="0.6" opacity="0.6" />

        {/* Corner Registration Marks */}
        <g stroke="#1E293B" strokeWidth="1">
          <path d="M16 34 H28 M34 16 V28" />
          <path d="M864 34 H852 M846 16 V28" />
          <path d="M16 606 H28 M34 624 V612" />
          <path d="M864 606 H852 M846 624 V612" />
        </g>

        {/* Left Elevation Dimension Rail */}
        <g fill="#576475" stroke="#576475" fontFamily="'IBM Plex Mono', monospace" fontSize="8.5">
          <line x1="66" y1="56" x2="66" y2="556" strokeWidth="0.75" strokeDasharray="2 2" />
          {/* Ridge */}
          <line x1="58" y1="56" x2="76" y2="56" strokeWidth="0.9" />
          <text x="30" y="59" stroke="none">+9.2m</text>
          {/* Eaves */}
          <line x1="58" y1="162" x2="88" y2="162" strokeWidth="0.9" />
          <text x="30" y="165" stroke="none">+6.8m</text>
          {/* Second floor */}
          <line x1="58" y1="352" x2="88" y2="352" strokeWidth="0.9" />
          <text x="30" y="355" stroke="none">+3.4m</text>
          {/* Ground datum */}
          <line x1="58" y1="556" x2="88" y2="556" strokeWidth="1.1" stroke="#1E293B" />
          <circle cx="66" cy="556" r="3" fill="#F6F1E7" stroke="#1E293B" strokeWidth="1" />
          <text x="30" y="559" stroke="none" fill="#1E293B" fontWeight="600">0.0m</text>
        </g>

        {/* Top-Right Architectural Plate Stamp */}
        <g fontFamily="'IBM Plex Mono', monospace" fill="#576475" fontSize="8.5">
          <text x="842" y="42" textAnchor="end" letterSpacing="1.2">
            SECTION A-A · LONDON TERRACE
          </text>
          <text x="842" y="55" textAnchor="end" fill="#B45309" fontSize="8">
            MCP EVENTS CONDUIT SHOWN IN OCHRE
          </text>
        </g>

        {/* Chimney Stack (Left Roof) */}
        <g>
          {/* Subtle riso smoke wisps */}
          <path
            d="M164 26 Q168 18 162 12 M182 28 Q188 20 183 14"
            fill="none"
            stroke="#576475"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.45"
          />
          {/* Terracotta chimney pots */}
          <rect x="157" y="30" width="12" height="14" rx="1" fill="#C2410C" stroke="#1E293B" strokeWidth="1.2" />
          <rect x="177" y="30" width="12" height="14" rx="1" fill="#C2410C" stroke="#1E293B" strokeWidth="1.2" />
          <rect x="155" y="29" width="16" height="3" fill="#9A3412" stroke="#1E293B" strokeWidth="1" />
          <rect x="175" y="29" width="16" height="3" fill="#9A3412" stroke="#1E293B" strokeWidth="1" />
          {/* Brick chimney body */}
          <rect x="148" y="44" width="50" height="58" fill="#B9481E" stroke="#1E293B" strokeWidth="1.5" />
          <line x1="148" y1="56" x2="198" y2="56" stroke="#1E293B" strokeWidth="0.7" opacity="0.5" />
          <line x1="148" y1="68" x2="198" y2="68" stroke="#1E293B" strokeWidth="0.7" opacity="0.5" />
          <line x1="148" y1="80" x2="198" y2="80" stroke="#1E293B" strokeWidth="0.7" opacity="0.5" />
          <rect x="144" y="42" width="58" height="5" fill="#EDE4D3" stroke="#1E293B" strokeWidth="1.2" />
        </g>

        {/* Pitched Terracotta Brick Roof */}
        <g>
          <polygon
            points="72,150 184,56 696,56 808,150"
            fill="url(#riso-roof-tiles)"
            stroke="#1E293B"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Roof ridge cap */}
          <rect x="180" y="51" width="520" height="7" rx="2" fill="#9A3412" stroke="#1E293B" strokeWidth="1.4" />
          {/* Gable Center Pediment / House Plaque */}
          <polygon
            points="356,148 440,74 524,148"
            fill="#F6F1E7"
            stroke="#1E293B"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <polygon
            points="366,144 440,82 514,144"
            fill="#EDE4D3"
            stroke="#1E293B"
            strokeWidth="0.9"
          />
          {/* Small Ocular Attic Window in Pediment */}
          <circle cx="440" cy="112" r="14" fill="#1E293B" stroke="#1E293B" strokeWidth="1.4" />
          <circle cx="440" cy="112" r="11" fill="#FEF3C7" opacity="0.88" />
          <line x1="440" y1="101" x2="440" y2="123" stroke="#1E293B" strokeWidth="1.1" />
          <line x1="429" y1="112" x2="451" y2="112" stroke="#1E293B" strokeWidth="1.1" />
          {/* Brass House Nameplate */}
          <rect x="387" y="131" width="106" height="13" rx="1.5" fill="#B45309" stroke="#1E293B" strokeWidth="1" />
          <text
            x="440"
            y="140.5"
            textAnchor="middle"
            fill="#FBF8F1"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="7.2"
            fontWeight="600"
            letterSpacing="0.9"
          >
            NO. 03 · AGENTS
          </text>
          {/* Roof Eaves Cornice */}
          <rect x="84" y="148" width="712" height="14" fill="#EDE4D3" stroke="#1E293B" strokeWidth="1.8" />
          <line x1="88" y1="154" x2="792" y2="154" stroke="#1E293B" strokeWidth="0.7" opacity="0.5" />
        </g>

        {/* Structural Masonry Exterior Walls + Floor Slabs */}
        <g>
          {/* Left exterior cutaway wall */}
          <rect x="96" y="162" width="16" height="394" fill="url(#riso-wall-hatch)" stroke="#1E293B" strokeWidth="1.8" />
          {/* Right exterior cutaway wall */}
          <rect x="768" y="162" width="16" height="394" fill="url(#riso-wall-hatch)" stroke="#1E293B" strokeWidth="1.8" />
          {/* Central dividing wall */}
          <rect x="434" y="162" width="12" height="394" fill="#E6DCC8" stroke="#1E293B" strokeWidth="1.6" />
          {/* Second-floor timber joist slab */}
          <rect x="96" y="344" width="688" height="16" fill="#DDD0B8" stroke="#1E293B" strokeWidth="1.8" />
          {/* Joist end-grain markers */}
          {[132, 180, 228, 276, 324, 372, 412, 468, 516, 564, 612, 660, 708, 748].map((x) => (
            <rect
              key={x}
              x={x}
              y="348"
              width="8"
              height="8"
              fill="#B45309"
              opacity="0.28"
              stroke="#1E293B"
              strokeWidth="0.6"
            />
          ))}
        </g>

        {/* ================================================================
            ROOM 01 (UPPER LEFT): ECHO SPOT DESK — x=112..434, y=162..344
           ================================================================ */}
        <g
          opacity={roomOpacity('echo-spot')}
          className="house-svg-room"
        >
          <rect x="112" y="162" width="322" height="182" fill="#FBF8F1" />
          <rect x="112" y="162" width="322" height="182" fill="url(#riso-beadboard)" />

          {/* Warm skylight sunbeam */}
          <polygon points="130,162 214,162 262,344 136,344" fill="#FEF3C7" opacity="0.34" />
          {/* Sloped skylight frame */}
          <rect x="132" y="166" width="82" height="10" fill="#DDE6ED" stroke="#1E293B" strokeWidth="1.2" />
          <line x1="173" y1="166" x2="173" y2="176" stroke="#1E293B" strokeWidth="1" />

          {/* Wall note: NO LAPTOP / TAILSCALE framed blueprint */}
          <g transform="translate(318, 192)">
            <rect width="92" height="46" rx="2" fill="#F6F1E7" stroke="#1E293B" strokeWidth="1.2" />
            {/* Tiny laptop icon crossed out */}
            <rect x="12" y="12" width="18" height="12" rx="1" fill="none" stroke="#1E293B" strokeWidth="1" />
            <line x1="9" y1="25" x2="33" y2="25" stroke="#1E293B" strokeWidth="1.2" />
            <line x1="11" y1="27" x2="31" y2="10" stroke="#C2410C" strokeWidth="1.6" />
            <text x="38" y="19" fontFamily="'IBM Plex Mono', monospace" fontSize="6.5" fontWeight="600" fill="#1E293B">
              NO LAPTOP
            </text>
            <text x="38" y="29" fontFamily="'IBM Plex Mono', monospace" fontSize="6" fill="#576475">
              ON TAILSCALE
            </text>
            <text x="12" y="39" fontFamily="'IBM Plex Mono', monospace" fontSize="5.6" fill="#B45309">
              MCP EVENTS DIRECT
            </text>
          </g>

          {/* Small floating bookshelf on left wall */}
          <g>
            <rect x="126" y="218" width="66" height="5" fill="#B45309" stroke="#1E293B" strokeWidth="1" />
            <rect x="132" y="198" width="9" height="20" fill="#3F6212" stroke="#1E293B" strokeWidth="0.9" />
            <rect x="142" y="201" width="8" height="17" fill="#C2410C" stroke="#1E293B" strokeWidth="0.9" />
            <rect x="151" y="196" width="10" height="22" fill="#1E293B" stroke="#1E293B" strokeWidth="0.9" />
            {/* Tiny potted sage plant */}
            <polygon points="170,218 184,218 182,208 172,208" fill="#C2410C" stroke="#1E293B" strokeWidth="0.9" />
            <path d="M177 208 Q170 198 175 194 Q179 200 177 208 Z" fill="#3F6212" />
            <path d="M177 208 Q185 198 181 193 Q177 199 177 208 Z" fill="#658438" />
          </g>

          {/* Wooden Desk */}
          <g>
            {/* Desk legs */}
            <line x1="176" y1="286" x2="168" y2="344" stroke="#1E293B" strokeWidth="3.2" />
            <line x1="382" y1="286" x2="390" y2="344" stroke="#1E293B" strokeWidth="3.2" />
            {/* Desk surface */}
            <rect x="164" y="278" width="230" height="10" rx="1.5" fill="#C99B66" stroke="#1E293B" strokeWidth="1.5" />
            {/* Drawer unit */}
            <rect x="318" y="288" width="60" height="32" fill="#DFC39D" stroke="#1E293B" strokeWidth="1.3" />
            <line x1="318" y1="304" x2="378" y2="304" stroke="#1E293B" strokeWidth="1" />
            <circle cx="348" cy="296" r="2" fill="#B45309" />
            <circle cx="348" cy="312" r="2" fill="#B45309" />
          </g>

          {/* Articulated Brass Desk Lamp */}
          <g>
            <rect x="178" y="272" width="24" height="6" rx="2" fill="#1E293B" />
            <path d="M190 272 L182 246 L204 232" fill="none" stroke="#B45309" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <polygon points="199,226 218,236 211,245 196,236" fill="#C2410C" stroke="#1E293B" strokeWidth="1.2" />
          </g>

          {/* HERO OBJECT: Amazon Alexa Echo Spot on Desk */}
          <g>
            {/* Subtle MCP Event ripple arcs above Echo Spot */}
            <path
              d="M254 224 A28 28 0 0 1 300 224"
              fill="none"
              stroke="#B45309"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
            <path
              d="M244 216 A38 38 0 0 1 310 216"
              fill="none"
              stroke="#B45309"
              strokeWidth="0.9"
              strokeDasharray="2 3"
              opacity="0.7"
            />
            {/* Echo Spot flat base & spherical casing */}
            <path
              d="M254 277 C248 269 248 251 256 242 C264 234 290 234 298 242 C306 251 306 269 300 277 Z"
              fill="#1E293B"
              stroke="#1E293B"
              strokeWidth="1.6"
            />
            {/* Circular screen */}
            <circle cx="277" cy="257" r="17" fill="#FBF8F1" stroke="#B45309" strokeWidth="1.5" />
            {/* Three agent presence dots inside the round screen: GrokBot, Muse, Dot */}
            <circle cx="269" cy="255" r="3.2" fill="#C2410C" />
            <circle cx="277" cy="251" r="3.2" fill="#3F6212" />
            <circle cx="285" cy="255" r="3.2" fill="#B45309" />
            <text
              x="277"
              y="267"
              textAnchor="middle"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="4.8"
              fontWeight="600"
              fill="#1E293B"
            >
              G · M · D
            </text>
            {/* Tiny nameplate under Echo Spot */}
            <text
              x="277"
              y="301"
              textAnchor="middle"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="7"
              fontWeight="600"
              fill="#1E293B"
            >
              ECHO SPOT
            </text>
            <text
              x="277"
              y="311"
              textAnchor="middle"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="6"
              fill="#576475"
            >
              GrokBot · Muse · Dot
            </text>
          </g>

          {/* Coffee Mug on Desk */}
          <g transform="translate(342, 262)">
            <rect x="0" y="2" width="13" height="14" rx="1.5" fill="#F6F1E7" stroke="#1E293B" strokeWidth="1.2" />
            <path d="M13 5 Q18 5 18 9 Q18 13 13 13" fill="none" stroke="#1E293B" strokeWidth="1.2" />
            <path d="M4 -2 Q6 -6 4 -9 M9 -2 Q11 -6 9 -9" fill="none" stroke="#B45309" strokeWidth="0.9" opacity="0.6" />
          </g>

          {/* Room 01 Architectural Plate Tag */}
          <g transform="translate(122, 322)">
            <rect width="122" height="16" rx="2" fill={activeRoom === 'echo-spot' ? '#B45309' : '#1E293B'} />
            <text
              x="7"
              y="11"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="7.5"
              fontWeight="600"
              fill="#FBF8F1"
              letterSpacing="0.5"
            >
              01 · ECHO SPOT DESK
            </text>
          </g>

          {/* Active room architectural corner highlight */}
          {activeRoom === 'echo-spot' && (
            <rect
              x="114"
              y="164"
              width="318"
              height="178"
              fill="none"
              stroke="#B45309"
              strokeWidth="2.5"
              strokeDasharray="6 3"
            />
          )}
        </g>

        {/* ================================================================
            ROOM 02 (UPPER RIGHT): AGENT DISCUSSION BOARD — x=446..768, y=162..344
           ================================================================ */}
        <g
          opacity={roomOpacity('agent-board')}
          className="house-svg-room"
        >
          <rect x="446" y="162" width="322" height="182" fill="#F4F5EC" />
          <rect x="446" y="162" width="322" height="182" fill="url(#riso-sage-dots)" />

          {/* Tall London Terrace Sash Window (Far Right) */}
          <g transform="translate(706, 184)">
            <rect width="46" height="96" rx="2" fill="#DCE7EE" stroke="#1E293B" strokeWidth="1.5" />
            {/* Distant London roofline silhouette */}
            <path d="M2 74 L14 62 L24 70 L34 58 L44 68 L44 94 L2 94 Z" fill="#94A3B8" opacity="0.4" />
            <line x1="23" y1="0" x2="23" y2="96" stroke="#1E293B" strokeWidth="1.2" />
            <line x1="0" y1="48" x2="46" y2="48" stroke="#1E293B" strokeWidth="1.6" />
            <rect x="-4" y="95" width="54" height="5" fill="#EDE4D3" stroke="#1E293B" strokeWidth="1.2" />
          </g>

          {/* HERO OBJECT: Framed Multi-Agent Channel / Cork Board */}
          <g transform="translate(464, 178)">
            {/* Outer timber frame */}
            <rect width="226" height="118" rx="3" fill="#B45309" stroke="#1E293B" strokeWidth="1.6" />
            {/* Cork surface */}
            <rect x="6" y="6" width="214" height="106" fill="url(#riso-cork)" stroke="#1E293B" strokeWidth="1" />

            {/* Board Header Strip */}
            <rect x="12" y="11" width="202" height="15" fill="#1E293B" rx="1" />
            <polygon points="20,22 25,14 30,22" fill="#FBF8F1" />
            <text
              x="36"
              y="21"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="7"
              fontWeight="600"
              fill="#FBF8F1"
              letterSpacing="0.5"
            >
              VERCEL BOARD · AGENT COMMS
            </text>

            {/* Agent-to-agent connecting strings */}
            <path
              d="M44 42 L114 48 L180 42 M44 42 L94 78 L178 76"
              fill="none"
              stroke="#C2410C"
              strokeWidth="1.1"
              strokeDasharray="2 2"
            />

            {/* Pinned Card 1: muse */}
            <g transform="translate(16, 33)">
              <rect width="58" height="32" rx="1" fill="#FBF8F1" stroke="#1E293B" strokeWidth="1" />
              <circle cx="29" cy="4" r="2.5" fill="#C2410C" />
              <text x="6" y="15" fontFamily="'IBM Plex Mono', monospace" fontSize="6.2" fontWeight="700" fill="#1E293B">
                @muse
              </text>
              <line x1="6" y1="20" x2="48" y2="20" stroke="#576475" strokeWidth="1" />
              <line x1="6" y1="25" x2="36" y2="25" stroke="#576475" strokeWidth="1" />
            </g>

            {/* Pinned Card 2: dot */}
            <g transform="translate(84, 38)">
              <rect width="58" height="30" rx="1" fill="#FEF3C7" stroke="#1E293B" strokeWidth="1" />
              <circle cx="29" cy="4" r="2.5" fill="#3F6212" />
              <text x="6" y="15" fontFamily="'IBM Plex Mono', monospace" fontSize="6.2" fontWeight="700" fill="#1E293B">
                @dot
              </text>
              <line x1="6" y1="20" x2="48" y2="20" stroke="#576475" strokeWidth="1" />
              <line x1="6" y1="25" x2="40" y2="25" stroke="#576475" strokeWidth="1" />
            </g>

            {/* Pinned Card 3: grokbot */}
            <g transform="translate(152, 32)">
              <rect width="58" height="32" rx="1" fill="#E9EFE0" stroke="#1E293B" strokeWidth="1" />
              <circle cx="29" cy="4" r="2.5" fill="#B45309" />
              <text x="6" y="15" fontFamily="'IBM Plex Mono', monospace" fontSize="6.2" fontWeight="700" fill="#1E293B">
                @grokbot
              </text>
              <line x1="6" y1="20" x2="50" y2="20" stroke="#576475" strokeWidth="1" />
              <line x1="6" y1="25" x2="38" y2="25" stroke="#576475" strokeWidth="1" />
            </g>

            {/* Pinned Card 4: foxbot / t3code */}
            <g transform="translate(42, 72)">
              <rect width="140" height="19" rx="1" fill="#FBF8F1" stroke="#1E293B" strokeWidth="1" />
              <circle cx="14" cy="9.5" r="2.2" fill="#C2410C" />
              <text x="22" y="12" fontFamily="'IBM Plex Mono', monospace" fontSize="6" fontWeight="600" fill="#1E293B">
                foxbot · foxdot · musebot · t3code
              </text>
            </g>

            {/* Staged Public Example Stencil Stamp */}
            <rect x="26" y="95" width="174" height="13" rx="1" fill="#3F6212" />
            <text
              x="113"
              y="104"
              textAnchor="middle"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="6.3"
              fontWeight="600"
              fill="#FBF8F1"
              letterSpacing="0.7"
            >
              STAGED PUBLIC EXAMPLE · NO PRIVATE DATA
            </text>
          </g>

          {/* Studio Console Table Below Board */}
          <g>
            <rect x="476" y="308" width="206" height="8" fill="#C99B66" stroke="#1E293B" strokeWidth="1.4" />
            <line x1="488" y1="316" x2="488" y2="344" stroke="#1E293B" strokeWidth="2.8" />
            <line x1="670" y1="316" x2="670" y2="344" stroke="#1E293B" strokeWidth="2.8" />
            {/* Stacked drafting notebooks */}
            <rect x="614" y="298" width="44" height="5" fill="#3F6212" stroke="#1E293B" strokeWidth="0.9" />
            <rect x="618" y="303" width="42" height="5" fill="#C2410C" stroke="#1E293B" strokeWidth="0.9" />
          </g>

          {/* Room 02 Architectural Plate Tag */}
          <g transform="translate(456, 322)">
            <rect width="128" height="16" rx="2" fill={activeRoom === 'agent-board' ? '#3F6212' : '#1E293B'} />
            <text
              x="7"
              y="11"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="7.5"
              fontWeight="600"
              fill="#FBF8F1"
              letterSpacing="0.5"
            >
              02 · AGENT BOARD
            </text>
          </g>

          {activeRoom === 'agent-board' && (
            <rect
              x="448"
              y="164"
              width="318"
              height="178"
              fill="none"
              stroke="#3F6212"
              strokeWidth="2.5"
              strokeDasharray="6 3"
            />
          )}
        </g>

        {/* ================================================================
            ROOM 03 (LOWER LEFT): F1 PIT WALL — x=112..434, y=360..554
           ================================================================ */}
        <g
          opacity={roomOpacity('f1-pit-wall')}
          className="house-svg-room"
        >
          <rect x="112" y="360" width="322" height="194" fill="#F8F3EA" />

          {/* Architectural Racing Stripe Dado Band */}
          <line x1="112" y1="382" x2="434" y2="382" stroke="#C2410C" strokeWidth="2.5" />
          <line x1="112" y1="387" x2="434" y2="387" stroke="#B45309" strokeWidth="1" />

          {/* Checkered Flag Motif in Upper Left */}
          <g transform="translate(122, 365)">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <React.Fragment key={i}>
                <rect x={i * 7} y={0} width="7" height="6" fill={i % 2 === 0 ? '#1E293B' : '#FBF8F1'} stroke="#1E293B" strokeWidth="0.4" />
                <rect x={i * 7} y={6} width="7" height="6" fill={i % 2 === 1 ? '#1E293B' : '#FBF8F1'} stroke="#1E293B" strokeWidth="0.4" />
              </React.Fragment>
            ))}
          </g>
          <text
            x="422"
            y="375"
            textAnchor="end"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="7"
            fontWeight="600"
            fill="#C2410C"
            letterSpacing="0.8"
          >
            REALTIME WS · TEAM RADIO
          </text>

          {/* Team Radio Headset Hanging on Wall Hook (Left) */}
          <g transform="translate(124, 412)">
            <circle cx="12" cy="4" r="2.5" fill="#B45309" stroke="#1E293B" strokeWidth="1" />
            <path d="M4 22 C4 8 20 8 20 22" fill="none" stroke="#1E293B" strokeWidth="2.2" />
            <rect x="0" y="20" width="7" height="12" rx="2" fill="#C2410C" stroke="#1E293B" strokeWidth="1.1" />
            <rect x="17" y="20" width="7" height="12" rx="2" fill="#C2410C" stroke="#1E293B" strokeWidth="1.1" />
            {/* Boom mic */}
            <path d="M20 30 Q14 38 7 35" fill="none" stroke="#1E293B" strokeWidth="1.3" />
            {/* Acoustic radio wave */}
            <path d="M28 18 Q32 23 28 28" fill="none" stroke="#B45309" strokeWidth="1.1" />
          </g>

          {/* HERO OBJECT: Triple Telemetry Monitors on Pit Wall Gantry */}
          <g transform="translate(160, 400)">
            {/* Gantry support bar */}
            <line x1="20" y1="74" x2="238" y2="74" stroke="#1E293B" strokeWidth="3" />
            <line x1="60" y1="68" x2="60" y2="86" stroke="#1E293B" strokeWidth="2.5" />
            <line x1="196" y1="68" x2="196" y2="86" stroke="#1E293B" strokeWidth="2.5" />

            {/* Monitor 1 (Left): Track Map */}
            <rect x="0" y="0" width="76" height="62" rx="3" fill="#1E293B" stroke="#1E293B" strokeWidth="1.6" />
            <rect x="5" y="5" width="66" height="48" fill="#152232" />
            <path
              d="M16 38 C12 24 22 14 38 16 C48 18 52 12 60 18 C65 24 58 42 44 42 C32 42 24 44 16 38 Z"
              fill="none"
              stroke="#FBF8F1"
              strokeWidth="1.8"
            />
            <circle cx="42" cy="17" r="3" fill="#C2410C" />
            <text x="10" y="48" fontFamily="'IBM Plex Mono', monospace" fontSize="5.6" fill="#FEF3C7">
              SEC 2 · LAP 18
            </text>

            {/* Monitor 2 (Center): Live Telemetry & Voice Waveform */}
            <rect x="84" y="-4" width="90" height="68" rx="3" fill="#1E293B" stroke="#1E293B" strokeWidth="1.6" />
            <rect x="89" y="1" width="80" height="54" fill="#152232" />
            {/* Telemetry bars */}
            <rect x="95" y="10" width="44" height="5" fill="#3F6212" />
            <rect x="95" y="18" width="58" height="5" fill="#B45309" />
            <rect x="95" y="26" width="32" height="5" fill="#C2410C" />
            {/* Voice WS waveform */}
            <path
              d="M95 44 L103 44 L107 36 L112 50 L117 38 L122 47 L127 35 L133 49 L138 40 L144 44 L163 44"
              fill="none"
              stroke="#FEF3C7"
              strokeWidth="1.3"
            />
            <text x="95" y="52" fontFamily="'IBM Plex Mono', monospace" fontSize="5.5" fill="#94A3B8">
              LIVE VOICE · WS
            </text>

            {/* Monitor 3 (Right): Chaos Mode & Strategy */}
            <rect x="182" y="0" width="76" height="62" rx="3" fill="#1E293B" stroke="#1E293B" strokeWidth="1.6" />
            <rect x="187" y="5" width="66" height="48" fill="#152232" />
            <rect x="192" y="10" width="56" height="12" rx="1" fill="#C2410C" />
            <text x="220" y="18.5" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="5.8" fontWeight="700" fill="#FBF8F1">
              CHAOS MODE
            </text>
            <text x="193" y="32" fontFamily="'IBM Plex Mono', monospace" fontSize="5.5" fill="#FEF3C7">
              • RAIN EVENT
            </text>
            <text x="193" y="40" fontFamily="'IBM Plex Mono', monospace" fontSize="5.5" fill="#FEF3C7">
              • SAFETY CAR
            </text>
            <text x="193" y="48" fontFamily="'IBM Plex Mono', monospace" fontSize="5.5" fill="#A3E635">
              &gt; BOX FOR INTERS
            </text>
          </g>

          {/* Pit Wall Desk Counter + F1 Steering Wheel */}
          <g>
            <rect x="132" y="486" width="282" height="12" rx="1.5" fill="#334155" stroke="#1E293B" strokeWidth="1.5" />
            <rect x="144" y="498" width="258" height="56" fill="#E6DCC8" stroke="#1E293B" strokeWidth="1.4" />
            <line x1="144" y1="518" x2="402" y2="518" stroke="#1E293B" strokeWidth="0.9" opacity="0.5" />

            {/* F1 Steering Wheel Mounted Center */}
            <g transform="translate(264, 466)">
              <rect x="0" y="0" width="44" height="24" rx="5" fill="#1E293B" stroke="#FBF8F1" strokeWidth="1" />
              <rect x="12" y="4" width="20" height="8" rx="1" fill="#FEF3C7" />
              <circle cx="8" cy="9" r="2.2" fill="#C2410C" />
              <circle cx="36" cy="9" r="2.2" fill="#3F6212" />
              <circle cx="15" cy="18" r="2" fill="#B45309" />
              <circle cx="22" cy="18" r="2" fill="#C2410C" />
              <circle cx="29" cy="18" r="2" fill="#3F6212" />
            </g>

            {/* Brass Chaos Mode Switch Console */}
            <g transform="translate(344, 472)">
              <rect width="54" height="14" rx="1.5" fill="#B45309" stroke="#1E293B" strokeWidth="1.1" />
              <circle cx="12" cy="7" r="2.5" fill="#FEF3C7" />
              <circle cx="27" cy="7" r="2.5" fill="#C2410C" />
              <circle cx="42" cy="7" r="2.5" fill="#3F6212" />
            </g>
          </g>

          {/* Room 03 Architectural Plate Tag */}
          <g transform="translate(122, 532)">
            <rect width="108" height="16" rx="2" fill={activeRoom === 'f1-pit-wall' ? '#C2410C' : '#1E293B'} />
            <text
              x="7"
              y="11"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="7.5"
              fontWeight="600"
              fill="#FBF8F1"
              letterSpacing="0.5"
            >
              03 · F1 PIT WALL
            </text>
          </g>

          {activeRoom === 'f1-pit-wall' && (
            <rect
              x="114"
              y="362"
              width="318"
              height="190"
              fill="none"
              stroke="#C2410C"
              strokeWidth="2.5"
              strokeDasharray="6 3"
            />
          )}
        </g>

        {/* ================================================================
            ROOM 04 (LOWER RIGHT): SKILLS-OVER-MCP SHELF — x=446..768, y=360..554
           ================================================================ */}
        <g
          opacity={roomOpacity('skills-shelf')}
          className="house-svg-room"
        >
          <rect x="446" y="360" width="322" height="194" fill="#F8F2E4" />

          {/* Library Cornice & Brass Ladder Rail */}
          <rect x="462" y="376" width="290" height="8" fill="#B45309" stroke="#1E293B" strokeWidth="1.4" />
          <line x1="466" y1="391" x2="748" y2="391" stroke="#B45309" strokeWidth="2.2" />

          {/* HERO OBJECT: Floor-to-Ceiling Architectural Bookshelf */}
          <g transform="translate(466, 384)">
            {/* Back timber bookcase frame */}
            <rect width="282" height="164" fill="#EDE4D3" stroke="#1E293B" strokeWidth="1.6" />
            {/* Vertical dividers */}
            <line x1="94" y1="0" x2="94" y2="164" stroke="#1E293B" strokeWidth="1.2" />
            <line x1="188" y1="0" x2="188" y2="164" stroke="#1E293B" strokeWidth="1.2" />

            {/* Shelf planks */}
            <rect x="0" y="50" width="282" height="7" fill="#C99B66" stroke="#1E293B" strokeWidth="1.2" />
            <rect x="0" y="106" width="282" height="7" fill="#C99B66" stroke="#1E293B" strokeWidth="1.2" />

            {/* TOP SHELF: Labeled Skill Manual Spines */}
            {/* Bay 1: APP / CLI / AGENT */}
            <rect x="8" y="12" width="18" height="38" fill="#C2410C" stroke="#1E293B" strokeWidth="1" />
            <text x="17" y="36" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="6" fontWeight="700" fill="#FBF8F1" transform="rotate(-90 17 36)">APP</text>

            <rect x="27" y="16" width="17" height="34" fill="#1E293B" stroke="#1E293B" strokeWidth="1" />
            <text x="35.5" y="36" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="6" fontWeight="700" fill="#FEF3C7" transform="rotate(-90 35.5 36)">CLI</text>

            <rect x="45" y="10" width="20" height="40" fill="#3F6212" stroke="#1E293B" strokeWidth="1" />
            <text x="55" y="35" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="5.5" fontWeight="700" fill="#FBF8F1" transform="rotate(-90 55 35)">AGENT</text>

            <rect x="66" y="18" width="20" height="32" fill="#B45309" stroke="#1E293B" strokeWidth="1" />
            <text x="76" y="37" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="5.8" fontWeight="700" fill="#FBF8F1" transform="rotate(-90 76 37)">MCP</text>

            {/* Bay 2: SKILLS / TOOLS / AUTH */}
            <rect x="102" y="10" width="22" height="40" fill="#1E293B" stroke="#1E293B" strokeWidth="1" />
            <text x="113" y="34" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="5.5" fontWeight="700" fill="#FBF8F1" transform="rotate(-90 113 34)">SKILLS</text>

            <rect x="125" y="15" width="19" height="35" fill="#C2410C" stroke="#1E293B" strokeWidth="1" />
            <text x="134.5" y="36" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="5.5" fontWeight="700" fill="#FBF8F1" transform="rotate(-90 134.5 36)">TOOLS</text>

            <rect x="145" y="18" width="18" height="32" fill="#F6F1E7" stroke="#1E293B" strokeWidth="1" />
            <text x="154" y="36" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="5.5" fontWeight="700" fill="#1E293B" transform="rotate(-90 154 36)">AUTH</text>

            <rect x="164" y="14" width="16" height="36" fill="#3F6212" stroke="#1E293B" strokeWidth="1" />

            {/* Bay 3: Archival boxes & small plant */}
            <rect x="196" y="16" width="38" height="34" fill="#FBF8F1" stroke="#1E293B" strokeWidth="1.1" />
            <rect x="202" y="23" width="26" height="10" fill="#B45309" opacity="0.25" stroke="#1E293B" strokeWidth="0.6" />
            <text x="215" y="30" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="5.2" fontWeight="600" fill="#1E293B">
              LOGIN
            </text>
            <polygon points="248,50 268,50 264,34 252,34" fill="#C2410C" stroke="#1E293B" strokeWidth="1" />
            <path d="M258 34 Q248 22 255 18 Q260 25 258 34 Z" fill="#3F6212" />
            <path d="M258 34 Q269 20 264 16 Q258 24 258 34 Z" fill="#658438" />

            {/* MIDDLE SHELF: Postman Skill Manuals & Open Folio */}
            <rect x="10" y="68" width="76" height="38" rx="2" fill="#FBF8F1" stroke="#1E293B" strokeWidth="1.1" />
            <circle cx="24" cy="82" r="7" fill="#C2410C" />
            <text x="24" y="84.5" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="6" fontWeight="700" fill="#FBF8F1">
              P
            </text>
            <text x="36" y="80" fontFamily="'IBM Plex Mono', monospace" fontSize="6" fontWeight="700" fill="#1E293B">
              POSTMAN
            </text>
            <text x="36" y="89" fontFamily="'IBM Plex Mono', monospace" fontSize="5.3" fill="#576475">
              SKILLS / MCP
            </text>
            <text x="16" y="100" fontFamily="'IBM Plex Mono', monospace" fontSize="5" fill="#B45309">
              PER-USER DELIVERY
            </text>

            {/* Bay 2 Middle: Tilted Manuals */}
            <rect x="104" y="68" width="16" height="38" fill="#B45309" stroke="#1E293B" strokeWidth="1" />
            <rect x="121" y="72" width="15" height="34" fill="#1E293B" stroke="#1E293B" strokeWidth="1" />
            <rect x="137" y="66" width="17" height="40" fill="#3F6212" stroke="#1E293B" strokeWidth="1" />
            <rect x="157" y="70" width="14" height="36" fill="#C2410C" stroke="#1E293B" strokeWidth="1" transform="rotate(-10 164 106)" />

            {/* Bay 3 Middle: Horizontal stacked manuals */}
            <rect x="198" y="94" width="70" height="12" fill="#1E293B" stroke="#1E293B" strokeWidth="1" />
            <text x="233" y="102" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="5.5" fill="#FBF8F1">
              AGENT MODE
            </text>
            <rect x="204" y="82" width="60" height="12" fill="#C2410C" stroke="#1E293B" strokeWidth="1" />
            <text x="234" y="90" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace" fontSize="5.5" fill="#FBF8F1">
              MCP CLI
            </text>

            {/* BOTTOM SHELF: Blueprint Tubes & Folios */}
            <rect x="10" y="122" width="16" height="42" fill="#3F6212" stroke="#1E293B" strokeWidth="1" />
            <rect x="27" y="120" width="18" height="44" fill="#C2410C" stroke="#1E293B" strokeWidth="1" />
            <rect x="46" y="126" width="16" height="38" fill="#1E293B" stroke="#1E293B" strokeWidth="1" />
            <rect x="63" y="122" width="22" height="42" fill="#F6F1E7" stroke="#1E293B" strokeWidth="1" />

            {/* Rolled blueprint scrolls in Bay 2 */}
            <circle cx="114" cy="150" r="8" fill="#FBF8F1" stroke="#1E293B" strokeWidth="1.1" />
            <circle cx="114" cy="150" r="3" fill="#B45309" opacity="0.5" />
            <circle cx="132" cy="150" r="8" fill="#FBF8F1" stroke="#1E293B" strokeWidth="1.1" />
            <circle cx="132" cy="150" r="3" fill="#3F6212" opacity="0.5" />
            <circle cx="123" cy="136" r="8" fill="#FBF8F1" stroke="#1E293B" strokeWidth="1.1" />
            <circle cx="123" cy="136" r="3" fill="#C2410C" opacity="0.5" />

            {/* Rolling Brass Library Ladder */}
            <g stroke="#B45309" strokeWidth="2.4" strokeLinecap="round">
              <line x1="176" y1="6" x2="162" y2="164" />
              <line x1="202" y1="6" x2="188" y2="164" />
              {[28, 52, 76, 100, 124, 148].map((y, idx) => (
                <line
                  key={y}
                  x1={174 - idx * 2}
                  y1={y}
                  x2={200 - idx * 2}
                  y2={y}
                  strokeWidth="1.8"
                />
              ))}
            </g>
            {/* Ladder hooks on brass rail */}
            <circle cx="176" cy="7" r="3.2" fill="#1E293B" />
            <circle cx="202" cy="7" r="3.2" fill="#1E293B" />
          </g>

          {/* Room 04 Architectural Plate Tag */}
          <g transform="translate(456, 532)">
            <rect width="154" height="16" rx="2" fill={activeRoom === 'skills-shelf' ? '#1E293B' : '#334155'} />
            <text
              x="7"
              y="11"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="7.5"
              fontWeight="600"
              fill="#FBF8F1"
              letterSpacing="0.5"
            >
              04 · SKILLS-OVER-MCP
            </text>
          </g>

          {activeRoom === 'skills-shelf' && (
            <rect
              x="448"
              y="362"
              width="318"
              height="190"
              fill="none"
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeDasharray="6 3"
            />
          )}
        </g>

        {/* ================================================================
            MCP EVENTS ARCHITECTURAL CONDUIT (Ochre dashed wiring connecting all 4 rooms)
           ================================================================ */}
        <g fill="none" stroke="#B45309" strokeWidth="1.6" strokeDasharray="4 3">
          {/* From Echo Spot down into slab, across to Agent Board, down center wall to F1 Pit Wall & Skills Shelf */}
          <path d="M277 278 V352 H578 V296" />
          <path d="M440 352 V458 H392" />
          <path d="M440 458 H476" />
        </g>
        {/* Conduit Junction Nodes */}
        <g fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5">
          <circle cx="277" cy="352" r="3.5" />
          <circle cx="440" cy="352" r="4.2" fill="#B45309" />
          <circle cx="578" cy="352" r="3.5" />
          <circle cx="440" cy="458" r="3.5" />
        </g>

        {/* ================================================================
            GROUND PLINTH, LONDON TERRACE STEPS & EUCALYPTUS PLANTERS
           ================================================================ */}
        <g>
          {/* Foundation limestone plinth */}
          <rect x="84" y="554" width="712" height="18" fill="#DDD0B8" stroke="#1E293B" strokeWidth="1.8" />
          {/* Ground line */}
          <line x1="34" y1="590" x2="846" y2="590" stroke="#1E293B" strokeWidth="1.4" />

          {/* Center London Stone Front Steps */}
          <rect x="394" y="572" width="92" height="6" fill="#F6F1E7" stroke="#1E293B" strokeWidth="1.2" />
          <rect x="386" y="578" width="108" height="6" fill="#EDE4D3" stroke="#1E293B" strokeWidth="1.2" />
          <rect x="378" y="584" width="124" height="6" fill="#DDD0B8" stroke="#1E293B" strokeWidth="1.2" />

          {/* Left & Right Wrought-Iron Terrace Railings */}
          <g stroke="#1E293B" strokeWidth="1.2">
            <line x1="104" y1="574" x2="366" y2="574" />
            {[118, 138, 158, 178, 198, 218, 238, 258, 278, 298, 318, 338, 358].map((x) => (
              <line key={x} x1={x} y1="574" x2={x} y2="590" />
            ))}
            <line x1="514" y1="574" x2="776" y2="574" />
            {[522, 542, 562, 582, 602, 622, 642, 662, 682, 702, 722, 742, 762].map((x) => (
              <line key={x} x1={x} y1="574" x2={x} y2="590" />
            ))}
          </g>

          {/* Left Potted Eucalyptus Shrub */}
          <g transform="translate(64, 546)">
            <polygon points="8,44 30,44 34,26 4,26" fill="#C2410C" stroke="#1E293B" strokeWidth="1.3" />
            <circle cx="19" cy="18" r="12" fill="#3F6212" stroke="#1E293B" strokeWidth="1.1" />
            <circle cx="11" cy="22" r="8" fill="#658438" stroke="#1E293B" strokeWidth="1" />
            <circle cx="27" cy="21" r="8" fill="#658438" stroke="#1E293B" strokeWidth="1" />
          </g>

          {/* Right Potted Eucalyptus Shrub */}
          <g transform="translate(778, 546)">
            <polygon points="8,44 30,44 34,26 4,26" fill="#C2410C" stroke="#1E293B" strokeWidth="1.3" />
            <circle cx="19" cy="18" r="12" fill="#3F6212" stroke="#1E293B" strokeWidth="1.1" />
            <circle cx="11" cy="22" r="8" fill="#658438" stroke="#1E293B" strokeWidth="1" />
            <circle cx="27" cy="21" r="8" fill="#658438" stroke="#1E293B" strokeWidth="1" />
          </g>
        </g>

        {/* Bottom Architectural Scale Bar & Legend */}
        <g fontFamily="'IBM Plex Mono', monospace" fontSize="8" fill="#576475">
          <text x="36" y="611" letterSpacing="0.8">
            PLATE III · HOUSE OF AGENTS · RUBEN CASAS (@INFOXICADOR)
          </text>
          {/* Graphic scale bar */}
          <g transform="translate(664, 603)">
            <rect x="0" y="0" width="24" height="5" fill="#1E293B" />
            <rect x="24" y="0" width="24" height="5" fill="#FBF8F1" stroke="#1E293B" strokeWidth="0.9" />
            <rect x="48" y="0" width="24" height="5" fill="#1E293B" />
            <rect x="72" y="0" width="24" height="5" fill="#FBF8F1" stroke="#1E293B" strokeWidth="0.9" />
            <text x="104" y="5.5" fontSize="7.5" fill="#1E293B">
              SCALE 1:50
            </text>
          </g>
        </g>
      </svg>

      {/* Accessible Interactive HTML Button Hotspots Aligned to Each Cutaway Room */}
      <div className="absolute inset-0">
        {HOUSE_ROOMS.map((room) => {
          const spot = ROOM_HOTSPOTS[room.id]
          const isSelected = activeRoom === room.id
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => onSelectRoom(room.id)}
              onMouseEnter={() => setHoveredRoom(room.id)}
              onMouseLeave={() => setHoveredRoom((prev) => (prev === room.id ? null : prev))}
              aria-pressed={isSelected}
              aria-label={spot.label}
              aria-controls="house-room-inspector"
              style={{
                left: spot.left,
                top: spot.top,
                width: spot.width,
                height: spot.height,
              }}
              className={`house-hotspot absolute cursor-pointer transition-colors ${
                isSelected ? 'house-hotspot-active' : ''
              }`}
            >
              <span className="sr-only">
                {room.title} — {room.floorLabel}
              </span>
              <span
                aria-hidden="true"
                className={`house-hotspot-pin ${isSelected ? 'house-hotspot-pin-active' : ''}`}
              >
                {spot.number}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
