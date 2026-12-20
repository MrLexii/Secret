/* ------------------------------------------------------------------
 * Moteur de pliage d'origami (2D, vu de dessus).
 * Chaque pli = une droite (a -> b) : tout ce qui est du côté "move"
 * pivote autour de la droite, comme un vrai rabat de papier.
 * ------------------------------------------------------------------ */

export type Pt = [number, number];

export interface Piece { pts: Pt[]; face: 0 | 1; tint: number; }

export interface FoldStep {
  kind: 'fold';
  a: Pt; b: Pt;          // la droite du pli
  move: Pt;              // un point du côté qui se replie
  behind?: boolean;      // pli "montagne" : le rabat passe derrière
  which?: 'all' | 'top' | 'bottom'; // quelle couche plier
  tint?: number;         // éclaircit (+) ou assombrit (-) le rabat
  cam?: Pt;              // centre de la caméra à la fin du pli
  zoom?: number;         // zoom de la caméra à la fin du pli
  dur?: number;
}
export interface TurnStep { kind: 'turn'; deg: number; dur?: number; cam?: Pt; zoom?: number; }
export type Step = FoldStep | TurnStep;

export interface ModelDef {
  id: string;
  front: string;         // couleur du recto
  back: string;          // couleur du verso
  start: Pt[];           // forme de la feuille de départ
  steps: Step[];
  size: number;          // demi-taille approximative (pour le cadrage)
  cam?: Pt;
  exit: 'fly' | 'float';
  decor?: { x: number; y: number; r: number; color: string }[]; // détails dessinés une fois fini
}

/* ------------------------- géométrie ------------------------- */

const EPS = 0.5;
const dot = (p: Pt, q: Pt) => p[0] * q[0] + p[1] * q[1];

function area(pts: Pt[]): number {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
    s += x1 * y2 - x2 * y1;
  }
  return Math.abs(s) / 2;
}

/** garde la partie du polygone où dot(p-a, m) >= 0 (positive) ou <= 0 (négative) */
function clip(poly: Pt[], a: Pt, m: Pt, positive: boolean): Pt[] {
  const sg = positive ? 1 : -1;
  const d = (p: Pt) => sg * ((p[0] - a[0]) * m[0] + (p[1] - a[1]) * m[1]);
  const out: Pt[] = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    const dp = d(p), dq = d(q);
    if (dp >= 0) out.push(p);
    if ((dp >= 0) !== (dq >= 0)) {
      const t = dp / (dp - dq);
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
  }
  return out;
}

/* ------------------------- construction ------------------------- */

export interface BuiltFold {
  step: FoldStep;
  a: Pt; m: Pt;
  fixed: Piece[];
  moving: Piece[];
}
export interface BuiltModel {
  def: ModelDef;
  states: Piece[][];                 // états avant chaque étape (+ final)
  folds: (BuiltFold | null)[];       // null pour les "turn"
  cams: Pt[];                        // caméra avant chaque étape (+ final)
  angles: number[];                  // angle de vue avant chaque étape (+ final)
  zooms: number[];
  duration: number;
  starts: number[];                  // début de chaque étape
  introEnd: number; holdEnd: number;
}

const INTRO = 0.9, PAUSE = 0.3, HOLD = 2.0, OUTRO = 0.9, FOLD_DUR = 1.25;

export function build(def: ModelDef): BuiltModel {
  let pieces: Piece[] = [{ pts: def.start, face: 0, tint: 0 }];
  const states: Piece[][] = [pieces];
  const folds: (BuiltFold | null)[] = [];
  const cams: Pt[] = [def.cam ?? [0, 0]];
  const angles: number[] = [0];
  const zooms: number[] = [1];
  const starts: number[] = [];
  let t = INTRO;

  for (const st of def.steps) {
    starts.push(t);
    t += (st.dur ?? FOLD_DUR) + PAUSE;
    cams.push(st.cam ?? cams[cams.length - 1]);
    zooms.push(st.zoom ?? zooms[zooms.length - 1]);

    if (st.kind === 'turn') {
      folds.push(null);
      angles.push(angles[angles.length - 1] + st.deg);
      states.push(pieces);
      continue;
    }
    angles.push(angles[angles.length - 1]);

    const dx = st.b[0] - st.a[0], dy = st.b[1] - st.a[1];
    const len = Math.hypot(dx, dy);
    let n: Pt = [-dy / len, dx / len];
    const sg = Math.sign(dot([st.move[0] - st.a[0], st.move[1] - st.a[1]], n)) || 1;
    const m: Pt = [n[0] * sg, n[1] * sg];

    // couches concernées
    let idx = pieces.map((p, i) => (area(clip(p.pts, st.a, m, true)) > EPS ? i : -1)).filter(i => i >= 0);
    if (st.which === 'top') idx = idx.slice(-1);
    if (st.which === 'bottom') idx = idx.slice(0, 1);

    const fixed: Piece[] = [], moving: Piece[] = [];
    pieces.forEach((p, i) => {
      if (!idx.includes(i)) { fixed.push(p); return; }
      const keep = clip(p.pts, st.a, m, false);
      const mv = clip(p.pts, st.a, m, true);
      if (area(keep) > EPS) fixed.push({ ...p, pts: keep });
      if (area(mv) > EPS) moving.push({ ...p, pts: mv, tint: p.tint + (st.tint ?? 0) });
    });

    // état après pli : le paquet retourné s'inverse
    const flipped: Piece[] = moving.map(p => ({
      face: (1 - p.face) as 0 | 1, tint: p.tint,
      pts: p.pts.map(q => {
        const d = (q[0] - st.a[0]) * m[0] + (q[1] - st.a[1]) * m[1];
        return [q[0] - 2 * d * m[0], q[1] - 2 * d * m[1]] as Pt;
      })
    })).reverse();

    pieces = st.behind ? [...flipped, ...fixed] : [...fixed, ...flipped];
    states.push(pieces);
    folds.push({ step: st, a: st.a, m, fixed, moving });
  }

  const introEnd = INTRO;
  const holdEnd = t + HOLD;
  return { def, states, folds, cams, angles, zooms, duration: holdEnd + OUTRO, starts, introEnd, holdEnd };
}

/* ------------------------- couleurs ------------------------- */

function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16);
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const t = amt >= 0 ? 255 : 0, k = Math.min(1, Math.abs(amt));
  r = Math.round(r + (t - r) * k); g = Math.round(g + (t - g) * k); b = Math.round(b + (t - b) * k);
  return `rgb(${r},${g},${b})`;
}

const easeIO = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));
const easeOut = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

/* ------------------------- dessin ------------------------- */

interface Draw { pts: Pt[]; color: string; }

function pose(b: BuiltModel, lt: number) {
  const { def } = b;
  let drawList: Draw[] = [];
  let cam: Pt = b.cams[0];
  let angle = 0;
  let zoom = 1;
  let alpha = 1, scale = 1, rot = 0, ox = 0, oy = 0, lift = 1;

  const col = (p: Piece, extra = 0) => shade(p.face === 0 ? def.front : def.back, p.tint + extra);
  const still = (pcs: Piece[]) => pcs.map(p => ({ pts: p.pts, color: col(p) }));

  const n = def.steps.length;
  if (lt < b.introEnd) {
    const e = easeOut(lt / b.introEnd);
    alpha = e; scale = 1.1 - 0.1 * e; rot = -7 * (1 - e) * Math.PI / 180; lift = 1 + (1 - e) * 1.5;
    drawList = still(b.states[0]);
    cam = b.cams[0]; angle = 0;
  } else if (lt >= b.holdEnd) {
    const p = easeIO((lt - b.holdEnd) / OUTRO);
    drawList = still(b.states[n]); cam = b.cams[n]; angle = b.angles[n]; zoom = b.zooms[n];
    if (def.exit === 'fly') {
      const dirx = Math.sin(angle), diry = -Math.cos(angle);
      ox = dirx * p * def.size * 3.2; oy = diry * p * def.size * 3.2;
      alpha = 1 - Math.pow(p, 3); scale = 1 - 0.25 * p;
    } else { alpha = 1 - p; oy = -p * def.size * 0.4; scale = 1 - 0.08 * p; }
  } else {
    // quelle étape ?
    let i = -1;
    for (let k = 0; k < n; k++) if (lt >= b.starts[k]) i = k;
    if (i === -1) { drawList = still(b.states[0]); }
    else {
      const st = def.steps[i];
      const dur = st.dur ?? FOLD_DUR;
      const x = (lt - b.starts[i]) / dur;
      const s = easeIO(x);
      const f = b.folds[i];
      cam = [b.cams[i][0] + (b.cams[i + 1][0] - b.cams[i][0]) * s, b.cams[i][1] + (b.cams[i + 1][1] - b.cams[i][1]) * s];
      angle = b.angles[i] + (b.angles[i + 1] - b.angles[i]) * s;
      zoom = b.zooms[i] + (b.zooms[i + 1] - b.zooms[i]) * s;
      if (x >= 1 || !f) {
        drawList = still(b.states[i + 1]);
      } else {
        const sw = Math.sin(Math.PI * s), cs = Math.cos(Math.PI * s);
        let mv = f.moving;
        if (s >= 0.5) mv = [...mv].reverse();
        const moved: Draw[] = mv.map(p => {
          const face = s >= 0.5 ? 1 - p.face : p.face;
          const pts = p.pts.map(q => {
            const d = (q[0] - f.a[0]) * f.m[0] + (q[1] - f.a[1]) * f.m[1];
            const k = d * (1 - cs);
            return [q[0] - k * f.m[0], q[1] - k * f.m[1]] as Pt;
          });
          return { pts, color: shade(face === 0 ? def.front : def.back, p.tint - 0.28 * sw) };
        });
        const fixed = f.fixed.map(p => ({ pts: p.pts, color: col(p) }));
        drawList = f.step.behind ? [...moved, ...fixed] : [...fixed, ...moved];
      }
    }
  }
  return { drawList, cam, angle, zoom, alpha, scale, rot, ox, oy, lift };
}

export interface Ctx2D {
  save(): void; restore(): void; translate(x: number, y: number): void; scale(x: number, y: number): void;
  rotate(a: number): void; beginPath(): void; moveTo(x: number, y: number): void; lineTo(x: number, y: number): void;
  closePath(): void; arc?: any; fill(): void; stroke(): void; clearRect(x: number, y: number, w: number, h: number): void;
  fillStyle: any; strokeStyle: any; lineWidth: number; lineJoin: any; globalAlpha: number;
  shadowColor: string; shadowBlur: number; shadowOffsetX: number; shadowOffsetY: number;
}

export const MODELS_TOTAL = (models: BuiltModel[]) => models.reduce((s, m) => s + m.duration + 0.25, 0);

/** renvoie le modèle affiché au temps global t */
export function currentModel(models: BuiltModel[], t: number): ModelDef {
  const total = MODELS_TOTAL(models);
  let lt = ((t % total) + total) % total;
  for (const m of models) {
    if (lt < m.duration + 0.25) return m.def;
    lt -= m.duration + 0.25;
  }
  return models[0].def;
}

/** dessine la scène au temps global t (en secondes), dans un canvas de w x h pixels CSS */
export function renderScene(ctx: Ctx2D, w: number, h: number, models: BuiltModel[], t: number, dpr = 1) {
  const total = MODELS_TOTAL(models);
  let lt = ((t % total) + total) % total;
  let b = models[0];
  for (const m of models) {
    if (lt < m.duration + 0.25) { b = m; break; }
    lt -= m.duration + 0.25;
  }
  ctx.clearRect(0, 0, w, h);
  if (lt > b.duration) return; // petit blanc entre deux modèles

  const P = pose(b, lt);
  const base = Math.min(w * 0.92, h * 0.62);
  const k = (base / (2 * b.def.size)) * P.scale * P.zoom;
  const holdStart = b.holdEnd - HOLD;
  const bob = lt >= holdStart && lt < b.holdEnd ? Math.sin((lt - holdStart) * 2.2) * 3 : 0;

  ctx.save();
  ctx.globalAlpha = P.alpha;
  ctx.translate(w / 2 + P.ox * k / (P.scale * P.zoom), h * 0.5 + P.oy * k / (P.scale * P.zoom) + bob);
  ctx.rotate(P.rot);
  ctx.scale(k, k);
  ctx.rotate(P.angle * Math.PI / 180);
  ctx.translate(-P.cam[0], -P.cam[1]);
  ctx.lineJoin = 'round';
  for (const d of P.drawList) {
    ctx.beginPath();
    d.pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    ctx.shadowColor = 'rgba(0,0,0,0.38)';
    ctx.shadowBlur = 16 * P.lift * dpr;
    ctx.shadowOffsetY = 6 * P.lift * dpr;
    ctx.fillStyle = d.color;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(15,15,40,0.30)';
    ctx.lineWidth = 1.2 / k;
    ctx.stroke();
  }
  // détails (yeux, museau...) une fois le modèle terminé
  if (b.def.decor && lt >= b.holdEnd - HOLD - 0.1) {
    const fade = Math.min(1, (lt - (b.holdEnd - HOLD - 0.1)) / 0.5);
    ctx.globalAlpha = P.alpha * fade;
    for (const c of b.def.decor) {
      ctx.beginPath();
      (ctx as any).arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fillStyle = c.color;
      ctx.fill();
    }
  }
  ctx.restore();
}

/* ------------------------- les modèles ------------------------- */

const rect = (w: number, h: number): Pt[] => [[-w, -h], [w, -h], [w, h], [-w, h]];
const dia = (r: number): Pt[] => [[0, -r], [r, 0], [0, r], [-r, 0]];

// angle de la bissectrice pour l'avion : 22,5°
const c = Math.sin(Math.PI / 8), s2 = Math.cos(Math.PI / 8);
const tt = 120 / c;

export const DEFS: ModelDef[] = [
  { // ---------------------------------------------------- AVION
    id: 'avion', front: '#f5c04a', back: '#fff3d6', start: rect(120, 170), size: 185, exit: 'fly',
    steps: [
      { kind: 'fold', a: [0, -170], b: [-120, -50], move: [-115, -160], tint: 0.04 },
      { kind: 'fold', a: [0, -170], b: [120, -50], move: [115, -160], tint: -0.05 },
      { kind: 'fold', a: [0, -170], b: [-120, -170 + tt * s2], move: [-110, 0], tint: 0.06 },
      { kind: 'fold', a: [0, -170], b: [120, -170 + tt * s2], move: [110, 0], tint: -0.08 },
      { kind: 'fold', a: [-120, 118], b: [-40, 170], move: [-118, 168], behind: true, dur: 0.9 },
      { kind: 'fold', a: [120, 118], b: [40, 170], move: [118, 168], behind: true, dur: 0.9 },
      { kind: 'turn', deg: 50, dur: 1.0, cam: [0, 20] }
    ]
  },
  { // ---------------------------------------------------- BATEAU / CHAPEAU
    id: 'bateau', front: '#8b7cf6', back: '#e9e4ff', start: rect(130, 170), size: 170, exit: 'float',
    steps: [
      { kind: 'fold', a: [-130, 0], b: [130, 0], move: [0, -100], cam: [0, 85] },
      { kind: 'fold', a: [0, 0], b: [-130, 130], move: [-130, 0], tint: 0.05 },
      { kind: 'fold', a: [0, 0], b: [130, 130], move: [130, 0], tint: -0.07 },
      { kind: 'fold', a: [-130, 130], b: [130, 130], move: [0, 160], which: 'top', tint: 0.04, cam: [0, 100], zoom: 1.35 },
      { kind: 'fold', a: [-130, 130], b: [130, 130], move: [0, 160], which: 'bottom', behind: true }
    ]
  },
  { // ---------------------------------------------------- ENVELOPPE
    id: 'enveloppe', front: '#38bdf8', back: '#d9f3ff', start: dia(170), size: 170, exit: 'float',
    steps: [
      { kind: 'fold', a: [-85, -85], b: [-85, 85], move: [-150, 0], tint: 0.02 },
      { kind: 'fold', a: [85, -85], b: [85, 85], move: [150, 0], tint: -0.08 },
      { kind: 'fold', a: [-85, 85], b: [85, 85], move: [0, 150], tint: -0.16, zoom: 1.2 },
      { kind: 'fold', a: [-85, -85], b: [85, -85], move: [0, -150], tint: 0.1, zoom: 1.5 }
    ]
  },
  { // ---------------------------------------------------- CHIEN
    id: 'chien', front: '#c9794a', back: '#ffe9d2', start: dia(150), size: 160, exit: 'float',
    steps: [
      { kind: 'fold', a: [-150, 0], b: [150, 0], move: [0, -100], cam: [0, 60], zoom: 1.2 },
      { kind: 'fold', a: [-70, 0], b: [-110, 40], move: [-140, 0], which: 'top', dur: 0.9, tint: 0.04 },
      { kind: 'fold', a: [70, 0], b: [110, 40], move: [140, 0], which: 'top', dur: 0.9, tint: -0.1 },
      { kind: 'fold', a: [-50, 100], b: [50, 100], move: [0, 140], which: 'top', dur: 0.9, tint: -0.08 }
    ],
    decor: [
      { x: -34, y: 30, r: 7, color: '#2b2140' },
      { x: 34, y: 30, r: 7, color: '#2b2140' },
      { x: 0, y: 95, r: 9, color: '#2b2140' }
    ]
  }
];