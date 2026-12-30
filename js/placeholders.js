/* ==========================================================================
   Dummy SVG Image Generator for IR Uniform Center
   Produces crisp, lightweight offline data-URI dummy visuals for every slot
   ========================================================================== */

window.IRPlaceholders = (() => {
  const toUri = (svg) => "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg.trim());

  const icons = {
    shirt: (c) => `
      <path d="M148 112 L182 96 Q200 118 218 96 L252 112 L286 154 L256 176 L242 158 L242 308 L158 308 L158 158 L144 176 L114 154 Z" fill="${c}" stroke="#1b233b" stroke-width="4" stroke-linejoin="round"/>
      <path d="M182 96 L200 132 L218 96" fill="none" stroke="#1b233b" stroke-width="3.5"/>
      <line x1="200" y1="132" x2="200" y2="306" stroke="#1b233b" stroke-width="2.5" stroke-dasharray="6 8"/>
      <rect x="212" y="168" width="20" height="22" rx="3" fill="none" stroke="#1b233b" stroke-width="2.5"/>`,
    scrub: (c) => `
      <path d="M150 110 L182 96 L200 138 L218 96 L250 110 L282 152 L254 172 L242 156 L242 302 L158 302 L158 156 L146 172 L118 152 Z" fill="${c}" stroke="#1b233b" stroke-width="4" stroke-linejoin="round"/>
      <rect x="166" y="238" width="26" height="32" rx="4" fill="rgba(255,255,255,0.22)" stroke="#1b233b" stroke-width="2.5"/>
      <rect x="208" y="238" width="26" height="32" rx="4" fill="rgba(255,255,255,0.22)" stroke="#1b233b" stroke-width="2.5"/>
      <path d="M214 156 h16 M222 148 v16" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>`,
    labcoat: (c) => `
      <path d="M152 104 L182 90 L200 138 L218 90 L248 104 L280 148 L256 168 L244 152 L246 322 L154 322 L156 152 L144 168 L120 148 Z" fill="${c}" stroke="#1b233b" stroke-width="4" stroke-linejoin="round"/>
      <line x1="200" y1="138" x2="200" y2="322" stroke="#1b233b" stroke-width="3"/>
      <path d="M182 90 L170 146 L200 138 L230 146 L218 90" fill="none" stroke="#1b233b" stroke-width="3"/>
      <rect x="164" y="238" width="26" height="34" rx="3" fill="none" stroke="#1b233b" stroke-width="2.5"/>
      <rect x="210" y="238" width="26" height="34" rx="3" fill="none" stroke="#1b233b" stroke-width="2.5"/>`,
    blazer: (c) => `
      <path d="M148 108 L180 94 L200 156 L220 94 L252 108 L286 158 L260 176 L246 158 L246 314 L154 314 L154 158 L140 176 L114 158 Z" fill="${c}" stroke="#111827" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="180,94 168,158 200,156" fill="rgba(255,255,255,0.16)" stroke="#111827" stroke-width="2.5"/>
      <polygon points="220,94 232,158 200,156" fill="rgba(255,255,255,0.16)" stroke="#111827" stroke-width="2.5"/>
      <circle cx="200" cy="204" r="4" fill="#fbde00"/>
      <circle cx="200" cy="236" r="4" fill="#fbde00"/>
      <circle cx="222" cy="176" r="9" fill="#fbde00" stroke="#111827" stroke-width="2"/>`,
    sports: (c) => `
      <path d="M150 112 L182 98 Q200 116 218 98 L250 112 L282 152 L254 174 L242 156 L242 304 L158 304 L158 156 L146 174 L118 152 Z" fill="${c}" stroke="#1b233b" stroke-width="4" stroke-linejoin="round"/>
      <rect x="158" y="182" width="84" height="24" fill="rgba(255,255,255,0.85)"/>
      <text x="200" y="199" text-anchor="middle" font-family="Jost,sans-serif" font-size="14" font-weight="700" fill="#0e1a54">HOUSE</text>`,
    trouser: (c) => `
      <path d="M156 102 L244 102 L252 316 L212 316 L200 184 L188 316 L148 316 Z" fill="${c}" stroke="#1b233b" stroke-width="4" stroke-linejoin="round"/>
      <line x1="156" y1="122" x2="244" y2="122" stroke="#1b233b" stroke-width="3"/>
      <line x1="200" y1="102" x2="200" y2="152" stroke="#1b233b" stroke-width="2.5"/>`,
    bag: (c) => `
      <path d="M174 114 C174 88 226 88 226 114" fill="none" stroke="#1b233b" stroke-width="7" stroke-linecap="round"/>
      <rect x="136" y="114" width="128" height="192" rx="28" fill="${c}" stroke="#1b233b" stroke-width="4"/>
      <rect x="154" y="208" width="92" height="72" rx="14" fill="rgba(255,255,255,0.22)" stroke="#1b233b" stroke-width="3"/>
      <line x1="154" y1="226" x2="246" y2="226" stroke="#1b233b" stroke-width="3"/>`,
    tie: (c) => `
      <polygon points="184,94 216,94 210,126 190,126" fill="${c}" stroke="#1b233b" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="190,126 210,126 226,276 200,316 174,276" fill="${c}" stroke="#1b233b" stroke-width="4" stroke-linejoin="round"/>
      <line x1="184" y1="178" x2="216" y2="162" stroke="#ffffff" stroke-width="5"/>
      <line x1="180" y1="216" x2="220" y2="196" stroke="#ffffff" stroke-width="5"/>
      <line x1="176" y1="254" x2="224" y2="230" stroke="#ffffff" stroke-width="5"/>`,
    corporate: (c) => `
      <path d="M150 110 L182 96 L200 132 L218 96 L250 110 L282 156 L256 174 L242 158 L242 308 L158 308 L158 158 L144 174 L118 156 Z" fill="${c}" stroke="#1b233b" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="194,132 206,132 212,246 200,264 188,246" fill="#0e1a54"/>`
  };

  function productImage({ type = "shirt", tint = "#dce4f7", label = "UNIFORM ITEM", code = "IR-001" }) {
    const draw = (icons[type] || icons.shirt)(tint);
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f7f8fa"/>
            <stop offset="100%" stop-color="#ebeff6"/>
          </linearGradient>
        </defs>
        <rect width="400" height="480" fill="url(#bg)"/>
        <circle cx="200" cy="212" r="126" fill="#ffffff" opacity="0.72"/>
        ${draw}
        <text x="200" y="388" text-anchor="middle" font-family="Jost,Segoe UI,sans-serif" font-size="13" font-weight="600" letter-spacing="2" fill="#0e1a54">${label.toUpperCase()}</text>
        <text x="200" y="410" text-anchor="middle" font-family="Jost,Segoe UI,sans-serif" font-size="11" fill="#778099">DUMMY IMAGE • ${code}</text>
      </svg>`;
    return toUri(svg);
  }

  function heroBanner({ bg1 = "#0e1a54", bg2 = "#1f3799", accent = "#fbde00", tag = "COLLECTION", label = "DUMMY HERO BANNER" }) {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 640">
        <defs>
          <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bg1}"/>
            <stop offset="100%" stop-color="${bg2}"/>
          </linearGradient>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="1600" height="640" fill="url(#hg)"/>
        <rect width="1600" height="640" fill="url(#grid)"/>
        <circle cx="240" cy="140" r="210" fill="${accent}" opacity="0.11"/>
        <circle cx="1380" cy="480" r="260" fill="#ffffff" opacity="0.08"/>
        <g opacity="0.22" transform="translate(1080, 95) scale(1.1)">
          ${icons.blazer("#ffffff")}
        </g>
        <g opacity="0.16" transform="translate(140, 125) scale(0.95)">
          ${icons.scrub("#ffffff")}
        </g>
        <text x="800" y="92" text-anchor="middle" font-family="Jost,Segoe UI,sans-serif" font-size="14" font-weight="600" letter-spacing="4" fill="rgba(255,255,255,0.5)">IR UNIFORM CENTER • ${tag} • ${label}</text>
      </svg>`;
    return toUri(svg);
  }

  function brandBadge(name, accent = "#0e1a54") {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 56">
        <rect x="2" y="2" width="216" height="52" rx="8" fill="#ffffff"/>
        <circle cx="28" cy="28" r="14" fill="${accent}" opacity="0.14"/>
        <circle cx="28" cy="28" r="7" fill="${accent}"/>
        <text x="52" y="33" font-family="Jost,Segoe UI,sans-serif" font-size="16" font-weight="700" letter-spacing="0.8" fill="#1e2433">${name}</text>
      </svg>`;
    return toUri(svg);
  }

  function galleryTile(title, subtitle, bg1 = "#eef1f8", accent = "#0e1a54") {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect width="400" height="400" fill="${bg1}"/>
        <circle cx="320" cy="80" r="90" fill="${accent}" opacity="0.10"/>
        <circle cx="70" cy="340" r="110" fill="${accent}" opacity="0.08"/>
        <rect x="44" y="44" width="312" height="312" rx="16" fill="none" stroke="${accent}" stroke-opacity="0.18" stroke-width="2" stroke-dasharray="8 8"/>
        <text x="200" y="185" text-anchor="middle" font-family="Jost,Segoe UI,sans-serif" font-size="22" font-weight="700" fill="${accent}">${title}</text>
        <text x="200" y="216" text-anchor="middle" font-family="Jost,Segoe UI,sans-serif" font-size="14" fill="#5a6275">${subtitle}</text>
        <text x="200" y="254" text-anchor="middle" font-family="Jost,Segoe UI,sans-serif" font-size="11" letter-spacing="2" fill="#8892a8">@IRUNIFORMCENTER • DUMMY</text>
      </svg>`;
    return toUri(svg);
  }

  return { productImage, heroBanner, brandBadge, galleryTile };
})();
