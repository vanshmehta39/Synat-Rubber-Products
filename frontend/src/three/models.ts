import { circle, crossDrilled, extrude, lathe, rounded, type Mesh, type Point } from './geometry';

/** Linear colour, roughness, metalness, surface: 0 smooth, 1 moulded grain, 2 woven fabric. */
export interface Material {
  color: [number, number, number];
  rough: number;
  metal?: number;
  surface?: 0 | 1 | 2;
}

export interface Part {
  material: Material;
  /** Angle range is passed in so round parts can be opened up. */
  build: (from: number, to: number) => Mesh;
  /** False for parts that stay whole in the cut-open view. */
  cuts?: boolean;
  move?: [number, number, number];
  /** Rotation in degrees around x, y, z. */
  turn?: [number, number, number];
}

export interface Model {
  parts: Part[];
  /** Shows the "Cut open" button. */
  section?: boolean;
  /** Starts cut open, where the inside is the point of the part. */
  startOpen?: boolean;
  /** Starting view, in degrees. */
  view?: { turn?: number; tilt?: number };
}

const RUBBER: Material = { color: [0.013, 0.014, 0.015], rough: 0.42, surface: 1 };
const GLOSS: Material = { color: [0.01, 0.01, 0.012], rough: 0.22 };
const NAVY: Material = { color: [0.007, 0.014, 0.042], rough: 0.36, surface: 1 };
const BLUE: Material = { color: [0.02, 0.09, 0.42], rough: 0.24 };
const GREEN: Material = { color: [0.045, 0.085, 0.07], rough: 0.32 };
const PTFE_WHITE: Material = { color: [0.8, 0.8, 0.77], rough: 0.38 };
const PTFE_CARBON: Material = { color: [0.05, 0.047, 0.056], rough: 0.4 };
const CANVAS: Material = { color: [0.1, 0.075, 0.05], rough: 0.7, surface: 2 };
const CANVAS_DARK: Material = { color: [0.045, 0.037, 0.03], rough: 0.7, surface: 2 };
const TEAL: Material = { color: [0.05, 0.12, 0.13], rough: 0.5, surface: 2 };
const STEEL: Material = { color: [0.62, 0.63, 0.64], rough: 0.26, metal: 1 };
const BRASS: Material = { color: [0.72, 0.47, 0.17], rough: 0.28, metal: 1 };
const MOS2: Material = { color: [0.075, 0.08, 0.09], rough: 0.36, metal: 0.55, surface: 1 };

const ring = (material: Material, points: Point[], round?: number, extra?: Partial<Part>): Part => {
  const outline = rounded(points, round);
  return { material, build: (a, b) => lathe(outline, a, b), ...extra };
};
const cord = (material: Material, centre: number, radius: number, extra?: Partial<Part>): Part => ({
  material,
  build: (a, b) => lathe(circle(centre, radius), a, b, 144),
  ...extra,
});

/** A stack of V-rings between a flat-bottomed and a flat-topped adapter. */
function chevrons(inner: number, outer: number, lips: Material[], ends: Material, size = 1): Part[] {
  const mid = (inner + outer) / 2, rise = 0.12 * size, thick = 0.1 * size, gap = 0.008;
  const total = 0.12 * size + lips.length * (thick + gap) + 0.24 * size;
  let y = -total / 2;
  const parts = [ring(ends, [[inner, y], [outer, y], [outer, y + 0.12 * size], [mid, y + 0.12 * size + rise], [inner, y + 0.12 * size]], 0.014)];
  y += 0.12 * size + gap;
  lips.forEach((material) => {
    parts.push(ring(material, [[inner, y], [mid, y + rise], [outer, y], [outer, y + thick], [mid, y + thick + rise], [inner, y + thick]], 0.012));
    y += thick + gap;
  });
  parts.push(ring(ends, [[inner, y], [mid, y + rise], [outer, y], [outer, y + 0.24 * size], [inner, y + 0.24 * size]], 0.014));
  return parts;
}

const cone = (): Point[] => [[0.17, 0.5], [0.42, 0.5], [0.98, -0.32], [1, -0.5], [0.84, -0.5], [0.3, 0.12], [0.17, 0.12]];
const bush = (): Point[] => [[0.2, -0.6], [0.6, -0.6], [0.6, 0.6], [0.2, 0.6]];

/** Side profile of the EUE protector: a rounded lug joined to a dished pad. */
function protector(): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i <= 24; i++) { const t = (i / 24) * Math.PI; out.push([-1.12 - 0.5 * Math.cos(t), 0.1 + 0.36 * Math.sin(t)]); }
  for (let i = 0; i <= 24; i++) { const u = i / 24; out.push([-0.58 + u * 2.1, 0.12 + 0.13 * Math.cos(u * Math.PI * 2) + 0.03 * u]); }
  out.push([1.68, 0.02], [1.68, -0.1]);
  for (let i = 0; i <= 12; i++) { const u = i / 12; out.push([1.6 - u * 2.18, -0.24 + 0.05 * Math.cos(u * Math.PI)]); }
  out.push([-0.66, -0.36], [-1.62, -0.36]);
  return out;
}

export const MODELS: Record<string, Model> = {
  'or-nbr-90': { parts: [cord(RUBBER, 0.86, 0.14)], section: true },
  'wh-or-api6a': { parts: [cord(RUBBER, 0.965, 0.035)], section: true, view: { tilt: 34 } },
  'bur-ptfe-90d': { parts: [ring(PTFE_CARBON, [[0.77, -0.045], [1, -0.045], [1, 0.045], [0.77, 0.045]], 0.012)], section: true },
  'hus-fkm-85': {
    parts: [
      ring(BLUE, [[0.7, -0.1, 0.06], [0.8, -0.2], [1, -0.16], [1, 0.16], [0.8, 0.2], [0.7, 0.1, 0.06]], 0.03),
      ring(BRASS, [[0.95, 0.1], [1.012, 0.1], [1.012, 0.17], [0.95, 0.17]], 0.01),
    ],
    section: true,
  },
  'dmg-nbr-70': {
    parts: [
      { material: NAVY, build: () => crossDrilled(1, 2.3, 0.72, -0.12) },
      { material: BRASS, build: () => lathe(rounded([[0.58, -0.3], [0.715, -0.3], [0.715, 0.3], [0.58, 0.3]], 0.02)), turn: [0, 0, 90], move: [0, -0.12, 0] },
      { material: STEEL, build: () => lathe(rounded([[0, 0], [0.09, 0], [0.09, 0.55], [0, 0.55]], 0.02), 0, Math.PI * 2, 40), move: [0, 1.12, 0] },
    ],
    view: { turn: 62, tilt: 14 },
  },
  'bpv-fkm-85': { parts: [ring(GREEN, [[0.88, -0.13], [0.97, -0.13], [1, -0.1], [1, 0.1], [0.97, 0.13], [0.88, 0.13]], 0.012)], section: true },
  'bps-afl-90': {
    parts: [
      ring(RUBBER, [[0.16, -0.5], [0.76, -0.5, 0.05], [0.84, 0.36], [0.16, 0.36]], 0.03),
      ring(STEEL, [[0.16, 0.365], [0.83, 0.365], [0.83, 0.44], [0.16, 0.44]], 0.02),
    ],
    section: true,
  },
  'bs-fkm-90': {
    parts: [
      ring(STEEL, [[0.87, -0.08], [1.03, -0.08], [1.03, 0.08], [0.87, 0.08]], 0.014),
      ring(RUBBER, [[0.75, -0.095, 0.03], [0.8, -0.11], [0.872, -0.035, 0], [0.872, 0.035, 0], [0.8, 0.11], [0.75, 0.095, 0.03]], 0.014),
    ],
    section: true,
  },
  'chm-nbr-ss': {
    parts: [
      ring(STEEL, [[0.9, -0.05], [0.93, -0.085], [0.985, -0.085], [1.01, -0.05], [1.01, 0.05], [0.985, 0.085], [0.93, 0.085], [0.9, 0.05]], 0.012),
      cord(RUBBER, 0.9, 0.028),
    ],
    section: true,
  },
  'glv-csp-fkm': { parts: [ring(RUBBER, [[0.46, -0.3], [1, -0.3], [1, 0.3], [0.9, 0.3], [0.46, -0.06]], 0.022)], section: true, view: { tilt: 40 } },
  'ccs-pu-85': {
    parts: [ring(GLOSS, cone(), 0.03), ring(GLOSS, cone(), 0.03, { cuts: false, move: [2.05, 0.12, -0.35], turn: [0, 20, 118] })],
    section: true,
    view: { turn: 20, tilt: 18 },
  },
  'hyc-nbr-80': {
    parts: [
      ring(NAVY, [[0.42, -0.28], [0.9, -0.28, 0.05], [0.94, -0.1], [1, -0.08], [1, 0.28, 0.07], [0.42, 0.28, 0.04]], 0.02),
      ring(GLOSS, [[0, -0.2, 0], [0.68, -0.2, 0.06], [0.72, -0.04], [0.78, -0.02], [0.78, 0.14, 0.05], [0.36, 0.14], [0.3, 0.09], [0, 0.09, 0]], 0.02, { cuts: false, move: [-1.85, -0.08, 0.35] }),
    ],
    section: true,
    view: { turn: 12, tilt: 34 },
  },
  'mos2-ma-fkm': { parts: [ring(MOS2, [[0.6, -0.14], [0.72, -0.24], [0.92, -0.2], [1, -0.04], [1, 0.08], [0.86, 0.22], [0.72, 0.24], [0.6, 0.12]], 0.05)], section: true },
  'odh-fkm-90': { parts: [ring(RUBBER, [[0.62, -0.17], [0.82, -0.2], [1, -0.08], [1, 0.05], [0.88, 0.1], [0.8, 0.2], [0.68, 0.2], [0.62, 0.14]], 0.03)], section: true },
  'bop-api16a': {
    parts: [
      { material: NAVY, build: () => lathe(rounded([[0.76, -0.15], [1, -0.15], [1, 0.15], [0.76, 0.15]], 0.03), 0, Math.PI, 160) },
      { material: NAVY, build: () => extrude(rounded([[-0.19, -0.2], [0.19, -0.2], [0.19, 0.2], [-0.19, 0.2]], 0.03), 0.36), move: [0.88, 0, -0.16] },
      { material: NAVY, build: () => extrude(rounded([[-0.19, -0.2], [0.19, -0.2], [0.19, 0.2], [-0.19, 0.2]], 0.03), 0.36), move: [-0.88, 0, -0.16] },
    ],
    view: { turn: 150, tilt: 38 },
  },
  'ptfe-bsh-01': { parts: [ring(PTFE_WHITE, [[0.6, -0.68], [0.84, -0.68], [0.84, 0.68], [0.6, 0.68]], 0.025)], section: true, view: { tilt: 30 } },
  'svd-nbr-70': {
    parts: [
      ring(NAVY, [[0, -0.1, 0], [0.24, -0.1], [0.3, -0.05], [0.62, -0.08], [0.74, 0.02], [0.84, -0.1], [1, -0.1], [1, 0.1, 0.05], [0.84, 0.1], [0.74, 0.1], [0.62, 0], [0.3, 0.03], [0.24, 0.07], [0.13, 0.07], [0.09, 0.04], [0, 0.04, 0]], 0.03),
      { material: GLOSS, build: () => lathe(rounded([[0, 0, 0], [0.045, 0, 0], [0.045, 0.012, 0], [0, 0.012, 0]], 0), 0, Math.PI * 2, 28), move: [-0.27, 0.016, -0.38] },
    ],
    section: true,
    view: { tilt: 48 },
  },
  'scb-nr-60': {
    parts: [ring(RUBBER, bush(), 0.03), ring(RUBBER, bush(), 0.03, { cuts: false, move: [1.55, 0, -0.25], turn: [90, 0, 28] })],
    section: true,
    view: { turn: 24, tilt: 24 },
  },
  'stm-pu-90': { parts: chevrons(0.78, 1, [CANVAS_DARK, CANVAS, CANVAS_DARK, CANVAS], CANVAS_DARK, 0.92), section: true, view: { tilt: 22 } },
  'eue-hdpe-01': { parts: [{ material: RUBBER, build: () => extrude(protector(), 1.25) }], view: { turn: 28, tilt: 24 } },
  'vp-nbr-90': { parts: chevrons(0.7, 1, [CANVAS, RUBBER, CANVAS, RUBBER], RUBBER, 1.1), section: true, startOpen: true, view: { tilt: 22 } },
  'glv-vp-90': { parts: chevrons(0.62, 0.92, [TEAL, RUBBER, TEAL, RUBBER, TEAL], RUBBER, 1.15), section: true, startOpen: true, view: { tilt: 20 } },
};
