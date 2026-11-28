/* Ícones simplificados (SVG, 24×24). Todos usam "currentColor",
   exceto a lua de sangue, que é sempre vermelha. */
(function () {
  const S = (inner, extra = "") =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ${extra}>${inner}</svg>`;

  const img = (cls) => `<span class="mask-icon ${cls}" aria-hidden="true"></span>`;

  window.ICONS = {
    /* Lobisomem: silhueta fornecida (assets/lobisomem.png) */
    wolf: img("mask-wolf"),
    /* Símbolo do culto (assets/simbolo-culto.png), sempre na cor verde */
    cult: img("mask-cult"),

    moon: S(`<path d="M15.5 3.5a8.5 8.5 0 1 0 5 13.6A7 7 0 0 1 15.5 3.5z"/>`),
    fullmoon: S(`<circle cx="12" cy="12" r="7.5"/><circle cx="9.5" cy="10" r="1.2" stroke-width="1.1"/><circle cx="14.2" cy="14" r="1.6" stroke-width="1.1"/><circle cx="14.5" cy="8.8" r=".7" stroke-width="1"/>`),
    bloodmoon:
      `<svg viewBox="0 0 24 24" class="blood" stroke-linecap="round">
         <circle class="bm-disc" cx="12" cy="12" r="6.5" fill="#B3121B" stroke="#E0303A" stroke-width="1"/>
         <circle cx="10" cy="10.5" r="1.1" fill="#7A0A10"/><circle cx="14" cy="13.5" r="1.4" fill="#7A0A10"/>
         <path class="drop d1" d="M9.6 18.4c0 0-.9 1.3-.9 1.9a.9.9 0 0 0 1.8 0c0-.6-.9-1.9-.9-1.9z" fill="#D21B26"/>
         <path class="drop d2" d="M12.8 18.7c0 0-.8 1.1-.8 1.6a.8.8 0 0 0 1.6 0c0-.5-.8-1.6-.8-1.6z" fill="#D21B26"/>
         <path class="drop d3" d="M15.2 17.6c0 0-.7 1-.7 1.4a.7.7 0 0 0 1.4 0c0-.4-.7-1.4-.7-1.4z" fill="#D21B26"/>
       </svg>`,
    cross: S(`<path d="M12 3v18M7 8h10"/>`),
    baby: S(`<circle cx="12" cy="8" r="4"/><path d="M10.5 7.6h.01M13.5 7.6h.01M10.8 9.6c.7.5 1.7.5 2.4 0"/><path d="M6.5 20c.6-3.6 2.8-5.6 5.5-5.6s4.9 2 5.5 5.6"/><path d="M12 4c.6-.9 1.6-1 2-.6"/>`),
    tank: S(`<rect x="3" y="13" width="18" height="5" rx="2.5"/><path d="M6.5 13v-2.5h8V13M14.5 11.7H21"/><circle cx="7" cy="15.5" r=".8"/><circle cx="12" cy="15.5" r=".8"/><circle cx="17" cy="15.5" r=".8"/>`),
    rings: S(`<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M10.5 5.5 12 4l1.5 1.5L12 7z"/>`),
    book: S(`<path d="M4 5.5c2.7-1.2 5.3-1.2 8 .5 2.7-1.7 5.3-1.7 8-.5V19c-2.7-1.2-5.3-1.2-8 .5-2.7-1.7-5.3-1.7-8-.5z"/><path d="M12 6v13.5"/>`),
    lock: S(`<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><path d="M12 14.5v2.5"/>`),
    eye: S(`<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M12 2v1.5M5 4l1 1.2M19 4l-1 1.2"/>`),
    building: S(`<path d="M4 20.5h16M5.5 20.5V10h13v10.5M3.5 10 12 4.5 20.5 10"/><path d="M9 20.5v-5h6v5M8 12.5h.01M12 12.5h.01M16 12.5h.01"/>`),
    venus: S(`<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>`),
    flame: S(`<path d="M12 21c-3.6 0-6-2.5-6-5.8 0-3.6 3-5.4 3.6-9.2 2.2 1.4 3 3.4 3 5 1-.6 1.6-1.8 1.7-3 2 1.6 3.7 4.2 3.7 7.2 0 3.3-2.4 5.8-6 5.8z"/>`),
    vessel: S(`<path d="M8 3.5h8M9 3.5v3.2c-2.6 1.1-4.3 3.6-4.3 6.5 0 4.1 3.3 7.3 7.3 7.3s7.3-3.2 7.3-7.3c0-2.9-1.7-5.4-4.3-6.5V3.5"/><path d="M6 13.5h12"/>`),
    crown: S(`<path d="M4 18.5h16M4.5 16 3.5 7.5l4.8 3.5L12 5l3.7 6 4.8-3.5-1 8.5z"/>`),
    dagger: S(`<path d="M12 2.5 13.6 6v8.5h-3.2V6z"/><path d="M8 14.5h8M12 14.5v4"/><circle cx="12" cy="20" r="1.4"/>`),
    gavel: S(`<path d="m13.5 4.5 6 6M11 7l6 6M12.2 5.8l4.9 4.9-2.4 2.4-4.9-4.9zM12.6 11.4 5 19"/><path d="M14 20.5h7"/>`),
    pentagram: S(`<circle cx="12" cy="12" r="9.4"/><path d="M12 21.3 6.53 4.48 20.85 14.87H3.16L17.47 4.48z"/>`, 'stroke-width="1.5"'),
    question: S(`<path d="M9 9a3 3 0 1 1 4.4 2.6c-.9.5-1.4 1.2-1.4 2.2v.7"/><path d="M12 18h.01"/>`),
    /* Letra K/G/Q do Kosthenic (início de palavra) */
    glyph: S(`<path d="M4.5 5.5Q12 16.5 19.5 5.5"/><path d="M5 19.5 12 11l7 8.5"/>`, 'stroke-width="2"')
  };

  /* Algarismos Kosthenic (sistema trinário) */
  window.KOSTHENIC_DIGITS = {
    0: `<path d="M5 6.5c-1.8 3.2-.6 7.5 3.6 7.9 3.9.4 6.4-2.8 5.4-6.1"/><circle cx="9.6" cy="8.6" r="2.1"/><path d="M9.6 6.5V2.8l3 .9"/>`,
    1: `<path d="M3.5 14.5h10M7.5 14.5V9"/><path d="M4.5 9.5c2.6-.6 5.4-2.3 8-4.8M8.5 4.2l3.5 4.6"/>`,
    2: `<path d="M3.5 3h10L8.5 10.3z"/><circle cx="8.5" cy="13" r="2.1"/>`
  };
})();
