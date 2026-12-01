// Generates public/v2/hero-moods.riv: the hero's four looping line-art scenes
// (Sleeping, Working, Football, Gaming) as a Rive file with one state machine.
//
//   node scripts/build-hero-moods-riv.mjs
//
// State machine "Moods": number input "mood" (0-3) picks the loop, and a change
// of mood blends the character's pose from one loop into the next.
// The drawings are authored below as SVG-style paths; motion is described as
// functions of time and baked to linear keys. Pass `--preview <dir>` to also
// write an SVG film strip of each loop and of the changes between them.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT_FILE = resolve(dirname(fileURLToPath(import.meta.url)), '../public/v2/hero-moods.riv');

// Scenes are drawn on a 240x194 artboard with the floor at y=190.
const STAGE = { w: 240, h: 194 };
const FPS = 60;
const BLEND_MS = 550; // how long one mood takes to become the next
const W = 0xffffffff;
const B = 0xff000000;
const DEG = Math.PI / 180;

/* ───────────────────────── scene description DSL ───────────────────────── */

const g = (attrs, children) => ({ kind: 'g', ...attrs, children: children.filter(Boolean) });
const p = (d, style = {}) => ({ kind: 'shape', subpaths: parsePath(d), ...style });
const KAPPA = 0.5522847498;

function ellipse(cx, cy, rx, ry, style = {}) {
  const kx = rx * KAPPA;
  const ky = ry * KAPPA;
  const verts = [
    { x: cx, y: cy - ry, in: [-kx, 0], out: [kx, 0] },
    { x: cx + rx, y: cy, in: [0, -ky], out: [0, ky] },
    { x: cx, y: cy + ry, in: [kx, 0], out: [-kx, 0] },
    { x: cx - rx, y: cy, in: [0, ky], out: [0, -ky] },
  ];
  return { kind: 'shape', subpaths: [{ closed: true, verts }], ...style };
}

function roundRect(x, y, w, h, r, style = {}) {
  const k = r * KAPPA;
  const verts = [
    { x: x + r, y, in: [-k, 0] },
    { x: x + w - r, y, out: [k, 0] },
    { x: x + w, y: y + r, in: [0, -k] },
    { x: x + w, y: y + h - r, out: [0, k] },
    { x: x + w - r, y: y + h, in: [k, 0] },
    { x: x + r, y: y + h, out: [-k, 0] },
    { x, y: y + h - r, in: [0, k] },
    { x, y: y + r, out: [0, -k] },
  ];
  return { kind: 'shape', subpaths: [{ closed: true, verts }], ...style };
}

/** Supports M L H V Q Z (absolute and relative), which is all the art uses. */
function parsePath(d) {
  const tokens = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g);
  const subpaths = [];
  let current = null;
  let x = 0;
  let y = 0;
  let cmd = '';
  let i = 0;
  const num = () => parseFloat(tokens[i++]);
  const line = (nx, ny) => {
    x = nx;
    y = ny;
    current.verts.push({ x, y });
  };
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++];
    const rel = cmd === cmd.toLowerCase();
    switch (cmd.toUpperCase()) {
      case 'M': {
        const nx = num() + (rel ? x : 0);
        const ny = num() + (rel ? y : 0);
        current = { closed: false, verts: [] };
        subpaths.push(current);
        line(nx, ny);
        cmd = rel ? 'l' : 'L';
        break;
      }
      case 'L':
        line(num() + (rel ? x : 0), num() + (rel ? y : 0));
        break;
      case 'H':
        line(num() + (rel ? x : 0), y);
        break;
      case 'V':
        line(x, num() + (rel ? y : 0));
        break;
      case 'Q': {
        const cx = num() + (rel ? x : 0);
        const cy = num() + (rel ? y : 0);
        const nx = num() + (rel ? x : 0);
        const ny = num() + (rel ? y : 0);
        const from = current.verts[current.verts.length - 1];
        from.out = [((cx - x) * 2) / 3, ((cy - y) * 2) / 3];
        current.verts.push({ x: nx, y: ny, in: [((cx - nx) * 2) / 3, ((cy - ny) * 2) / 3] });
        x = nx;
        y = ny;
        break;
      }
      case 'Z': {
        const first = current.verts[0];
        const last = current.verts[current.verts.length - 1];
        if (current.verts.length > 1 && Math.hypot(first.x - last.x, first.y - last.y) < 1e-6) {
          first.in = last.in;
          current.verts.pop();
        }
        current.closed = true;
        x = first.x;
        y = first.y;
        // A command after Z continues from the start point in a new subpath.
        current = { closed: false, verts: [{ x, y }] };
        subpaths.push(current);
        break;
      }
      default:
        throw new Error(`Unsupported path command "${cmd}" in "${d}"`);
    }
  }
  return subpaths.filter((s) => s.verts.length > 1);
}

const pt = ([x, y]) => `${+x.toFixed(2)} ${+y.toFixed(2)}`;
const poly = (points, style) => p(`M${points.map(pt).join('L')}Z`, style);
const line = (from, to, style) => p(`M${pt(from)}L${pt(to)}`, style);

/**
 * Flat artwork (a screen's contents) placed on a slanted surface. Nodes can
 * only rotate and scale, so the shear is split into rotate, scale, rotate.
 * `u` and `v` are where one unit of the artwork's x and y land on the stage.
 */
function plane(origin, [a, b], [c, d], children) {
  const e = (a + d) / 2;
  const f = (a - d) / 2;
  const m = (b + c) / 2;
  const h = (b - c) / 2;
  const q = Math.hypot(e, h);
  const r = Math.hypot(f, m);
  const a1 = Math.atan2(m, f);
  const a2 = Math.atan2(h, e);
  return g({ x: origin[0], y: origin[1], rot: (a2 + a1) / 2 / DEG, sx: q + r, sy: q - r }, [
    g({ rot: (a2 - a1) / 2 / DEG }, children),
  ]);
}

/* ──────────────────────────── motion helpers ──────────────────────────── */

// Every scene is one loop in which each part reacts to the same events (a
// kick, a keystroke, a shot), rather than parts wobbling on unrelated timers.
// Track functions take a time in seconds and return a value.

const EASE = [0.42, 0, 0.58, 1]; // settle in and out
const OUT = [0.2, 0.7, 0.3, 1]; // fast start, soft landing
const IN = [0.5, 0, 0.9, 0.55]; // wind up, still moving at the end
const BACK = [0.3, 1.7, 0.5, 1]; // overshoot, then settle
const LINEAR = [0, 0, 1, 1];

function bezier([x1, y1, x2, y2], x) {
  const f = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t ** 2 * (1 - t) + t ** 3;
  let lo = 0;
  let hi = 1;
  for (let n = 0; n < 40; n++) {
    const mid = (lo + hi) / 2;
    if (f(x1, x2, mid) < x) lo = mid;
    else hi = mid;
  }
  return f(y1, y2, (lo + hi) / 2);
}

/** Keyframes as [seconds, value, easingToNextKey?]; 'hold' jumps at the next key. */
function keys(stops, defaultEase = EASE) {
  return (s) => {
    let i = 0;
    while (i < stops.length - 2 && s >= stops[i + 1][0]) i++;
    const [t0, v0, ease = defaultEase] = stops[i];
    const [t1, v1] = stops[i + 1];
    if (ease === 'hold') return s >= t1 ? v1 : v0;
    const u = t1 === t0 ? 1 : Math.min(1, Math.max(0, (s - t0) / (t1 - t0)));
    return v0 + (v1 - v0) * bezier(ease, u);
  };
}
const wrap = (s, period) => ((s % period) + period) % period;
/** The same motion, `by` seconds later: how a part is made to lag another. */
const delayed = (fn, by, period) => (s) => fn(wrap(s - by, period));
const mix = (a, b, w) => a + (b - a) * w;
const smooth = (u) => u * u * (3 - 2 * u);

const X = 13;
const Y = 14;
const ROTATION = 15;
const SCALE_X = 16;
const SCALE_Y = 17;
const OPACITY = 18;
const scale = (node, fn) => [
  { node, prop: SCALE_X, fn },
  { node, prop: SCALE_Y, fn },
];

/* ─────────────────────────────── the figure ───────────────────────────── */

// One jointed character, seen side-on and facing right (scenes are mirrored
// afterwards). A scene describes it with a pose: where the hips are, how far
// the torso leans, and where the hands and feet should be. The elbow and knee
// angles are solved from that, so a planted foot stays planted while the body
// moves. Angles are degrees: 0 hangs straight down, positive swings forward.

const LINE = 2.6;
const UPPER_ARM = 26;
const FOREARM = 24;
const REACH = FOREARM + 3; // shoulder-to-palm, which is what a hand target means
const THIGH = 40;
const SHIN = 38;
const SHOULDER = [1, -45]; // from the hip joint, torso upright
const NECK = [1, -50];

/** A limb segment hanging from its joint at 0,0: a rounded, tapering bar. */
function capsule(length, r0, r1, fill) {
  const k0 = r0 * KAPPA;
  const k1 = r1 * KAPPA;
  const verts = [
    { x: -r0, y: 0, out: [0, -k0] },
    { x: 0, y: -r0, in: [-k0, 0], out: [k0, 0] },
    { x: r0, y: 0, in: [0, -k0] },
    { x: r1, y: length, out: [0, k1] },
    { x: 0, y: length + r1, in: [k1, 0], out: [-k1, 0] },
    { x: -r1, y: length, in: [0, k1] },
  ];
  return { kind: 'shape', subpaths: [{ closed: true, verts }], fill, stroke: null };
}

/**
 * Limbs are drawn twice: every segment in black, then every segment again in
 * white and slightly thinner. The outline that leaves runs around the whole
 * limb, with no line across the elbow or knee however far it bends.
 */
function bone(pass, { name, at = [0, 0], angle, length, r }, children = []) {
  const skin =
    pass === 'outline'
      ? capsule(length, r[0], r[1], B)
      : capsule(length, r[0] - LINE, r[1] - LINE, W);
  return g({ name, x: at[0], y: at[1], rot: -angle }, [skin, ...children]);
}
const inFill = (pass, ...shapes) => (pass === 'fill' ? shapes : []);

// Clothing and accessories that only some moods wear. Each is a group that an
// animation shows or hides, so a mood change fades them along with the pose.
const LOOKS = [
  'awake',
  'asleep',
  'headphones',
  'pad',
  'dark',
  'light',
  'kit',
  'shorts',
  'socks',
  'shoes',
  'barefoot',
];
const FIRST_LOOK = ['asleep', 'light', 'barefoot']; // the file opens on Sleeping
const look = (name, children) =>
  g({ name: `look-${name}`, opacity: FIRST_LOOK.includes(name) ? 1 : 0 }, children);

const HEAD = [
  // Neck and face, open at the bottom where the collar covers it.
  p(
    'M-6 3L-6.5-12Q-11-18-10.5-27Q-9.5-39.5 3-39.5Q12-39 14-31L14.5-26.5L19-20.5L15.5-19L16-16.2L14.6-14.6Q15.5-10.5 10.5-9.5L5.5-10L5.5 3',
    { fill: W }
  ),
  p(
    'M13.5-33L16.5-37.5Q9-44.5 0-44Q-12.5-43.5-14-31Q-15-22-9.5-15.5L-7-21Q-4.5-22-4-26.5L1.5-25.5Q2-31 6-32.5Z',
    { fill: B, sw: 1.2 }
  ),
  ellipse(-2.6, -21.5, 2.5, 3.5, { fill: W, sw: 1.8 }),
  look('awake', [
    g({ name: 'blink', origin: [9.6, -25] }, [p('M9.6-26.2v2.4', { sw: 2.4 })]),
    p('M7-30l5.4-.6', { sw: 1.6 }),
    p('M11.4-15.4q2 1.5 4.2.3', { sw: 1.6 }),
  ]),
  look('asleep', [p('M7.6-24.6q2.2 1.8 4.4 0', { sw: 1.8 }), p('M12.4-14.8h2.6', { sw: 1.6 })]),
  look('headphones', [
    p('M-2.6-24Q-5.5-47.5 5-46', { sw: 6 }),
    p('M-2.6-24Q-5.5-47.5 5-46', { stroke: W, sw: 1.8 }),
    roundRect(-8.6, -29.5, 12, 15, 5, { fill: W }),
    roundRect(-5.6, -26.5, 6, 9, 3, { fill: B, stroke: null }),
    p('M-2-15.5Q4-8.5 11.5-11.5', { sw: 1.8 }),
  ]),
];

const TORSO = 'M-7-53Q-14.5-45-14-30Q-13.5-12-12 4.5L11.5 5.5Q14-14 14-30Q14-46 8-53Z';

/**
 * The character, in the pose the file opens in. Joint names are prefixed with
 * `id`, e.g. `me-legF-thigh`; `rig` animates them.
 */
function person(id, pose) {
  const n = (part) => `${id}-${part}`;
  const both = (build) => [build('outline'), build('fill')];

  const arm = (side) =>
    both((pass) =>
      bone(
        pass,
        {
          name: n(`${side}-upper`),
          at: SHOULDER,
          angle: pose[side][0],
          length: UPPER_ARM,
          r: [7, 6.2],
        },
        [
          bone(
            pass,
            {
              name: n(`${side}-fore`),
              at: [0, UPPER_ARM],
              angle: pose[side][1],
              length: FOREARM,
              r: [6.2, 5.2],
            },
            [
              // The gamepad sits in the near hand.
              ...inFill(
                pass,
                side === 'armF' &&
                  look('pad', [
                    roundRect(-4, 17, 14, 22, 5, { fill: B, sw: 1.4 }),
                    p('M6.5 22v.1M6.5 34v.1', { stroke: W, sw: 2.4 }),
                  ])
              ),
              pass === 'outline'
                ? ellipse(0, REACH, 6.2, 6.8, { fill: B, stroke: null })
                : ellipse(0, REACH, 6.2 - LINE, 6.8 - LINE, { fill: W, stroke: null }),
            ]
          ),
          // Short sleeve: black on the dark top, a hem line on the white one.
          ...inFill(
            pass,
            look('dark', [capsule(8, 7, 6.8, B)]),
            look('light', [p('M-4.2 9.5H4.2', { sw: 1.8 })]),
            look('kit', [p('M-6 6.5H6', { stroke: W, sw: 1.6 })])
          ),
        ]
      )
    );

  const leg = (side) =>
    both((pass) =>
      bone(
        pass,
        { name: n(`${side}-thigh`), angle: pose[side][0], length: THIGH, r: [10.5, 8.4] },
        [
          bone(
            pass,
            {
              name: n(`${side}-shin`),
              at: [0, THIGH],
              angle: pose[side][1],
              length: SHIN,
              r: [8.4, 6.2],
            },
            [
              ...inFill(pass, look('socks', [p('M-5.4 6H5.4M-5.2 10.5H5.2', { sw: 2 })])),
              g(
                { name: n(`${side}-foot`), y: SHIN, rot: -pose[side][2] },
                inFill(
                  pass,
                  look('shoes', [
                    p('M-7.4-3.4L-7.8 6.2L17 6.2Q19.6 2.6 14.4 0.4L6.4-5Z', { fill: B, sw: 1.6 }),
                    p('M-6.8 4.3H16.4', { stroke: W, sw: 1.3 }),
                  ]),
                  look('barefoot', [
                    p('M-6.2-4L-6.8 4Q-6.8 6.8-3.6 6.8L11 6.8Q15 6 13 2.6L6.2-4.6Z', {
                      fill: W,
                      sw: 2.2,
                    }),
                  ])
                )
              ),
            ]
          ),
          ...inFill(
            pass,
            look('shorts', [p('M-10.2-8L-12 21L11.6 21L10.2-8Z', { fill: W, sw: 2.4 })])
          ),
        ]
      )
    );

  const torso = (children) => g({ name: n('torso'), rot: pose.torso, sx: pose.chest }, children);
  return g({ name: n('hips'), x: pose.x, y: pose.y }, [
    torso(arm('armB')),
    ...leg('legB'),
    ...leg('legF'),
    torso([
      g({ name: n('head'), x: NECK[0], y: NECK[1], rot: pose.head }, [
        g({ sx: 1.15, sy: 1.15 }, HEAD),
      ]),
      p(TORSO, { fill: B, sw: 1.5 }),
      look('light', [p(TORSO, { fill: W })]),
      ...arm('armF'),
    ]),
  ]);
}

/** Two-bone reach: the angles that put the end of the second bone on `target`. */
function solve([rx, ry], [tx, ty], first, second, bend) {
  const dx = tx - rx;
  const dy = ty - ry;
  const reach = Math.min(
    Math.max(Math.hypot(dx, dy), Math.abs(first - second) + 0.01),
    first + second - 0.01
  );
  const inner = Math.acos((first * first + reach * reach - second * second) / (2 * first * reach));
  const a = Math.atan2(dx, dy) + bend * inner;
  const joint = [rx + first * Math.sin(a), ry + first * Math.cos(a)];
  let b = Math.atan2(tx - joint[0], ty - joint[1]) - a;
  while (b > Math.PI) b -= 2 * Math.PI;
  while (b < -Math.PI) b += 2 * Math.PI;
  return [a / DEG, b / DEG];
}

/**
 * Turns "hips here, hands and feet there" into joint angles.
 * handF/handB: [x, y] for the palm, or leave out and give armF/armB angles.
 * footF/footB: [x, y, pitch] for the ankle; pitch lifts the toes.
 * chest: how far the ribs are out, 1 at rest.
 * F is the limb nearer the viewer, B the one behind the body.
 */
function posed({ x, y, torso = 0, chest = 1, head = 0, handF, handB, armF, armB, footF, footB }) {
  const lean = torso * DEG;
  const shoulder = [
    x + SHOULDER[0] * Math.cos(lean) - SHOULDER[1] * Math.sin(lean),
    y + SHOULDER[0] * Math.sin(lean) + SHOULDER[1] * Math.cos(lean),
  ];
  const arm = (hand, angles) => {
    if (!hand) return angles;
    const [upper, fore] = solve(shoulder, hand, UPPER_ARM, REACH, -1); // elbow behind
    return [upper + torso, fore];
  };
  const leg = ([fx, fy, pitch = 0]) => {
    const [thigh, shin] = solve([x, y], [fx, fy], THIGH, SHIN, 1); // knee in front
    return [thigh, shin, pitch - thigh - shin];
  };
  return {
    x,
    y,
    torso,
    chest,
    head,
    armF: arm(handF, armF),
    armB: arm(handB, armB),
    legF: leg(footF),
    legB: leg(footB),
  };
}

/** Animation tracks that move a `person` through `poseAt(seconds)`. */
function rig(id, poseAt) {
  const part = (name, prop, pick) => ({
    node: `${id}-${name}`,
    prop,
    absolute: true,
    fn: (s) => pick(poseAt(s)),
  });
  const limb = (side, bones) =>
    bones.map((name, i) => part(`${side}-${name}`, ROTATION, (q) => -q[side][i]));
  return [
    part('hips', X, (q) => q.x),
    part('hips', Y, (q) => q.y),
    part('torso', ROTATION, (q) => q.torso),
    part('torso', SCALE_X, (q) => q.chest),
    part('head', ROTATION, (q) => q.head),
    ...limb('armF', ['upper', 'fore']),
    ...limb('armB', ['upper', 'fore']),
    ...limb('legF', ['thigh', 'shin', 'foot']),
    ...limb('legB', ['thigh', 'shin', 'foot']),
  ];
}

/* ───────────────────────────── desk and screens ───────────────────────── */

// Furniture is drawn as if seen from slightly above and to one side, so a
// screen that faces the person is still visible to us as a slanted panel.
// X runs the way the person faces, Y is height, Z is distance from us.
const P = (X3, Y3, Z3 = 0) => [X3 - 0.6 * Z3, 190 - Y3 - 0.15 * Z3];
const mirror = (children) => g({ x: 240, sx: -1 }, children);
const DESK = 72;
const SEAT = [38, 134]; // hip joint of someone sitting on either chair

/** A desk from x0 to x1, its top running from `near` (towards us) to `far`. */
function desk(x0, x1, near, far) {
  // White with an outline, so the legs still read where they cross the letters.
  const leg = (X3, Z3, foot) => [
    line(P(X3, DESK - 3, Z3), P(X3, foot, Z3), { sw: 5.6 }),
    line(P(X3, DESK - 3, Z3), P(X3, foot, Z3), { stroke: W, sw: 2.2 }),
  ];
  return {
    back: [
      ...leg(x0 + 6, far - 3, 0),
      ...leg(x1 - 6, far - 3, 0),
      poly([P(x0, DESK, near), P(x0, DESK, far), P(x0, DESK - 4, far), P(x0, DESK - 4, near)], {
        fill: W,
      }),
      poly([P(x0, DESK, near), P(x1, DESK, near), P(x1, DESK - 4, near), P(x0, DESK - 4, near)], {
        fill: W,
      }),
      poly([P(x0, DESK, near), P(x1, DESK, near), P(x1, DESK, far), P(x0, DESK, far)], {
        fill: W,
      }),
    ],
    // The near legs stand in front of the sitter's shins.
    front: [...leg(x0 + 6, near + 3, 2.5), ...leg(x1 - 6, near + 3, 2.5)],
  };
}

/** A screen facing the sitter: `content` is drawn flat, `w` x `h`, upright. */
function panel(X3, bottom, top, near, far, lean, w, h, content) {
  const nearTop = P(X3 + lean, top, near);
  const farTop = P(X3 + lean, top, far);
  const nearBottom = P(X3, bottom, near);
  return plane(
    nearTop,
    [(farTop[0] - nearTop[0]) / w, (farTop[1] - nearTop[1]) / w],
    [(nearBottom[0] - nearTop[0]) / h, (nearBottom[1] - nearTop[1]) / h],
    [
      roundRect(-2.5, -2.5, w + 5, h + 5, 2.5, { fill: W }),
      p(`M0 0h${w}v${h}h${-w}Z`, { fill: B, stroke: null }),
      ...content,
    ]
  );
}

/** The open eye closes for a moment at each of `times`. */
const blink = (times, period) => ({
  node: 'blink',
  prop: SCALE_Y,
  fn: (s) => (times.some((at) => Math.abs(wrap(s, period) - at) < 0.06) ? 0.12 : 1),
});

/* Sleeping: a slow breath; the z's are breathed out, not on their own clock. */

const SLEEP = 5;
// Inhale, a short hold, a longer exhale, then a rest before the next breath.
const breath = keys([
  [0, 0],
  [1.9, 1],
  [2.2, 1],
  [4.4, 0],
  [SLEEP, 0],
]);
const zTracks = (name, order) => {
  const born = 2.25 + order * 0.42; // one after another as the exhale starts
  const gone = 4.5 + order * 0.12;
  return [
    ...scale(
      name,
      keys([
        [0, 0, 'hold'],
        [born, 0, BACK],
        [born + 0.32, 1],
        [SLEEP, 1],
      ])
    ),
    {
      node: name,
      prop: OPACITY,
      fn: keys([
        [0, 0, 'hold'],
        [born, 0, OUT],
        [born + 0.2, 1],
        [gone - 0.5, 1],
        [gone, 0],
        [SLEEP, 0],
      ]),
    },
    {
      node: name,
      prop: Y,
      fn: keys([
        [0, 5, 'hold'],
        [born, 5, OUT],
        [SLEEP, -9],
      ]),
    },
    { node: name, prop: X, fn: (s) => 1.6 * Math.sin((s - born) * 3.2) },
    { node: name, prop: ROTATION, fn: (s) => 7 * Math.sin((s - born) * 3.2 + 1) },
  ];
};
// A foot twitches once in the middle of the exhale.
const twitch = keys([
  [0, 72],
  [3.2, 72],
  [3.32, 58, OUT],
  [3.5, 76],
  [3.75, 72],
  [SLEEP, 72],
]);
// Flat on the back, one knee up, a hand resting on the stomach.
const sleepPose = (s) =>
  posed({
    x: 105,
    y: 178.4,
    torso: -90,
    chest: 1 + 0.06 * breath(s), // lying down, the torso's width is its height
    head: 13 - 2 * delayed(breath, 0.25, SLEEP)(s),
    armF: [-11, 47 - 4 * breath(s)],
    armB: [-6, 20],
    footF: [146, 183, 0],
    footB: [181, 181.5, twitch(s)],
  });
const sleepLoop = {
  name: 'sleep-loop',
  seconds: SLEEP,
  tracks: [
    ...rig('me', sleepPose),
    blink([], SLEEP),
    ...zTracks('z1', 0),
    ...zTracks('z2', 1),
    ...zTracks('z3', 2),
  ],
};

/** A hand-drawn "z": the runtime build used on the site has no text engine. */
const zed = (name, x, y, size) =>
  g({ name, origin: [x + size * 0.23, y - size * 0.25] }, [
    p(`M${x} ${y - size * 0.5}h${size * 0.46}l${-size * 0.46} ${size * 0.5}h${size * 0.46}`, {
      sw: 2 + size / 18,
    }),
  ]);

const sleeping = {
  name: 'Sleeping',
  look: FIRST_LOOK,
  back: [p('M8 190Q6 176 17 175L45 176Q52 177 51 190Z', { fill: W })],
  front: [],
  // Not mirrored with the rest: a flipped z reads as an s.
  over: [zed('z1', 196, 136, 15), zed('z2', 178, 110, 20), zed('z3', 153, 85, 25)],
};

/* Working: type, reach for the coffee and drink, type some more, then Enter. */

const WORK = 7.5;
const ENTER = 6.9;
const TAPS_PER_SECOND = 8;
const KEY_COLUMNS = [0, 4, -2, 5, 1, -3, 3, 6, -1, 2, -4, 4, 0, 5, -2, 1, 3, -3, 6, 0];
// 1 while the fingers are on the keys, 0 while the hands are doing something else.
const typing = keys([
  [0, 0],
  [0.15, 0],
  [0.25, 1],
  [2.2, 1],
  [2.3, 0],
  [4.95, 0],
  [5.05, 1],
  [6.6, 1],
  [6.7, 0],
  [WORK, 0],
]);
const tap = (s) => {
  const beat = s * TAPS_PER_SECOND;
  const i = Math.floor(beat);
  const u = beat - i;
  const column = (n) => KEY_COLUMNS[n % KEY_COLUMNS.length] * 0.6;
  // Down on each beat, up and across to the next key in between.
  return { x: mix(column(i), column(i + 1), smooth(u)), y: -2.2 * Math.sin(Math.PI * u) };
};

const KEYBOARD_F = P(73, 78, -1);
const KEYBOARD_B = P(74, 78, 13);
const MUG = [P(82, DESK, -27)[0], P(82, DESK, -27)[1] - 6.5]; // its centre, on the desk
const GRIP = [MUG[0] + 3, MUG[1] + 1]; // where the hand holds it
const SIP = [67, 68.5]; // the mug's centre at the mouth
// The near hand when it is not typing: across to the mug and back, and later
// over to Enter. The mug's own travel is added on top while it is held.
const awayX = keys([
  [0, KEYBOARD_F[0]],
  [2.3, KEYBOARD_F[0]],
  [2.72, GRIP[0]],
  [4.63, GRIP[0]],
  [5.0, KEYBOARD_F[0]],
  [6.65, KEYBOARD_F[0]],
  [6.8, KEYBOARD_F[0] + 6],
  [7.06, KEYBOARD_F[0] + 6],
  [WORK, KEYBOARD_F[0]],
]);
const awayY = keys([
  [0, KEYBOARD_F[1] - 1.5],
  [2.3, KEYBOARD_F[1] - 1.5],
  [2.5, KEYBOARD_F[1] - 8],
  [2.72, GRIP[1]],
  [4.63, GRIP[1]],
  [4.8, KEYBOARD_F[1] - 7],
  [5.0, KEYBOARD_F[1] - 1.5],
  [6.65, KEYBOARD_F[1] - 1.5],
  [6.8, KEYBOARD_F[1] - 5, IN],
  [ENTER, KEYBOARD_F[1] + 1.2, OUT],
  [7.06, KEYBOARD_F[1] - 2],
  [WORK, KEYBOARD_F[1] - 1.5],
]);
// 0 with the mug on the desk, 1 with it at the mouth.
const lifted = keys([
  [0, 0],
  [2.85, 0],
  [3.4, 1],
  [4.0, 1],
  [4.5, 0],
  [WORK, 0],
]);
const mugTilt = keys([
  [0, 0],
  [2.95, 0],
  [3.4, -16],
  [3.7, -34],
  [3.95, -16],
  [4.4, 0],
  [WORK, 0],
]);
const otherHandY = keys([
  [0, -1],
  [2.3, -1],
  [2.6, -2.5],
  [4.8, -2.5],
  [5.0, -1],
  [WORK, -1],
]);
// Hunched in while typing, a long lean to reach the mug, upright to drink,
// and a push into Enter.
const workLean = keys([
  [0, 7],
  [2.2, 7.4],
  [2.7, 22],
  [2.85, 22],
  [3.4, 3],
  [4.0, 3],
  [4.5, 22],
  [4.65, 22],
  [5.05, 7.4],
  [6.75, 7.8],
  [ENTER + 0.04, 9, OUT],
  [7.25, 6.4],
  [WORK, 7],
]);
// Eyes follow the mug, the head tips back to drink, and nods once Enter lands.
const workHead = keys([
  [0, 8],
  [2.25, 8],
  [2.7, 0],
  [2.85, 0],
  [3.4, -6],
  [3.7, -13],
  [3.95, -6],
  [4.5, 0],
  [4.65, 0],
  [5.05, 8],
  [ENTER, 8, OUT],
  [7.05, 13],
  [7.3, 6.5],
  [WORK, 8],
]);
const workPose = (s) => {
  const w = typing(s);
  const near = tap(s);
  const far = tap(s + 2.31); // the other hand, off the beat
  const up = lifted(s);
  return posed({
    x: SEAT[0],
    y: SEAT[1],
    torso: workLean(s),
    head: workHead(s) + 0.5 * w * Math.sin(s * 12),
    handF: [
      mix(awayX(s) + up * (SIP[0] - MUG[0]), KEYBOARD_F[0] + near.x, w),
      mix(awayY(s) + up * (SIP[1] - MUG[1]), KEYBOARD_F[1] + near.y, w),
    ],
    handB: [KEYBOARD_B[0] + mix(0, far.x, w), KEYBOARD_B[1] + mix(otherHandY(s), far.y, w)],
    footF: [86, 183, 0],
    footB: [75, 183, 0],
  });
};
const steam = (node, phase) => {
  const u = (s) => wrap(s / 3 + phase, 1);
  // No steam trail while the mug is on the move.
  const still = keys([
    [0, 1],
    [2.85, 1],
    [3.05, 0],
    [4.5, 0],
    [4.9, 1],
    [WORK, 1],
  ]);
  return [
    { node, prop: Y, fn: (s) => 4 - 14 * u(s) },
    { node, prop: X, fn: (s) => 1.8 * Math.sin(u(s) * 8) },
    { node, prop: OPACITY, fn: (s) => 0.9 * Math.sin(Math.PI * u(s)) * still(s) },
  ];
};
const workLoop = {
  name: 'work-loop',
  seconds: WORK,
  tracks: [
    ...rig('me', workPose),
    blink([1.2, 5.6], WORK),
    { node: 'work-mug', prop: X, absolute: true, fn: (s) => mix(MUG[0], SIP[0], lifted(s)) },
    { node: 'work-mug', prop: Y, absolute: true, fn: (s) => mix(MUG[1], SIP[1], lifted(s)) },
    { node: 'work-mug', prop: ROTATION, fn: mugTilt },
    {
      // A line of code that grows with each burst and is cleared by Enter.
      node: 'work-line',
      prop: SCALE_X,
      fn: keys(
        [
          [0, 0.02],
          [0.25, 0.02],
          [2.2, 0.55],
          [5.05, 0.55],
          [6.6, 1],
          [ENTER, 1, OUT],
          [ENTER + 0.12, 0.02],
          [WORK, 0.02],
        ],
        LINEAR
      ),
    },
    {
      // Enter runs it: a tick that stays up until typing starts again.
      node: 'work-ok',
      prop: OPACITY,
      fn: keys([
        [0, 1],
        [0.3, 1],
        [0.6, 0],
        [ENTER + 0.08, 0, 'hold'],
        [ENTER + 0.09, 1],
        [WORK, 1],
      ]),
    },
    ...scale(
      'work-ok',
      keys([
        [0, 1],
        [ENTER + 0.08, 0.4, BACK],
        [ENTER + 0.3, 1],
        [WORK, 1],
      ])
    ),
    ...steam('work-steam', 0),
    ...steam('work-steam2', 0.5),
  ],
};

const CHAIR_BASE = [
  line([40, 150], [40, 177], { sw: 4.5 }),
  p('M21 185L40 177L59 185', { sw: 3.6 }),
  ellipse(21, 186.6, 2.6, 2.6, { fill: B, sw: 1 }),
  ellipse(59, 186.6, 2.6, 2.6, { fill: B, sw: 1 }),
];
const workDesk = desk(56, 148, -32, 26);
const working = {
  name: 'Working',
  look: ['awake', 'dark', 'shoes'],
  back: [
    // Office chair.
    ...CHAIR_BASE,
    p('M26 147Q17 142 18 122', { sw: 3.6 }),
    roundRect(14, 90, 7.5, 34, 3.7, { fill: W }),
    roundRect(21, 143, 40, 7.5, 3.7, { fill: W }),
    ...workDesk.back,
    // Laptop: the deck lies on the desk, the lid stands at its far edge.
    poly([P(62, 74.5, -14), P(90, 74.5, -14), P(90, 74.5, 26), P(62, 74.5, 26)], {
      fill: W,
      sw: 3.4,
    }),
    panel(90, 75, 110, -14, 26, 8.5, 44, 28, [
      p('M4 5h12M8 10h21M8 15h13', { stroke: W, sw: 2 }),
      g({ name: 'work-line', x: 8, y: 20 }, [p('M0 0h25', { stroke: W, sw: 2 })]),
      g({ name: 'work-ok', origin: [36.5, 6], opacity: 0 }, [
        p('M33 6l2.6 2.8 5-5.6', { stroke: W, sw: 2 }),
      ]),
    ]),
  ],
  front: [
    // The mug stands at the near edge, in reach of the near hand.
    g({ name: 'work-mug', x: MUG[0], y: MUG[1] }, [
      g({ name: 'work-steam' }, [p('M-2-11.5q-5-6 0-11', { sw: 2 })]),
      g({ name: 'work-steam2' }, [p('M3-10.5q4-5 0-10', { sw: 2 })]),
      p('M5.5-3.5q6-.5 5 4.5l-5 2'),
      roundRect(-5.5, -6.5, 11, 13, 2, { fill: W }),
    ]),
    ...workDesk.front,
  ],
  over: [],
};

/* Football: keepy-uppy off the boot and the knee. The ball is in free fall
   between touches, and the leg, body, arms and eyes all key off the moment of
   contact. */

const GRAVITY = 860; // px/s², i.e. 9.8 m/s² at this figure's scale
const CONTACT = 0.08; // seconds the ball spends on the boot or thigh
const HIP = [38, 107]; // standing, the supporting knee a little soft
const PLANT = [35, 183, 0];
const ON_BOOT = [HIP[0] + 55, 151]; // the ball's centre while it sits there
const ON_KNEE = [HIP[0] + 29, 85.5];
const KICKS = [
  { off: 'boot', at: ON_BOOT, rise: 80, spin: 200, power: 1 }, // up and back, on to the knee
  { off: 'knee', at: ON_KNEE, rise: 24, spin: 70, power: 0.5 }, // popped forward again
  { off: 'boot', at: ON_BOOT, rise: 50, spin: 150, power: 0.6 }, // a low one, to reset
];
let clock = 0;
const TOUCHES = KICKS.map((kick, i) => {
  const to = KICKS[(i + 1) % KICKS.length].at;
  const up = Math.sqrt((2 * kick.rise) / GRAVITY);
  const down = Math.sqrt((2 * (to[1] - (kick.at[1] - kick.rise))) / GRAVITY);
  const touch = {
    ...kick,
    to,
    speed: -GRAVITY * up,
    air: up + down,
    start: clock,
    launch: clock + CONTACT,
    hit: clock + CONTACT / 2,
  };
  clock += CONTACT + touch.air;
  return touch;
});
const FOOTBALL = clock;

function ball(time) {
  const s = wrap(time, FOOTBALL);
  const index = TOUCHES.findLastIndex((touch) => s >= touch.start);
  const touch = TOUCHES[index];
  const spun = TOUCHES.slice(0, index).reduce((sum, t) => sum + t.spin, 0);
  if (s < touch.launch) {
    const press = Math.sin((Math.PI * (s - touch.start)) / CONTACT);
    return { x: touch.at[0], y: touch.at[1] + 2.5 * press, squash: press, spin: spun };
  }
  const t = s - touch.launch;
  return {
    x: mix(touch.at[0], touch.to[0], t / touch.air),
    y: touch.at[1] + touch.speed * t + (GRAVITY * t * t) / 2, // free fall
    squash: 0,
    spin: spun + (touch.spin * t) / touch.air,
  };
}

/**
 * A value that rests at `rest` and plays `stroke(touch)` around every touch,
 * as [secondsFromContact, value, ease] keys. Laid out on a window starting
 * just before the first touch so no key has to straddle the loop point.
 */
function perTouch(rest, stroke) {
  const lead = 0.27;
  const stops = [[-lead, rest]];
  for (const touch of TOUCHES) {
    stops.push([touch.hit - 0.24, rest]);
    for (const [offset, value, ease] of stroke(touch))
      stops.push([touch.hit + offset, value, ease]);
  }
  stops.push([FOOTBALL - lead, rest]);
  const fn = keys(stops);
  return (s) => fn(wrap(s + lead, FOOTBALL) - lead);
}

// The playing foot. Off the boot: drawn back, whipped up under the ball, held
// there while the ball is on it, a short follow-through, and back down. Off
// the knee: the thigh is lifted level and the shin hangs. x is from the hip.
const ON = -CONTACT / 2;
const OFF = CONTACT / 2;
const footX = perTouch(14, ({ off, power }) =>
  off === 'boot'
    ? [
        [-0.15, 1, IN],
        [ON, 44],
        [OFF, 44, OUT],
        [0.17, 44 + 5 * power],
        [0.42, 14],
      ]
    : [
        [-0.15, 12, IN],
        [ON, 35],
        [OFF, 35, OUT],
        [0.17, 31],
        [0.42, 14],
      ]
);
const footY = perTouch(183, ({ off, power }) =>
  off === 'boot'
    ? [
        [-0.15, 172, IN],
        [ON, 166.5],
        [OFF, 165, OUT],
        [0.17, 165 - 8 * power],
        [0.42, 183, IN],
      ]
    : [
        [-0.15, 170, IN],
        [ON, 145.5],
        [OFF, 143, OUT],
        [0.17, 150],
        [0.42, 183, IN],
      ]
);
const footPitch = perTouch(0, ({ off, power }) =>
  off === 'boot'
    ? [
        [-0.15, -32, IN],
        [ON, 5],
        [OFF, 7, OUT],
        [0.17, 7 + 10 * power],
        [0.42, 0],
      ]
    : [
        [-0.15, -30, IN],
        [ON, -24],
        [OFF, -24, OUT],
        [0.17, -16],
        [0.42, 0],
      ]
);
// The body sinks onto the standing leg to load the touch and rises through it.
const hipDrop = perTouch(0, ({ power }) => [
  [-0.1, 1.8 * power],
  [0.08, -0.7 * power, OUT],
  [0.42, 0],
]);
const hipShift = perTouch(0, ({ power }) => [
  [0.02, -2.2 * power, OUT],
  [0.42, 0],
]);
// Leans away from the rising leg, then back over the ball.
const fbLean = perTouch(5, ({ power }) => [
  [-0.12, 7],
  [0.09, 5 - 7 * power, OUT],
  [0.42, 5],
]);
// Arms counter the leg: the near one swings back, the far one forward.
const nearUpper = perTouch(-8, ({ power }) => [
  [-0.06, -8, OUT],
  [0.11, -8 - 24 * power],
  [0.42, -8],
]);
const nearFore = perTouch(24, ({ power }) => [
  [-0.06, 24, OUT],
  [0.13, 24 + 12 * power],
  [0.42, 24],
]);
const farUpper = perTouch(10, ({ power }) => [
  [-0.04, 10, OUT],
  [0.14, 10 + 15 * power],
  [0.42, 10],
]);
const farFore = perTouch(20, ({ power }) => [
  [-0.04, 20, OUT],
  [0.16, 20 + 9 * power],
  [0.42, 20],
]);
const footballPose = (s) => {
  const x = HIP[0] + hipShift(s);
  const y = HIP[1] + hipDrop(s);
  // Eyes on the ball, slightly late.
  const seen = ball(s - 0.05);
  const below = Math.atan2(seen.y - (y - 76), seen.x - (x + 12)) / DEG;
  return posed({
    x,
    y,
    torso: fbLean(s),
    head: 0.3 * below - 8,
    armF: [nearUpper(s), nearFore(s)],
    armB: [farUpper(s), farFore(s)],
    footF: [HIP[0] + footX(s), footY(s), footPitch(s)],
    footB: PLANT,
  });
};
// How far the ball is off the ground, 0 to 1, for its shadow.
const aloft = (s) => Math.min(1, (190 - 11 - ball(s).y) / 110);
// The loop opens a moment before the first touch, so a change of mood has
// time to settle into the stance before the ball arrives.
const kickOff = FOOTBALL - 0.45;
const footballLoop = {
  name: 'football-loop',
  seconds: FOOTBALL,
  tracks: [
    ...rig('me', footballPose),
    blink([0.3 + 0.45], FOOTBALL),
    { node: 'fb-ball', prop: X, absolute: true, fn: (s) => ball(s).x },
    { node: 'fb-ball', prop: Y, absolute: true, fn: (s) => ball(s).y },
    { node: 'fb-ball', prop: ROTATION, fn: (s) => ball(s).spin },
    { node: 'fb-ball', prop: SCALE_X, fn: (s) => 1 + 0.1 * ball(s).squash },
    { node: 'fb-ball', prop: SCALE_Y, fn: (s) => 1 - 0.14 * ball(s).squash },
    { node: 'fb-shadow', prop: X, absolute: true, fn: (s) => ball(s).x },
    { node: 'fb-shadow', prop: SCALE_X, fn: (s) => 1 - 0.45 * aloft(s) },
    { node: 'fb-shadow', prop: OPACITY, fn: (s) => 0.3 - 0.18 * aloft(s) },
  ].map((track) => ({ ...track, fn: (s) => track.fn(s + kickOff) })),
};

const football = {
  name: 'Football',
  look: ['awake', 'dark', 'kit', 'shorts', 'socks', 'shoes'],
  back: [
    g({ name: 'fb-shadow', x: ON_BOOT[0], y: 188.6, opacity: 0.25 }, [
      ellipse(0, 0, 13, 1.7, { fill: B, stroke: null }),
    ]),
  ],
  front: [
    g({ name: 'fb-ball', x: ON_BOOT[0], y: ON_BOOT[1] }, [
      g({ sx: 0.74, sy: 0.74 }, [
        ellipse(0, 0, 15, 15, { fill: W, sw: 3.4 }),
        p('m0-7 7 5-2 8h-9l-3-8Z', { fill: B }),
        p('m0-15 0 8m14 4-7 1m-2 8 5 6m-14-6-5 6m-6-15 8 1', { sw: 3 }),
      ]),
    ]),
  ],
  over: [],
};

/* Gaming: line up the target, fire, hit, and react; twice per loop, with a
   fist in the air for the second one. */

const GAME = 4;
const SHOTS = [
  { fire: 1.2, hit: 1.36, respawn: 1.8, reach: 15 },
  { fire: 2.8, hit: 2.96, respawn: 3.35, reach: 17 },
];
// The ship chases the target's height and is level with it at each shot.
const shipY = keys([
  [0, 2],
  [0.2, 2],
  [0.75, -9],
  [1.15, -6],
  [1.6, -6],
  [2.1, -7],
  [2.45, -13],
  [2.78, 2],
  [GAME, 2],
]);
/** `rest`, with a `stroke` of [offsetSeconds, value, ease] keys at each shot. */
function perShot(rest, stroke) {
  const stops = [[0, rest]];
  for (const shot of SHOTS) {
    for (const [offset, value, ease] of stroke(shot)) stops.push([shot.fire + offset, value, ease]);
  }
  stops.push([GAME, rest]);
  return keys(stops);
}
// Slouched back in the chair; creeps toward the screen while aiming and
// rocks back once the shot lands.
const gameLean = perShot(-11, ({ fire, hit }) => [
  [-0.7, -11],
  [0, -6.5],
  [hit - fire, -6, OUT],
  [hit - fire + 0.3, -13.5],
  [hit - fire + 0.7, -11],
]);
const gameHead = perShot(13, ({ fire, hit }) => [
  [hit - fire, 13, OUT],
  [hit - fire + 0.16, 6],
  [hit - fire + 0.4, 15],
  [hit - fire + 0.62, 13],
]);
// Both thumbs come down on each shot.
const padJab = perShot(0, () => [
  [-0.02, 0, OUT],
  [0.03, 1.6],
  [0.16, 0],
]);
// After the second hit the far hand lets go for a double fist pump.
const WON = SHOTS[1].hit;
const pumping = keys([
  [0, 0],
  [WON + 0.04, 0],
  [WON + 0.22, 1],
  [WON + 0.62, 1],
  [WON + 0.92, 0],
  [GAME, 0],
]);
const pumpY = keys([
  [0, 74],
  [WON + 0.04, 74, OUT],
  [WON + 0.22, 58],
  [WON + 0.36, 68],
  [WON + 0.5, 57, OUT],
  [WON + 0.62, 62],
  [GAME, 62],
]);
const PAD = [66, 121];
const gamePose = (s) => {
  const steer = 0.13 * shipY(s); // the pad tips as the ship is steered
  const pump = pumping(s);
  return posed({
    x: SEAT[0],
    y: SEAT[1],
    torso: gameLean(s),
    head: gameHead(s),
    handF: [PAD[0], PAD[1] + steer + padJab(s)],
    handB: [mix(PAD[0] - 3.5, 72, pump), mix(PAD[1] - 2 - steer + padJab(s), pumpY(s), pump)],
    footF: [93, 183, 8],
    footB: [80, 183, 0],
  });
};
const gameLoop = {
  name: 'game-loop',
  seconds: GAME,
  tracks: [
    ...rig('me', gamePose),
    blink([0.6, 2.3], GAME),
    { node: 'game-ship', prop: Y, fn: shipY },
    {
      node: 'game-ship',
      prop: X,
      fn: perShot(0, () => [
        [0, 0, OUT],
        [0.04, -2],
        [0.3, 0],
      ]),
    },
    {
      node: 'game-bullet',
      prop: OPACITY,
      fn: perShot(0, ({ fire, hit }) => [
        [-0.001, 0, 'hold'],
        [0, 1, 'hold'],
        [hit - fire, 0, 'hold'],
      ]),
    },
    {
      node: 'game-bullet',
      prop: X,
      fn: perShot(0, ({ fire, hit, reach }) => [
        [0, 0, LINEAR],
        [hit - fire, reach, 'hold'],
        [hit - fire + 0.2, 0, 'hold'],
      ]),
    },
    { node: 'game-bullet', prop: Y, fn: (s) => shipY(s < 2 ? SHOTS[0].fire : SHOTS[1].fire) },
    {
      node: 'game-target',
      prop: Y,
      fn: keys([
        [0, 0],
        [0.55, -14],
        [1.0, -10],
        [1.79, -10, 'hold'],
        [1.8, -4],
        [2.25, -15],
        [2.6, 0],
        [2.8, -2],
        [3.34, -2, 'hold'],
        [3.35, 0],
        [GAME, 0],
      ]),
    },
    {
      node: 'game-target',
      prop: X,
      fn: keys([
        [0, 0],
        [1.2, -4],
        [1.79, -4, 'hold'],
        [1.8, 0],
        [2.8, -2],
        [3.34, -2, 'hold'],
        [3.35, 0],
        [GAME, 0],
      ]),
    },
    // Bursts when hit, pops back in a moment later.
    ...scale(
      'game-target',
      perShot(1, ({ fire, hit, respawn }) => [
        [hit - fire, 1, OUT],
        [hit - fire + 0.15, 1.8, 'hold'],
        [respawn - fire, 0.3, BACK],
        [respawn - fire + 0.2, 1],
      ])
    ),
    {
      node: 'game-target',
      prop: OPACITY,
      fn: perShot(1, ({ fire, hit, respawn }) => [
        [hit - fire, 1, OUT],
        [hit - fire + 0.15, 0],
        [respawn - fire, 0],
        [respawn - fire + 0.1, 1],
      ]),
    },
  ],
};

const gameDesk = desk(88, 176, -22, 22);
const gaming = {
  name: 'Gaming',
  look: ['awake', 'dark', 'headphones', 'pad', 'shoes'],
  back: [
    // Gaming chair: a tall, raked back with a headrest.
    ...CHAIR_BASE,
    p('M18 150L4 74Q2 64 9 63L12 63Q18 63 20 71L32 146Z', { fill: B }),
    p('M13 142L6 80', { stroke: W, sw: 1.6 }),
    roundRect(18, 143, 43, 7.5, 3.7, { fill: W }),
    ...gameDesk.back,
    // Monitor on a stand, turned to the player.
    line(P(140, 86, 0), P(140, DESK, 0), { sw: 5 }),
    ellipse(P(140, DESK)[0], P(140, DESK)[1], 12, 2.4, { fill: W }),
    panel(138, 84, 124, -34, 34, 0, 64, 40, [
      p('M5 34h54', { stroke: W, sw: 2 }),
      g({ name: 'game-target', origin: [52, 25] }, [
        p('m52 19 5 6-5 6-5-6Z', { stroke: W, sw: 2 }),
      ]),
      g({ name: 'game-bullet', opacity: 0 }, [p('M23 21h5', { stroke: W, sw: 2 })]),
      g({ name: 'game-ship' }, [p('M22 21l-9-5v10Z', { fill: W, stroke: W, sw: 2 })]),
    ]),
  ],
  front: gameDesk.front,
  over: [],
};

/* ───────────────────────────── putting it together ─────────────────────── */

// One character for every mood. Each scene contributes props behind and in
// front of it, hidden until that mood is on; the loops below all drive the
// same joints, so the state machine can blend one mood's pose into the next.
const SCENES = [sleeping, working, football, gaming];
const props = (pick) =>
  SCENES.map((scene, index) =>
    g({ name: `props-${scene.name}`, opacity: index === 0 ? 1 : 0 }, scene[pick])
  );
const ART = [
  mirror([...props('back'), person('me', sleepPose(0)), ...props('front')]),
  ...props('over'),
];

const LOOPS = [sleepLoop, workLoop, footballLoop, gameLoop].map((loop, index) => ({
  ...loop,
  tracks: [
    ...loop.tracks,
    ...SCENES.map((scene, i) => ({
      node: `props-${scene.name}`,
      prop: OPACITY,
      fn: () => (i === index ? 1 : 0),
    })),
    ...LOOKS.map((name) => ({
      node: `look-${name}`,
      prop: OPACITY,
      fn: () => (SCENES[index].look.includes(name) ? 1 : 0),
    })),
  ],
}));

/** Rest position of every animated node: x/y tracks are offsets from it. */
const REST = new Map();
(function collect(nodes) {
  for (const node of nodes) {
    if (node.kind !== 'g') continue;
    if (node.name) REST.set(node.name, node.origin ?? [node.x ?? 0, node.y ?? 0]);
    collect(node.children);
  }
})(ART);

/** A track's value in the units the file stores: absolute position, radians. */
function stored({ node, prop, fn, absolute = false }) {
  if (!REST.has(node)) throw new Error(`Unknown node ${node}`);
  if (prop === X && !absolute) return (s) => REST.get(node)[0] + fn(s);
  if (prop === Y && !absolute) return (s) => REST.get(node)[1] + fn(s);
  if (prop === ROTATION) return (s) => fn(s) * DEG;
  return fn;
}

/* ─────────────────────────────── preview ──────────────────────────────── */

// `--preview <dir>` writes one SVG film strip per scene, for checking poses
// without opening the Rive file.
function pathData(subpaths) {
  return subpaths
    .map(({ closed, verts }) => {
      const point = (v) => `${+v.x.toFixed(2)} ${+v.y.toFixed(2)}`;
      const segment = (a, b) => {
        if (!a.out && !b.in) return `L${point(b)}`;
        const [ox, oy] = a.out ?? [0, 0];
        const [ix, iy] = b.in ?? [0, 0];
        return `C${a.x + ox} ${a.y + oy} ${b.x + ix} ${b.y + iy} ${point(b)}`;
      };
      let d = `M${point(verts[0])}`;
      for (let i = 1; i < verts.length; i++) d += segment(verts[i - 1], verts[i]);
      if (closed) d += `${segment(verts[verts.length - 1], verts[0])}Z`;
      return d;
    })
    .join('');
}

/** Every animated value at `seconds` into `loop`, keyed by node name. */
function poseOf(loop, seconds) {
  const pose = new Map();
  for (const track of loop.tracks) {
    pose.set(track.node, { ...pose.get(track.node), [track.prop]: stored(track)(seconds) });
  }
  return pose;
}

/** Halfway (or `amount` of the way) between two poses, as a mood change is. */
function between(from, to, amount) {
  const pose = new Map();
  for (const [node, values] of to) {
    const blended = {};
    for (const prop of Object.keys(values)) {
      const start = from.get(node)?.[prop] ?? values[prop];
      blended[prop] = start + (values[prop] - start) * amount;
    }
    pose.set(node, blended);
  }
  return pose;
}

function frameSvg(pose) {
  const css = (color) => (color === null ? 'none' : color === W ? '#fff' : '#000');
  const draw = (node) => {
    if (node.kind === 'shape') {
      const { fill = null, stroke = B, sw = 2.6 } = node;
      return `<path d="${pathData(node.subpaths)}" fill="${css(fill)}" stroke="${css(stroke)}" stroke-width="${sw}"/>`;
    }
    const now = (node.name && pose.get(node.name)) || {};
    const [ox, oy] = node.origin ?? [node.x ?? 0, node.y ?? 0];
    const rotation = now[ROTATION] ?? (node.rot ?? 0) * DEG;
    const transform = [
      `translate(${now[X] ?? ox} ${now[Y] ?? oy})`,
      `rotate(${rotation / DEG})`,
      `scale(${now[SCALE_X] ?? node.sx ?? 1} ${now[SCALE_Y] ?? node.sy ?? 1})`,
      node.origin ? `translate(${-ox} ${-oy})` : '',
    ].join(' ');
    const opacity = now[OPACITY] ?? node.opacity ?? 1;
    return `<g transform="${transform}" opacity="${opacity}">${node.children.map(draw).join('')}</g>`;
  };
  return `<g stroke-linecap="round" stroke-linejoin="round">${ART.map(draw).join('')}</g>`;
}

function writePreviews(dir) {
  const columns = 4;
  const strip = (name, frames) => {
    const cells = frames.map(([label, pose], n) => {
      const x = (n % columns) * STAGE.w;
      const y = Math.floor(n / columns) * STAGE.h;
      return `<g transform="translate(${x} ${y})"><rect width="${STAGE.w}" height="${STAGE.h}" fill="#a6c95a" stroke="#00000022"/>${frameSvg(pose)}<text x="6" y="14" font-family="monospace" font-size="10">${label}</text></g>`;
    });
    const width = columns * STAGE.w;
    const height = Math.ceil(frames.length / columns) * STAGE.h;
    writeFileSync(
      resolve(dir, `${name}.svg`),
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width * 2}" height="${height * 2}">${cells.join('')}</svg>`
    );
  };
  mkdirSync(dir, { recursive: true });
  LOOPS.forEach((loop, index) => {
    const frames = Array.from({ length: 20 }, (_, n) => {
      const seconds = (n / 20) * loop.seconds;
      return [`${seconds.toFixed(2)}s`, poseOf(loop, seconds)];
    });
    strip(SCENES[index].name.toLowerCase(), frames);
  });
  // One mood changing into the next: the old loop keeps playing as it leaves.
  strip(
    'changes',
    LOOPS.flatMap((loop, index) => {
      const next = LOOPS[(index + 1) % LOOPS.length];
      return [0.2, 0.4, 0.6, 0.8].map((amount) => {
        const seconds = (amount * BLEND_MS) / 1000;
        const pose = between(poseOf(loop, 1 + seconds), poseOf(next, seconds), amount);
        return [`${SCENES[index].name} > ${Math.round(amount * 100)}%`, pose];
      });
    })
  );
}
const previewFlag = process.argv.indexOf('--preview');
if (previewFlag !== -1) writePreviews(process.argv[previewFlag + 1]);

/* ───────────────────────────── binary writer ──────────────────────────── */

const bytes = [];
const u8 = (v) => bytes.push(v & 0xff);
function varuint(v) {
  let n = Math.trunc(v);
  do {
    let b = n & 0x7f;
    n = Math.floor(n / 128);
    if (n > 0) b |= 0x80;
    bytes.push(b);
  } while (n > 0);
}
const f32 = (v) => bytes.push(...new Uint8Array(new Float32Array([v]).buffer));
const u32 = (v) => bytes.push(...new Uint8Array(new Uint32Array([v]).buffer));
function str(s) {
  const data = new TextEncoder().encode(s);
  varuint(data.length);
  bytes.push(...data);
}
const WRITERS = {
  uint: varuint,
  id: varuint,
  bool: (v) => u8(v ? 1 : 0),
  float: f32,
  color: u32,
  string: str,
};

/** object(typeKey, [[propertyKey, kind, value], ...]) */
function object(typeKey, props = []) {
  varuint(typeKey);
  for (const [key, kind, value] of props) {
    varuint(key);
    WRITERS[kind](value);
  }
  varuint(0);
}

// Header: fingerprint, major, minor, file id, then an empty table of contents
// (it only needs to describe properties the runtime might not know).
bytes.push(...new TextEncoder().encode('RIVE'));
varuint(7);
varuint(0);
varuint(0);
varuint(0);

/* ───────────────────────────── scene emission ─────────────────────────── */

const T = {
  backboard: 23,
  artboard: 1,
  node: 2,
  shape: 3,
  pointsPath: 16,
  straight: 5,
  cubic: 6,
  fill: 20,
  stroke: 24,
  solid: 18,
  animation: 31,
  keyedObject: 25,
  keyedProperty: 26,
  keyFrame: 30,
  stateMachine: 53,
  smNumber: 56,
  smLayer: 57,
  animationState: 61,
  anyState: 62,
  entryState: 63,
  exitState: 64,
  transition: 65,
  numberCondition: 70,
};

let nextId = 0; // index within the artboard; the artboard itself is 0
const named = new Map();

object(T.backboard);
object(T.artboard, [
  [4, 'string', 'Hero Moods'],
  [7, 'float', STAGE.w],
  [8, 'float', STAGE.h],
]);
nextId++;

function emitNode(parent, { name, x = 0, y = 0, rot = 0, sx = 1, sy = 1, opacity = 1 }) {
  const props = [[5, 'id', parent]];
  if (name) props.unshift([4, 'string', name]);
  if (x) props.push([X, 'float', x]);
  if (y) props.push([Y, 'float', y]);
  if (rot) props.push([ROTATION, 'float', rot]);
  if (sx !== 1) props.push([SCALE_X, 'float', sx]);
  if (sy !== 1) props.push([SCALE_Y, 'float', sy]);
  if (opacity !== 1) props.push([OPACITY, 'float', opacity]);
  object(T.node, props);
  if (name) {
    named.set(name, [...(named.get(name) ?? []), nextId]);
  }
  return nextId++;
}

function emitPaint(shape, type, color, extra = []) {
  object(type, [[5, 'id', shape], ...extra]);
  const paint = nextId++;
  object(T.solid, [
    [5, 'id', paint],
    [37, 'color', color],
  ]);
  nextId++;
}

function emitShape(parent, { subpaths, fill = null, stroke = B, sw = 2.6 }) {
  object(T.shape, [[5, 'id', parent]]);
  const shape = nextId++;
  for (const { closed, verts } of subpaths) {
    object(T.pointsPath, [
      [5, 'id', shape],
      [32, 'bool', closed],
    ]);
    const path = nextId++;
    for (const v of verts) {
      if (!v.in && !v.out) {
        object(T.straight, [
          [5, 'id', path],
          [24, 'float', v.x],
          [25, 'float', v.y],
        ]);
      } else {
        const [ix, iy] = v.in ?? [0, 0];
        const [ox, oy] = v.out ?? [0, 0];
        object(T.cubic, [
          [5, 'id', path],
          [24, 'float', v.x],
          [25, 'float', v.y],
          [84, 'float', Math.atan2(iy, ix)],
          [85, 'float', Math.hypot(ix, iy)],
          [86, 'float', Math.atan2(oy, ox)],
          [87, 'float', Math.hypot(ox, oy)],
        ]);
      }
      nextId++;
    }
  }
  // Paints draw in file order: fill, then the stroke over it, as in SVG.
  if (fill !== null) emitPaint(shape, T.fill, fill);
  if (stroke !== null) {
    emitPaint(shape, T.stroke, stroke, [
      [47, 'float', sw],
      [48, 'uint', 1],
      [49, 'uint', 1],
    ]);
  }
}

// The runtime draws the first drawable in the file on top, the opposite of
// SVG document order, so siblings are written last-to-first.
function emitChildren(parent, children) {
  for (const child of [...children].reverse()) {
    if (child.kind === 'shape') {
      emitShape(parent, child);
    } else if (child.origin) {
      const [ox, oy] = child.origin;
      const pivot = emitNode(parent, { ...child, x: ox, y: oy });
      emitChildren(emitNode(pivot, { x: -ox, y: -oy }), child.children);
    } else {
      emitChildren(emitNode(parent, { ...child, rot: (child.rot ?? 0) * DEG }), child.children);
    }
  }
}

emitChildren(0, ART);

/* ─────────────────────────────── animations ───────────────────────────── */

function emitAnimation(name, frames, loop, tracks) {
  object(T.animation, [
    [55, 'string', name],
    [56, 'uint', FPS],
    [57, 'uint', frames],
    [59, 'uint', loop ? 1 : 0],
  ]);
  const byNode = new Map();
  for (const t of tracks) {
    byNode.set(t.node, [...(byNode.get(t.node) ?? []), t]);
  }
  for (const [node, nodeTracks] of byNode) {
    // A limb is drawn twice, so one name can stand for more than one node.
    for (const id of named.get(node)) {
      object(T.keyedObject, [[51, 'id', id]]);
      for (const { prop, keys } of nodeTracks) {
        object(T.keyedProperty, [[53, 'uint', prop]]);
        for (const [frame, value] of keys) {
          object(T.keyFrame, [
            [67, 'uint', frame],
            [68, 'uint', 1],
            [70, 'float', value],
          ]);
        }
      }
    }
  }
}

// How far a baked track may stray from the motion it was sampled from. Small
// enough not to show, and it is what keeps the file small.
const TOLERANCE = {
  [X]: 0.12,
  [Y]: 0.12,
  [ROTATION]: 0.004,
  [SCALE_X]: 0.004,
  [SCALE_Y]: 0.004,
  [OPACITY]: 0.01,
};

/**
 * Samples `fn` once per frame, then keeps only the keys a straight line
 * between its neighbours cannot stand in for.
 */
function bake(fn, frames, seconds, tolerance) {
  // The closing key samples just short of the end so stepped tracks do not wrap.
  const samples = Array.from({ length: frames + 1 }, (_, f) =>
    fn(f === frames ? seconds - 1e-9 : (f / frames) * seconds)
  );
  const keep = new Set([0, frames]);
  const spans = [[0, frames]];
  while (spans.length) {
    const [a, b] = spans.pop();
    let worst = 0;
    let at = -1;
    for (let f = a + 1; f < b; f++) {
      const onLine = samples[a] + ((samples[b] - samples[a]) * (f - a)) / (b - a);
      const off = Math.abs(samples[f] - onLine);
      if (off > worst) {
        worst = off;
        at = f;
      }
    }
    if (worst > tolerance) {
      keep.add(at);
      spans.push([a, at], [at, b]);
    }
  }
  return [...keep].sort((a, b) => a - b).map((f) => [f, samples[f]]);
}

// Animations 0-3, one loop per mood. Each also says which props and clothes
// are showing, so blending two loops fades those along with the pose.
for (const loop of LOOPS) {
  const frames = Math.round(loop.seconds * FPS);
  emitAnimation(
    loop.name,
    frames,
    true,
    loop.tracks.map((t) => ({
      ...t,
      keys: bake(stored(t), frames, loop.seconds, TOLERANCE[t.prop]),
    }))
  );
}

/* ───────────────────────────── state machine ──────────────────────────── */

object(T.stateMachine, [[55, 'string', 'Moods']]);
object(T.smNumber, [
  [138, 'string', 'mood'],
  [140, 'float', 0],
]);

// One layer: Any -> the loop whose index equals the `mood` input. The change
// takes BLEND_MS, during which the runtime mixes the two loops joint by joint.
object(T.smLayer, [[138, 'string', 'mood']]);
LOOPS.forEach((_, index) => object(T.animationState, [[149, 'id', index]])); // states 0-3
object(T.entryState); // state 4
object(T.transition, [[151, 'id', 0]]);
object(T.anyState); // state 5
LOOPS.forEach((_, index) => {
  object(T.transition, [
    [151, 'id', index],
    [158, 'uint', BLEND_MS],
  ]);
  object(T.numberCondition, [
    [155, 'id', 0],
    [156, 'uint', 0],
    [157, 'float', index],
  ]);
});
object(T.exitState);

mkdirSync(dirname(OUT_FILE), { recursive: true });
writeFileSync(OUT_FILE, Uint8Array.from(bytes));
console.log(`${OUT_FILE}: ${bytes.length} bytes, ${nextId} objects, ${LOOPS.length} animations`);
