/* Icon pictures for each prayer */
/* ---------- icon rows and the swipe box ----------
   Each prayer has a row of icons: praying hands (Our Father), a rose (Hail Mary), and a picture for
   the prayer itself. Tap the icons as you pray, or swipe the box under them: left for the next prayer,
   right to go back. Kept per devotion for today only. When every row is finished, today is marked prayed. */
const BD_ICON = {
  of: `<circle class="hp-i" r="24"/><g transform="scale(.7) translate(0,2)"><path class="hp-o" d="M1,-24 C5,-23 7,-18 8,-11 L10.5,3 C11.2,7 12.5,9.5 15,11.5 L9.5,18.5 L1,12 Z"/><path class="hp-o" d="M-1,-24 C-5,-23 -7,-18 -8,-11 L-10.5,3 C-11.2,7 -12.5,9.5 -15,11.5 L-9.5,18.5 L-1,12 Z"/><path class="hp-i" d="M9.5,18.5 L15,11.5 L21,16 L15.5,23 Z"/><path class="hp-i" d="M-9.5,18.5 L-15,11.5 L-21,16 L-15.5,23 Z"/></g>`,
  hm: (() => {
    let o = '',
      n = '';
    for (let k = 0; k < 5; k++)
      o += `<ellipse class="hp-o" cx="0" cy="-11" rx="11" ry="13" transform="rotate(${k * 72})"/>`;
    for (let k = 0; k < 5; k++)
      n += `<ellipse class="hp-i" cx="0" cy="-6" rx="6.5" ry="8.5" transform="rotate(${k * 72 + 36})"/>`;
    return o + n + `<path class="hp-c" d="M0,-3 C4,-3 4,3 0,3 C-5,3 -5,-5 1,-6 C7,-6 8,4 1,7"/>`;
  })(),
  chalice: `<circle class="hp-i" cx="0" cy="-21" r="4"/><path class="hp-o" d="M-14,-15 H14 C14,0 8,5 0,5 C-8,5 -14,0 -14,-15Z"/><rect class="hp-i" x="-2.5" y="5" width="5" height="10"/><path class="hp-o" d="M-12,22 C-12,17 -6,15 0,15 C6,15 12,17 12,22Z"/>`,
  shield: `<path class="hp-o" d="M0,-23 L18,-16 C18,3 11,15 0,23 C-11,15 -18,3 -18,-16Z"/><path class="hp-i" d="M-2.6,-13 h5.2 v7 h7 v5 h-7 v14 h-5.2 v-14 h-7 v-5 h7z"/>`,
  nails: [-26, 0, 26]
    .map(
      a =>
        `<g transform="rotate(${a})"><rect class="hp-i" x="-6" y="-24" width="12" height="4.5" rx="1.5"/><path class="hp-o" d="M-2.6,-19.5 h5.2 l-1,30 l-1.6,7 l-1.6,-7z"/></g>`
    )
    .join(''),
  heart: `<path class="hp-o" d="M0,22 C-21,7 -21,-10 -9,-10 C-4,-10 -1,-7 0,-4 C1,-7 4,-10 9,-10 C21,-10 21,7 0,22Z"/><path class="hp-i" d="M-1.8,-25 h3.6 v4 h4 v3.4 h-4 v6 h-3.6 v-6 h-4 v-3.4 h4z"/>`,
  heartFlame: `<path class="hp-o" d="M0,22 C-21,7 -21,-10 -9,-10 C-4,-10 -1,-7 0,-4 C1,-7 4,-10 9,-10 C21,-10 21,7 0,22Z"/><path class="hp-i" d="M0,-7 C-5,-12 -3,-18 0,-25 C3,-18 5,-12 0,-7Z"/>`,
  star: `<polygon class="hp-o" points="0,-23 5.8,-7.7 22,-7.1 9.3,2.9 13.6,18.6 0,9.6 -13.6,18.6 -9.3,2.9 -22,-7.1 -5.8,-7.7"/><circle class="hp-i" cx="0" cy="0" r="4"/>`,
  swordHeart: `<g transform="translate(2,2) scale(.85)"><path class="hp-o" d="M0,22 C-21,7 -21,-10 -9,-10 C-4,-10 -1,-7 0,-4 C1,-7 4,-10 9,-10 C21,-10 21,7 0,22Z"/></g><path class="hp-c" d="M-22,-22 L16,16 M-20,-11 L-11,-20"/><path class="hp-i" d="M16,16 L22,22 L19,15Z"/>`,
  drop: `<path class="hp-o" d="M0,-23 C9,-9 15,-1 15,7 A15,15 0 0 1 -15,7 C-15,-1 -9,-9 0,-23Z"/><path class="hp-c" d="M-7,6 C-7,12 -3,14 1,14"/>`,
  sponge: `<path class="hp-c" d="M14,24 L-4,-6"/><ellipse class="hp-o" cx="-8" cy="-13" rx="10" ry="7.5" transform="rotate(-30 -8 -13)"/><circle class="hp-i" cx="-11" cy="-14" r="1.8"/><circle class="hp-i" cx="-5" cy="-11" r="1.6"/><circle class="hp-i" cx="-7" cy="-18" r="1.4"/>`,
  eclipse: `<path class="hp-c" d="M0,-24 V-19 M0,19 V24 M-24,0 H-19 M19,0 H24 M-17,-17 L-13.5,-13.5 M13.5,13.5 L17,17 M-17,17 L-13.5,13.5 M13.5,-13.5 L17,-17"/><circle class="hp-i" r="15"/><circle class="hp-o" cx="4" cy="-3" r="12.5"/>`,
  tablets: `<path class="hp-o" d="M-21,21 V-11 A9.5,9.5 0 0 1 -2,-11 V21Z"/><path class="hp-o" d="M2,21 V-11 A9.5,9.5 0 0 1 21,-11 V21Z"/><path class="hp-c" d="M-16,-5 h9 M-16,2 h9 M-16,9 h9 M7,-5 h9 M7,2 h9 M7,9 h9"/>`,
  wounds: [
    [-15, -12],
    [15, -12],
    [0, 1],
    [-8, 16],
    [8, 16],
  ]
    .map(
      ([x, y]) =>
        `<path class="hp-o" transform="translate(${x},${y}) scale(.42)" d="M0,-20 C9,-8 15,-1 15,7 A15,15 0 0 1 -15,7 C-15,-1 -9,-8 0,-20Z"/>`
    )
    .join(''),
  drops: [
    [-14, -14],
    [0, -18],
    [14, -12],
    [-18, 2],
    [-4, -3],
    [11, 4],
    [-10, 16],
    [5, 17],
    [19, 16],
  ]
    .map(([x, y], i) => `<circle class="${i % 2 ? 'hp-i' : 'hp-o'}" cx="${x}" cy="${y}" r="${i % 3 ? 4 : 5}"/>`)
    .join(''),
  crown:
    `<ellipse class="hp-c" rx="21" ry="10" style="stroke-width:3.2"/><ellipse class="hp-c" rx="17" ry="7"/>` +
    Array.from({ length: 12 }, (_, k) => {
      const a = (k / 12) * 2 * Math.PI,
        x = 21 * Math.cos(a),
        y = 10 * Math.sin(a),
        dx = Math.cos(a + 0.9) * 7,
        dy = Math.sin(a + 0.9) * 5 - 2;
      return `<path class="hp-o" d="M${(x - 1.6).toFixed(1)},${y.toFixed(1)} L${(x + dx).toFixed(1)},${(y + dy).toFixed(1)} L${(x + 1.6).toFixed(1)},${y.toFixed(1)}Z"/>`;
    }).join(''),
  dove: `<path class="hp-o" d="M-21,5 C-11,3 -5,-1 -1,-9 C1,-15 7,-18 11,-15 L19,-13 L13,-9 C14,1 8,11 -4,13 L-14,20 L-11,11 C-15,10 -18,8 -21,5Z"/><path class="hp-i" d="M-3,1 C-7,-9 -15,-16 -22,-19 C-20,-8 -14,-1 -3,1Z"/><circle class="hp-c" cx="9" cy="-12" r=".8"/>`,
  grapes:
    `<path class="hp-c" d="M0,-24 C0,-20 2,-18 4,-17"/><path class="hp-i" d="M3,-19 C10,-25 20,-22 22,-15 C14,-13 8,-14 3,-19Z"/>` +
    [
      [-12, -10],
      [-4, -10],
      [4, -10],
      [12, -10],
      [-8, -2],
      [0, -2],
      [8, -2],
      [-4, 6],
      [4, 6],
      [0, 14],
    ]
      .map(([x, y]) => `<circle class="hp-o" cx="${x}" cy="${y}" r="4.6"/>`)
      .join(''),
  scourge: `<rect class="hp-o" x="-3.5" y="-25" width="7" height="16" rx="2.5"/><path class="hp-c" d="M0,-9 C-8,-1 -12,8 -15,20 M0,-9 C0,3 0,12 0,22 M0,-9 C8,-1 12,8 15,20"/><circle class="hp-i" cx="-11" cy="6" r="2.6"/><circle class="hp-i" cx="-15" cy="20" r="2.6"/><circle class="hp-i" cx="0" cy="8" r="2.6"/><circle class="hp-i" cx="0" cy="22" r="2.6"/><circle class="hp-i" cx="11" cy="6" r="2.6"/><circle class="hp-i" cx="15" cy="20" r="2.6"/>`,
  crossTilt: `<g transform="rotate(-28)"><path class="hp-o" d="M-3.6,-25 h7.2 v11 h12 v7 h-12 v31 h-7.2 v-31 h-12 v-7 h12z"/></g>`,
  lanceHeart: `<g transform="translate(-3,3) scale(.82)"><path class="hp-o" d="M0,22 C-21,7 -21,-10 -9,-10 C-4,-10 -1,-7 0,-4 C1,-7 4,-10 9,-10 C21,-10 21,7 0,22Z"/></g><path class="hp-c" d="M24,-24 L-4,4"/><path class="hp-i" d="M-4,4 L-10,14 L-1,8Z"/><circle class="hp-i" cx="-6" cy="16" r="2"/>`,
};
const BD_MOTIF = {
  one: [
    'chalice',
    'shield',
    'nails',
    'heart',
    'star',
    'swordHeart',
    'drop',
    'sponge',
    'eclipse',
    'tablets',
    'wounds',
    'drops',
    'crown',
    'dove',
    'grapes',
  ],
  twelve: ['drop', 'chalice', 'scourge', 'crown', 'crossTilt', 'nails', 'lanceHeart'],
};
