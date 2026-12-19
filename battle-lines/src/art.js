/* ================= DRAWINGS ================= */
/* icons, 24 x 24, drawn with the text colour */
const IC = {
  back: '<path d="M15 4 7 12l8 8"/>', close: '<path d="M5 5l14 14M19 5 5 19"/>', info: '<path d="M12 11v7M12 6v.5"/><circle cx="12" cy="12" r="9.5"/>',
  advance: '<path d="M12 21V5M5 11l7-7 7 7"/>', hold: '<path d="M4 4h16v7c0 5-4 8-8 10-4-2-8-5-8-10z"/>', flank: '<path d="M6 21V10a5 5 0 0 1 10 0v7M11 13l5 5 5-5"/>',  flankl: '<path d="M18 21V10a5 5 0 0 0-10 0v7M13 13l-5 5-5-5"/>', flankr: '<path d="M6 21V10a5 5 0 0 1 10 0v7M11 13l5 5 5-5"/>', now: '<path d="M13 2 5 13h6l-1 9 9-12h-7z"/>', meet: '<path d="M2 12h8M6.5 8l4 4-4 4M22 12h-8M17.5 8l-4 4 4 4"/>', cloud: '<path d="M7 19a5 5 0 0 1-.5-10A6 6 0 0 1 18 9.500 4.800 4.800 0 0 1 17.500 19zM9 14l2.200 2.200L15.500 12"/>', aim: '<path d="M12 2v5M12 17v5M2 12h5M17 12h5"/><circle cx="12" cy="12" r="6"/>', fallb: '<path d="M12 3v13M6 11l6 6 6-6M4 21h16"/>',
  reserve: '<path d="M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9"/>', lead: '<path d="M4 8h16M4 13h16M12 22v-5M9 19l3-3 3 3"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>', pause: '<path d="M8 5v14M16 5v14"/>', play: '<path d="M7 4l13 8-13 8z"/>', sound: '<path d="M4 9v6h4l6 5V4L8 9zM18 8c2 2 2 6 0 8"/>', mute: '<path d="M4 9v6h4l6 5V4L8 9zM18 9l4 6M22 9l-4 6"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', bulb: '<path d="M9 18h6M10 21h4M8 15a7 7 0 1 1 8 0l-1 3H9z"/>', star: '<path d="M12 2.5l2.9 6.3 6.8.8-5 4.7 1.3 6.8L12 17.7l-6 3.4 1.3-6.8-5-4.7 6.8-.8z"/>', lock: '<path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"/>', redo: '<path d="M20 12a8 8 0 1 1-3-6.2M20 3v5h-5"/>',
  share: '<path d="M12 15V3M8 6.5L12 3l4 3.5M8 10H5v11h14V10h-3"/>', add: '<path d="M3 3h18v18H3zM12 8v8M8 12h8"/>', more: '<path d="M9 4l8 8-8 8"/>',
  book: '<path d="M12 6c-2-2-5-2-9-2v15c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v15"/>', warn: '<path d="M12 3 2 21h20zM12 10v5M12 18v.3"/>', ok: '<path d="M4 13l5 5L20 6"/>', flag: '<path d="M6 22V3M6 4c5-2 8 3 13 0v9c-5 3-8-2-13 0"/>'
};
const ic = (n, fill) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;

/* the picture behind a commander's order: weapons only, nobody's face */
function orderSVG(k, team) {
  const ink = '#171326', D = team ? '#a81424' : '#1b3fb5', L = team ? '#ffab9d' : '#9cc6ff', st = `stroke="${ink}" stroke-width="5" stroke-linejoin="round"`, g = (t, b) => `<g transform="${t}">${b}</g>`;
  const sword = `<path d="M-9 60H9V-70L0 -92L-9 -70Z" fill="#eef4fb" ${st}/><path d="M0 -88V58" stroke="#aebbd0" stroke-width="4"/><rect x="-27" y="58" width="54" height="13" rx="4" fill="#ffc933" ${st}/><rect x="-7" y="71" width="14" height="30" fill="#8a5a36" ${st}/><circle cy="106" r="9" fill="#ffc933" ${st}/>`;
  const shield = `<path d="M-44 -78H44V50C44 74 18 90 0 98C-18 90 -44 74 -44 50Z" fill="${D}" ${st}/><path d="M-30 -64H30V46C30 62 12 74 0 80C-12 74 -30 62 -30 46Z" fill="none" stroke="#f7f3ea" stroke-width="6"/><path d="M0 -34L26 4L0 42L-26 4Z" fill="#ffc933" ${st}/>`;
  const lance = `<path d="M-260 7L120 4V-4L-260 -7Z" fill="#f7f3ea" ${st}/><path d="M120 -13L196 0L120 13Z" fill="#dfe7f2" ${st}/><path d="M60 -6L20 -44L96 -6Z" fill="${L}" ${st}/><path d="M-120 -24L-92 -8V8L-120 24Z" fill="#8391a8" ${st}/>`;
  const arrow = `<path d="M0 -62V46" stroke="${ink}" stroke-width="11"/><path d="M0 -62V46" stroke="#b98350" stroke-width="5"/><path d="M-11 40H11L0 72Z" fill="#eef4fb" ${st}/><path d="M0 -44L-13 -60V-78L0 -64L13 -78V-60Z" fill="#f7f3ea" ${st}/>`;
  const P = { rally: g('translate(350 92) rotate(8)', sword) + [-250, -150, 150, 250].map(x => g(`translate(${350 + x} 122) rotate(${x / 18}) scale(.74)`, sword)).join(''), wall: [-264, -176, -88, 0, 88, 176, 264].map(x => g(`translate(${350 + x} 98)`, shield)).join(''), gallop: [[330, 46], [470, 98], [370, 150]].map(([x, y]) => g(`translate(${x} ${y}) rotate(-3)`, lance)).join(''), rain: [[70, 60], [150, 120], [215, 40], [290, 104], [360, 50], [430, 124], [500, 62], [575, 110], [640, 44]].map(([x, y]) => g(`translate(${x} ${y}) rotate(18) scale(.95)`, arrow)).join('') };
  return `<svg viewBox="0 0 700 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0H700V190H0Z" fill="${team ? '#ee2f38' : '#2f6bff'}"/><path d="M0 130L700 40V190H0Z" fill="${D}" opacity=".45"/>${P[k]}</svg>`;
}
