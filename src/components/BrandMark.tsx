import React from 'react';

/** Compact circular Arvand mark for navbar, sidebar, and footer */
export const ArvandLogoBadge: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.5" />
    {/* Upper Navy Arc */}
    <path
      d="M15 24C21.5 14.5 36.5 13 46.5 21.5C52.5 26.8 54 36.2 49.5 44C49.5 34.5 44.5 26.5 35.5 23.5C27.5 20.8 20.5 22 15 24Z"
      fill="#1E1B4B"
    />
    {/* Central Navy Vav / Uppercut Curve */}
    <path
      d="M36 25.5C41.8 25.5 45.2 30.8 43.2 37.5C41.2 44.2 34.8 50.2 24.5 51.5C30.8 46.8 34.5 41.2 35.2 35.5C31.5 35.8 29.2 33.4 29.8 30C30.3 27.2 32.8 25.5 36 25.5Z"
      fill="#1E1B4B"
    />
    {/* Left Energetic Orange Panel / Scream Silhouette */}
    <path
      d="M13.5 28.5C17.5 29.2 21.2 32.2 24.2 33.8C27.2 35.4 30.5 36.2 33 36.2C31.5 41.8 27 46.5 21.5 49.5C14.8 45.5 11.2 37 13.5 28.5Z"
      fill="#EA580C"
    />
    {/* Right Energetic Orange Accent Arc */}
    <path
      d="M46.8 32.5C49.5 38.5 47.2 46.2 39.2 50.5C37.5 51.4 35.5 52 33.5 52.2C40.5 47.5 45 41 46.8 32.5Z"
      fill="#EA580C"
    />
  </svg>
);

/** Vintage Volleyball Paneling SVG rotated with navy/blue panel on top & warm orange/yellow curves aligning downward */
export const VintageVolleyballDiagram: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 360 360" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <clipPath id="vball-clip">
        <circle cx="180" cy="180" r="132" />
      </clipPath>
      <radialGradient id="vball-shade" cx="38%" cy="32%" r="70%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
        <stop offset="65%" stopColor="#000000" stopOpacity="0" />
        <stop offset="100%" stopColor="#0F1115" stopOpacity="0.32" />
      </radialGradient>
    </defs>

    {/* Subtle ambient ground shadow */}
    <ellipse cx="180" cy="328" rx="88" ry="12" fill="#0F1115" fillOpacity="0.22" />

    <g clipPath="url(#vball-clip)">
      {/* Base White Sphere */}
      <circle cx="180" cy="180" r="132" fill="#F8FAFC" />

      {/* Top Deep Blue / Navy Curved Panel */}
      <path
        d="M52 135C110 72 225 65 298 135C312 150 320 172 318 195C272 132 185 110 105 142C82 151 64 162 46 176C44 160 47 146 52 135Z"
        fill="#1E1B4B"
      />
      <path
        d="M84 82C145 42 232 45 288 94C246 86 184 88 128 112C106 121 88 134 72 148C72 122 76 100 84 82Z"
        fill="#1E1B4B"
        fillOpacity="0.88"
      />

      {/* Lower-Left Warm Yellow-to-Orange Evolution Panel */}
      <path
        d="M46 176C95 145 158 152 198 196C222 224 228 265 210 308C136 318 68 274 48 205C45 195 45 185 46 176Z"
        fill="#EA580C"
      />

      {/* Lower-Right Blue/Navy Sweeping Panel */}
      <path
        d="M198 196C235 162 285 164 316 198C310 258 268 302 210 308C228 265 222 224 198 196Z"
        fill="#1E1B4B"
      />

      {/* Secondary Warm Orange Seam Strip */}
      <path
        d="M242 292C276 266 300 228 312 186C318 228 296 276 242 292Z"
        fill="#F59E0B"
      />

      {/* Vintage Panel Seam Lines */}
      <path
        d="M46 176C106 138 184 148 222 204C240 230 242 272 210 308"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M68 118C138 82 236 90 306 160"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M196 195C236 160 284 162 316 196"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Spherical Depth Shading */}
      <circle cx="180" cy="180" r="132" fill="url(#vball-shade)" />
    </g>

    {/* Outer Precision Ring */}
    <circle cx="180" cy="180" r="132" stroke="#1E1B4B" strokeOpacity="0.18" strokeWidth="2" />
    {/* Minimal Alignment Guides */}
    <circle cx="180" cy="180" r="148" stroke="#6B7280" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="4 4" />
    <line x1="180" y1="18" x2="180" y2="342" stroke="#6B7280" strokeOpacity="0.2" strokeWidth="1" />
    <line x1="18" y1="180" x2="342" y2="180" stroke="#6B7280" strokeOpacity="0.2" strokeWidth="1" />
  </svg>
);

/** Minimal Concentric Arcs & Tangents Construction Grid on Pure White Canvas (50% opacity #6B7280) */
export const ConstructionGridDiagram: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 560 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="560" height="400" fill="#FFFFFF" />

    {/* Subtle Background Orthogonal Hairlines */}
    <g stroke="#6B7280" strokeOpacity="0.18" strokeWidth="0.75">
      <line x1="280" y1="24" x2="280" y2="376" />
      <line x1="80" y1="200" x2="480" y2="200" />
      <line x1="138" y1="58" x2="422" y2="342" />
      <line x1="422" y1="58" x2="138" y2="342" />
    </g>

    {/* Concentric Structural Circles (Outer Badge Border, Wordmark Ring, Inner Core) */}
    <g stroke="#6B7280" strokeOpacity="0.5" strokeWidth="1">
      {/* Outer Embroidered Border */}
      <circle cx="280" cy="200" r="146" />
      <circle cx="280" cy="200" r="138" strokeDasharray="3 3" />
      {/* Middle Wordmark Ring (ARVAND / ACADEMY) */}
      <circle cx="280" cy="200" r="112" />
      <circle cx="280" cy="200" r="102" strokeDasharray="3 3" />
      {/* Internal Radial Arc Guides */}
      <circle cx="280" cy="200" r="76" strokeOpacity="0.35" />
      <circle cx="294" cy="196" r="46" strokeOpacity="0.45" />
      <circle cx="250" cy="216" r="68" strokeOpacity="0.32" />
      <circle cx="316" cy="214" r="62" strokeOpacity="0.32" />
    </g>

    {/* Monochrome Emblem Geometry (50% opacity #6B7280) */}
    <g fill="#6B7280" fillOpacity="0.36" stroke="#6B7280" strokeOpacity="0.65" strokeWidth="1.25">
      {/* Top Sweeping Arc */}
      <path d="M202 162C232 118 302 112 346 150C374 174 382 216 362 252C360 206 336 172 296 158C260 146 226 152 202 162Z" />
      {/* Central Vav / Uppercut Core */}
      <path d="M298 168C324 168 340 192 332 222C322 254 294 282 246 288C276 266 292 240 296 212C278 214 268 202 270 188C273 175 284 168 298 168Z" />
      {/* Left Scream Silhouette Panel */}
      <path d="M196 184C214 188 230 200 244 208C258 216 274 218 286 218C278 244 258 266 232 280C202 260 186 222 196 184Z" />
      {/* Right Lower Balance Arc */}
      <path d="M348 198C362 226 350 262 314 282C306 286 296 290 286 291C320 268 340 238 348 198Z" />
    </g>

    {/* Parallel Tangent Arc Guides */}
    <g stroke="#6B7280" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="5 4">
      <path d="M172 172C212 104 316 96 368 148" />
      <path d="M188 258C236 312 332 308 378 244" />
      <line x1="134" y1="54" x2="426" y2="54" strokeOpacity="0.25" />
      <line x1="134" y1="346" x2="426" y2="346" strokeOpacity="0.25" />
    </g>

    {/* Curved Wordmark Placement Guides (ARVAND / ACADEMY) */}
    <defs>
      <path id="top-arc" d="M 164,200 A 116,116 0 0,1 396,200" />
      <path id="bottom-arc" d="M 156,204 A 124,124 0 0,0 404,204" />
    </defs>
    <text fill="#6B7280" fillOpacity="0.65" fontSize="18" fontWeight="700" letterSpacing="6" fontFamily="Inter, sans-serif">
      <textPath href="#top-arc" startOffset="50%" textAnchor="middle">
        ARVAND
      </textPath>
    </text>
    <text fill="#6B7280" fillOpacity="0.65" fontSize="15" fontWeight="700" letterSpacing="5" fontFamily="Inter, sans-serif">
      <textPath href="#bottom-arc" startOffset="50%" textAnchor="middle">
        ACADEMY
      </textPath>
    </text>

    {/* Tangent Intersection Anchor Dots */}
    <g fill="#FFFFFF" stroke="#6B7280" strokeOpacity="0.7" strokeWidth="1.25">
      <circle cx="280" cy="54" r="3" />
      <circle cx="280" cy="346" r="3" />
      <circle cx="134" cy="200" r="3" />
      <circle cx="426" cy="200" r="3" />
      <circle cx="280" cy="200" r="3" />
    </g>
  </svg>
);

/** Clear Space Specification Diagram */
export const ClearSpaceDiagram: React.FC<{ className?: string }> = ({ className = 'w-full h-44' }) => (
  <svg viewBox="0 0 360 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Outer Clear Space Boundary */}
    <rect
      x="72"
      y="14"
      width="216"
      height="152"
      rx="12"
      stroke="#EA580C"
      strokeOpacity="0.55"
      strokeWidth="1.25"
      strokeDasharray="5 4"
      fill="#EA580C"
      fillOpacity="0.04"
    />
    {/* Inner Safe Zone around Emblem */}
    <rect
      x="126"
      y="42"
      width="108"
      height="96"
      rx="8"
      stroke="#6B7280"
      strokeOpacity="0.4"
      strokeWidth="1"
    />
    {/* Center Emblem */}
    <g transform="translate(148, 58)">
      <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#1E1B4B" strokeWidth="2.5" />
      <path d="M15 24C21.5 14.5 36.5 13 46.5 21.5C52.5 26.8 54 36.2 49.5 44C49.5 34.5 44.5 26.5 35.5 23.5C27.5 20.8 20.5 22 15 24Z" fill="#1E1B4B" />
      <path d="M36 25.5C41.8 25.5 45.2 30.8 43.2 37.5C41.2 44.2 34.8 50.2 24.5 51.5C30.8 46.8 34.5 41.2 35.2 35.5C31.5 35.8 29.2 33.4 29.8 30C30.3 27.2 32.8 25.5 36 25.5Z" fill="#1E1B4B" />
      <path d="M13.5 28.5C17.5 29.2 21.2 32.2 24.2 33.8C27.2 35.4 30.5 36.2 33 36.2C31.5 41.8 27 46.5 21.5 49.5C14.8 45.5 11.2 37 13.5 28.5Z" fill="#EA580C" />
      <path d="M46.8 32.5C49.5 38.5 47.2 46.2 39.2 50.5C37.5 51.4 35.5 52 33.5 52.2C40.5 47.5 45 41 46.8 32.5Z" fill="#EA580C" />
    </g>
    {/* Margin Indicators (0.25x D) */}
    <text x="180" y="32" textAnchor="middle" fill="#EA580C" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
      0.25× D
    </text>
    <text x="180" y="156" textAnchor="middle" fill="#EA580C" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
      0.25× D
    </text>
    <text x="99" y="94" textAnchor="middle" fill="#EA580C" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
      0.25× D
    </text>
    <text x="261" y="94" textAnchor="middle" fill="#EA580C" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
      0.25× D
    </text>
  </svg>
);
