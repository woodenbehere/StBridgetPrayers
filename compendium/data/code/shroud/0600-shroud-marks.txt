/* The Shroud: placing the 5,475 marks */
/* ---------- the Shroud: 5,475 wounds ----------
   Two figures, front and back, side by side on a linen cloth. 5,475 small marks are placed where the
   Passion places them (most across the back from the scourging). One mark lights for every Our Father
   and Hail Mary of the one-year devotion; in the twelve-year devotion the 7 bloodsheds fill together
   as the 12 years go on. Region names and the prayer each opens are in SHROUD_REGIONS below. */
const SHROUD_N = 5475;
const SH_FRONT_X = 105,
  SH_BACK_X = 315,
  SH_Y = 18;
// how many marks each part of the body carries (adds up to 5,475)
const SH_ALLOC = {
  crownF: 160,
  face: 120,
  hands: 100,
  feet: 100,
  side: 60,
  chest: 500,
  loins: 120,
  armsF: 300,
  legsF: 420,
  crownB: 240,
  shoulder: 160,
  back: 1900,
  armsB: 300,
  legsB: 995,
};
// which part belongs to which group, and the prayer it opens (0 = first prayer)
const SHROUD_REGIONS = {
  one: [
    {
      name: 'The crown of thorns',
      parts: ['crownF', 'crownB'],
      prayer: 0,
      text: 'Crowned with thorns, a reed placed in His Hands.',
    },
    { name: 'The Holy Face', parts: ['face'], prayer: 1, text: 'Buffeted and spat upon by His enemies.' },
    {
      name: 'The hands and feet',
      parts: ['hands', 'feet'],
      prayer: 2,
      text: 'Nailed to the Cross by blow after blow.',
    },
    {
      name: 'The arms',
      parts: ['armsF', 'armsB'],
      prayer: 2,
      text: 'Stretched on the Cross and pulled from all sides, His Limbs dislocated.',
    },
    {
      name: 'The wounded shoulder',
      parts: ['shoulder'],
      prayer: 3,
      text: 'The bruises and the weakness of all His Members.',
    },
    {
      name: 'The scourging',
      parts: ['chest', 'loins', 'back'],
      prayer: 11,
      text: 'The multitude of wounds with which He was covered.',
    },
    {
      name: 'From head to foot',
      parts: ['legsF', 'legsB'],
      prayer: 9,
      text: 'Plunged in an abyss of suffering from the soles of His Feet to the crown of His Head.',
    },
    {
      name: 'The pierced side',
      parts: ['side'],
      prayer: 14,
      text: 'Pierced with a lance; blood and water issued forth.',
    },
  ],
  twelve: [
    {
      name: 'The Circumcision',
      parts: ['loins'],
      prayer: 0,
      text: 'The first wounds, the first pains, and the first Bloodshed.',
    },
    {
      name: 'The Mount of Olives',
      parts: ['face'],
      prayer: 1,
      text: 'The suffering of His Heart and every drop of His Bloody Sweat.',
    },
    {
      name: 'The Flogging',
      parts: ['chest', 'back', 'armsF', 'armsB', 'legsF', 'legsB'],
      prayer: 2,
      text: 'The many thousands of Wounds of the Flogging.',
    },
    {
      name: 'The Crowning of Thorns',
      parts: ['crownF', 'crownB'],
      prayer: 3,
      text: 'The Wounds and Precious Blood of His Holy Head.',
    },
    { name: 'The Carrying of the Cross', parts: ['shoulder'], prayer: 4, text: 'His Holy Wound on His Shoulder.' },
    { name: 'The Crucifixion', parts: ['hands', 'feet'], prayer: 5, text: 'His Wounds on the Hands and Feet.' },
    {
      name: 'The Piercing of His Side',
      parts: ['side'],
      prayer: 6,
      text: 'The Blood and Water from the Wound of His Divine Heart.',
    },
  ],
};
const SH_TORSO = [
  [-47, 95],
  [-30, 85],
  [30, 85],
  [47, 95],
  [44, 150],
  [35, 226],
  [42, 276],
  [-42, 276],
  [-35, 226],
  [-44, 150],
];
const SH_ARMS_F = [
  [-48, 99, -56, 196, 8],
  [-56, 196, -6, 262, 7],
  [48, 99, 56, 196, 8],
  [56, 196, 6, 268, 7],
];
const SH_ARMS_B = [
  [-48, 99, -58, 240, 7.5],
  [48, 99, 58, 240, 7.5],
];
const SH_LEGS = [
  [-16, 282, -14, 420, 15],
  [-14, 420, -12, 538, 10],
  [16, 282, 14, 420, 15],
  [14, 420, 12, 538, 10],
];
function shInPoly(x, y, P) {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [xi, yi] = P[i],
      [xj, yj] = P[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
function shEll(x, y, cx, cy, rx, ry) {
  return ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
}
function shCap(x, y, a) {
  const [x1, y1, x2, y2, r] = a,
    dx = x2 - x1,
    dy = y2 - y1,
    t = Math.max(0, Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - x1 - t * dx, y - y1 - t * dy) <= r;
}
const SH_TEST = {
  crownF: (x, y) => {
    const e = shEll(x, y, 0, 40, 22, 28);
    return e > 0.42 && e < 1.5 && y < 42;
  },
  face: (x, y) => shEll(x, y, 0, 50, 14, 17) < 1 && !SH_TEST.crownF(x, y),
  hands: (x, y) => shEll(x, y, -6, 262, 16, 10) < 1 || shEll(x, y, 6, 268, 16, 10) < 1,
  feet: (x, y) => shEll(x, y, -11, 551, 9, 15) < 1 || shEll(x, y, 11, 551, 9, 15) < 1,
  side: (x, y) => shEll(x, y, -28, 172, 10, 14) < 1,
  chest: (x, y) => y < 228 && shInPoly(x, y, SH_TORSO) && !SH_TEST.side(x, y) && !SH_TEST.armsF(x, y),
  loins: (x, y) => y >= 228 && shInPoly(x, y, SH_TORSO) && !SH_TEST.hands(x, y) && !SH_TEST.armsF(x, y),
  armsF: (x, y) =>
    !SH_TEST.hands(x, y) &&
    !SH_TEST.side(x, y) &&
    (shCap(x, y, SH_ARMS_F[1]) ||
      shCap(x, y, SH_ARMS_F[3]) ||
      ((shCap(x, y, SH_ARMS_F[0]) || shCap(x, y, SH_ARMS_F[2])) && !shInPoly(x, y, SH_TORSO))),
  legsF: (x, y) => y > 277 && y < 536 && SH_LEGS.some(a => shCap(x, y, a)),
  crownB: (x, y) => {
    const e = shEll(x, y, 0, 40, 22, 28);
    return e > 0.42 && e < 1.5;
  },
  shoulder: (x, y) => shEll(x, y, 30, 104, 20, 15) < 1,
  back: (x, y) => shInPoly(x, y, SH_TORSO) && !SH_TEST.shoulder(x, y),
  armsB: (x, y) => SH_ARMS_B.some(a => shCap(x, y, a)) && !shInPoly(x, y, SH_TORSO) && !SH_TEST.shoulder(x, y),
  legsB: (x, y) => y > 277 && y < 546 && SH_LEGS.some(a => shCap(x, y, a)),
};
const SH_BOX = {
  crownF: [-34, 6, 34, 44],
  face: [-15, 32, 15, 68],
  hands: [-24, 250, 24, 280],
  feet: [-22, 534, 22, 568],
  side: [-40, 156, -16, 188],
  chest: [-50, 86, 50, 230],
  loins: [-46, 226, 46, 278],
  legsF: [-34, 280, 34, 540],
  crownB: [-34, 4, 34, 76],
  shoulder: [8, 88, 52, 120],
  back: [-50, 86, 50, 278],
  legsB: [-34, 280, 34, 550],
  armsF: [-66, 88, 66, 272],
  armsB: [-68, 88, 68, 250],
};
let SH_DOTS = null,
  SH_ORDER = null;
function shBuild() {
  if (SH_DOTS) return;
  let seed = 20261119;
  const rnd = () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  SH_DOTS = [];
  for (const part in SH_ALLOC) {
    const n = SH_ALLOC[part],
      [x0, y0, x1, y1] = SH_BOX[part],
      test = SH_TEST[part],
      front = !['crownB', 'shoulder', 'back', 'armsB', 'legsB'].includes(part),
      ox = front ? SH_FRONT_X : SH_BACK_X;
    const grid = new Map(),
      cell = 2,
      minD = part === 'back' || part === 'crownB' || part === 'crownF' ? 1.75 : 2.1;
    let made = 0,
      tries = 0;
    while (made < n && tries < n * 400) {
      tries++;
      const x = x0 + rnd() * (x1 - x0),
        y = y0 + rnd() * (y1 - y0);
      if (!test(x, y)) continue;
      const relax = tries > n * 200;
      if (!relax) {
        const gx = Math.floor(x / cell),
          gy = Math.floor(y / cell);
        let ok = true;
        for (let i = -1; i <= 1 && ok; i++)
          for (let j = -1; j <= 1 && ok; j++) {
            const L = grid.get(gx + i + ',' + (gy + j));
            if (L)
              for (const q of L)
                if (Math.hypot(q[0] - x, q[1] - y) < minD) {
                  ok = false;
                  break;
                }
          }
        if (!ok) continue;
        const k = gx + ',' + gy;
        if (!grid.has(k)) grid.set(k, []);
        grid.get(k).push([x, y]);
      }
      SH_DOTS.push({ x: ox + x, y: SH_Y + y, part });
      made++;
    }
  }
  // the order in which marks light: scattered gently over the whole body
  SH_ORDER = SH_DOTS.map((_, i) => i);
  for (let i = SH_ORDER.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [SH_ORDER[i], SH_ORDER[j]] = [SH_ORDER[j], SH_ORDER[i]];
  }
}
