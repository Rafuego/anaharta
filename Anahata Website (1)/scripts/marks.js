// Shared SVG marks and ornaments for Anahata
// Imported as inline strings or rendered via <Mark name="..." />

window.AnahataMarks = {
  // Concentric circles + lotus petal — abstract sound / heart chakra
  logo: (size = 28) => `
    <svg viewBox="0 0 32 32" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="0.8" aria-hidden="true">
      <circle cx="16" cy="16" r="15"/>
      <circle cx="16" cy="16" r="10.5" opacity="0.65"/>
      <circle cx="16" cy="16" r="6" opacity="0.4"/>
      <path d="M16 4 C 19 10, 19 14, 16 16 C 13 14, 13 10, 16 4 Z" fill="currentColor" opacity="0.85" stroke="none"/>
    </svg>
  `,

  // Larger ornamental glyph for hero — concentric rings with subtle rotation
  glyph: (size = 360) => `
    <svg viewBox="0 0 200 200" width="${size}" height="${size}" fill="none" stroke="currentColor" aria-hidden="true">
      <g class="glyph-spin" style="transform-origin: 100px 100px;">
        <circle cx="100" cy="100" r="98" stroke-width="0.4" opacity="0.5"/>
        <circle cx="100" cy="100" r="80" stroke-width="0.4" opacity="0.6"/>
        <circle cx="100" cy="100" r="62" stroke-width="0.4" opacity="0.7"/>
        <circle cx="100" cy="100" r="44" stroke-width="0.5" opacity="0.85"/>
      </g>
      <g class="glyph-counter" style="transform-origin: 100px 100px;">
        <circle cx="100" cy="100" r="26" stroke-width="0.5"/>
        <circle cx="100" cy="100" r="12" stroke-width="0.5" opacity="0.7"/>
      </g>
      <!-- four-fold lotus -->
      <g opacity="0.9">
        <path d="M100 30 C 108 55, 108 78, 100 100 C 92 78, 92 55, 100 30 Z" fill="currentColor" stroke="none" opacity="0.8"/>
        <path d="M170 100 C 145 108, 122 108, 100 100 C 122 92, 145 92, 170 100 Z" fill="currentColor" stroke="none" opacity="0.55"/>
        <path d="M100 170 C 108 145, 108 122, 100 100 C 92 122, 92 145, 100 170 Z" fill="currentColor" stroke="none" opacity="0.55"/>
        <path d="M30 100 C 55 108, 78 108, 100 100 C 78 92, 55 92, 30 100 Z" fill="currentColor" stroke="none" opacity="0.55"/>
      </g>
      <circle cx="100" cy="100" r="3.5" fill="currentColor" stroke="none"/>
    </svg>
  `,

  // Sound-wave concentric arcs (waveform from a single point)
  waves: (size = 80) => `
    <svg viewBox="0 0 100 50" width="${size}" height="${size * 0.5}" fill="none" stroke="currentColor" stroke-width="0.6" aria-hidden="true">
      <path d="M2 48 Q 50 0, 98 48"/>
      <path d="M14 48 Q 50 12, 86 48" opacity="0.7"/>
      <path d="M26 48 Q 50 22, 74 48" opacity="0.5"/>
      <path d="M38 48 Q 50 32, 62 48" opacity="0.35"/>
      <circle cx="50" cy="48" r="1.6" fill="currentColor" stroke="none"/>
    </svg>
  `,

  // Single lotus petal, tall
  petal: (size = 40) => `
    <svg viewBox="0 0 20 40" width="${size * 0.5}" height="${size}" fill="currentColor" aria-hidden="true">
      <path d="M10 0 C 16 12, 16 26, 10 40 C 4 26, 4 12, 10 0 Z" opacity="0.85"/>
    </svg>
  `,

  // Decorative divider — central diamond w/ horizontal lines
  divider: () => `
    <svg viewBox="0 0 200 12" width="200" height="12" fill="none" stroke="currentColor" stroke-width="0.6" aria-hidden="true">
      <line x1="0" y1="6" x2="86" y2="6"/>
      <line x1="114" y1="6" x2="200" y2="6"/>
      <path d="M100 1 L 106 6 L 100 11 L 94 6 Z" fill="currentColor" stroke="none"/>
    </svg>
  `,

  // Tiny diamond bullet
  diamond: (size = 8) => `
    <svg viewBox="0 0 10 10" width="${size}" height="${size}" fill="currentColor" aria-hidden="true">
      <path d="M5 0 L 10 5 L 5 10 L 0 5 Z" opacity="0.9"/>
    </svg>
  `,

  // Whatsapp icon
  whatsapp: (size = 16) => `
    <svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.7-.9-2.4-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.8.7 2.5.8 3.4.7.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20zm5.4-15.4a7.6 7.6 0 0 0-12 9.2L4 22l4.4-1.2a7.6 7.6 0 0 0 11.6-6.6 7.5 7.5 0 0 0-2.6-7.6z"/>
    </svg>
  `,

  // Instagram icon
  instagram: (size = 16) => `
    <svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor"/>
    </svg>
  `,

  // Arrow right (thin)
  arrow: (size = 14) => `
    <svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
      <line x1="3" y1="12" x2="21" y2="12"/>
      <polyline points="14,5 21,12 14,19"/>
    </svg>
  `,

  // Arrow up-right
  arrowUR: (size = 12) => `
    <svg viewBox="0 0 12 12" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
      <line x1="2" y1="10" x2="10" y2="2"/>
      <polyline points="4,2 10,2 10,8"/>
    </svg>
  `,

  // ─────────────────────────────────────────────────────────
  // Six offering ornaments — temple-zine glyphs, one per session
  // Each is a square viewBox 200×200, currentColor strokes
  // ─────────────────────────────────────────────────────────

  // 01 Primordial Sound Meditation — bija/seed glyph: vertical axis with mantra dot
  ornPrimordial: () => `
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.5" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <circle cx="100" cy="100" r="78" opacity="0.35"/>
      <circle cx="100" cy="100" r="58" opacity="0.5"/>
      <line x1="100" y1="22" x2="100" y2="178" opacity="0.5"/>
      <path d="M100 70 C 110 82, 110 98, 100 110 C 90 98, 90 82, 100 70 Z" fill="currentColor" stroke="none" opacity="0.85"/>
      <circle cx="100" cy="60" r="3" fill="currentColor" stroke="none"/>
      <circle cx="100" cy="120" r="2" fill="currentColor" stroke="none" opacity="0.6"/>
      <circle cx="100" cy="140" r="1.4" fill="currentColor" stroke="none" opacity="0.4"/>
    </svg>
  `,

  // 02 Signature Mini Sound Bath — concentric arc sweep
  ornSignature: () => `
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.6" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <circle cx="100" cy="100" r="80" opacity="0.3"/>
      <path d="M30 130 Q 100 60, 170 130" opacity="0.85"/>
      <path d="M44 134 Q 100 78, 156 134" opacity="0.6"/>
      <path d="M58 138 Q 100 96, 142 138" opacity="0.45"/>
      <path d="M72 142 Q 100 114, 128 142" opacity="0.3"/>
      <circle cx="100" cy="142" r="2.2" fill="currentColor" stroke="none"/>
    </svg>
  `,

  // 03 Sound Bath — full lotus + ripple
  ornSoundBath: () => `
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.5" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <circle cx="100" cy="100" r="86" opacity="0.3"/>
      <circle cx="100" cy="100" r="68" opacity="0.45"/>
      <g opacity="0.85">
        <path d="M100 36 C 110 60, 110 82, 100 100 C 90 82, 90 60, 100 36 Z" fill="currentColor" stroke="none" opacity="0.7"/>
        <path d="M164 100 C 140 110, 118 110, 100 100 C 118 90, 140 90, 164 100 Z" fill="currentColor" stroke="none" opacity="0.5"/>
        <path d="M100 164 C 110 140, 110 118, 100 100 C 90 118, 90 140, 100 164 Z" fill="currentColor" stroke="none" opacity="0.5"/>
        <path d="M36 100 C 60 110, 82 110, 100 100 C 82 90, 60 90, 36 100 Z" fill="currentColor" stroke="none" opacity="0.5"/>
      </g>
      <circle cx="100" cy="100" r="3.5" fill="currentColor" stroke="none"/>
    </svg>
  `,

  // 04 Professional Healing — vesica piscis (intersection / one-to-one)
  ornProfessional: () => `
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.6" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <circle cx="74" cy="100" r="60" opacity="0.7"/>
      <circle cx="126" cy="100" r="60" opacity="0.7"/>
      <path d="M100 50 A 60 60 0 0 1 100 150 A 60 60 0 0 1 100 50 Z" fill="currentColor" opacity="0.18" stroke="none"/>
      <circle cx="100" cy="100" r="3" fill="currentColor" stroke="none"/>
    </svg>
  `,

  // 05 Chakra Balancing — seven dots on a vertical column
  ornChakra: () => `
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.5" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <line x1="100" y1="22" x2="100" y2="178" opacity="0.4"/>
      <g fill="currentColor" stroke="none">
        <circle cx="100" cy="32"  r="5.5" opacity="0.92"/>
        <circle cx="100" cy="56"  r="5.5" opacity="0.85"/>
        <circle cx="100" cy="80"  r="5.5" opacity="0.78"/>
        <circle cx="100" cy="104" r="6.5" opacity="0.95"/>
        <circle cx="100" cy="128" r="5.5" opacity="0.78"/>
        <circle cx="100" cy="152" r="5.5" opacity="0.7"/>
        <circle cx="100" cy="174" r="5.5" opacity="0.6"/>
      </g>
      <g fill="none" stroke="currentColor" stroke-width="0.4" opacity="0.55">
        <circle cx="100" cy="32"  r="11"/>
        <circle cx="100" cy="174" r="11"/>
      </g>
    </svg>
  `,

  // 06 Lotus Healing — eight-petal lotus with center
  ornLotus: () => `
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.5" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <circle cx="100" cy="100" r="84" opacity="0.3"/>
      <g opacity="0.85" fill="currentColor" stroke="none">
        <g>
          <path d="M100 36 C 108 60, 108 80, 100 100 C 92 80, 92 60, 100 36 Z" opacity="0.75"/>
        </g>
        <g transform="rotate(45 100 100)">
          <path d="M100 36 C 108 60, 108 80, 100 100 C 92 80, 92 60, 100 36 Z" opacity="0.55"/>
        </g>
        <g transform="rotate(90 100 100)">
          <path d="M100 36 C 108 60, 108 80, 100 100 C 92 80, 92 60, 100 36 Z" opacity="0.55"/>
        </g>
        <g transform="rotate(135 100 100)">
          <path d="M100 36 C 108 60, 108 80, 100 100 C 92 80, 92 60, 100 36 Z" opacity="0.55"/>
        </g>
        <g transform="rotate(180 100 100)">
          <path d="M100 36 C 108 60, 108 80, 100 100 C 92 80, 92 60, 100 36 Z" opacity="0.55"/>
        </g>
        <g transform="rotate(225 100 100)">
          <path d="M100 36 C 108 60, 108 80, 100 100 C 92 80, 92 60, 100 36 Z" opacity="0.55"/>
        </g>
        <g transform="rotate(270 100 100)">
          <path d="M100 36 C 108 60, 108 80, 100 100 C 92 80, 92 60, 100 36 Z" opacity="0.55"/>
        </g>
        <g transform="rotate(315 100 100)">
          <path d="M100 36 C 108 60, 108 80, 100 100 C 92 80, 92 60, 100 36 Z" opacity="0.55"/>
        </g>
      </g>
      <circle cx="100" cy="100" r="6" fill="currentColor" stroke="none"/>
      <circle cx="100" cy="100" r="14" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.6"/>
    </svg>
  `,
};
