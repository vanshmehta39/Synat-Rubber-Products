/*
 * Builds the product meshes in code from a few cross-section points, so there
 * are no model files to download. Y is the axis of every round part.
 */
export type Point = [radius: number, height: number, round?: number];

export interface Mesh {
  /** x, y, z, normal x, y, z, occlusion */
  vertices: number[];
  indices: number[];
}

const TAU = Math.PI * 2;

/** Rounds the corners of a closed outline. */
export function rounded(points: Point[], radius = 0.02, steps = 4): [number, number][] {
  const out: [number, number][] = [];
  const n = points.length;
  points.forEach((p, i) => {
    const a = points[(i + n - 1) % n];
    const b = points[(i + 1) % n];
    const ax = a[0] - p[0], ay = a[1] - p[1], bx = b[0] - p[0], by = b[1] - p[1];
    const la = Math.hypot(ax, ay), lb = Math.hypot(bx, by);
    const ux = ax / la, uy = ay / la, vx = bx / lb, vy = by / lb;
    const half = Math.acos(Math.max(-1, Math.min(1, ux * vx + uy * vy))) / 2;
    const want = p[2] ?? radius;
    if (want <= 0 || half > 1.56) {
      out.push([p[0], p[1]]);
      return;
    }
    const d = Math.min(want / Math.tan(half), la * 0.48, lb * 0.48);
    const r = d * Math.tan(half);
    const mx = ux + vx, my = uy + vy, ml = Math.hypot(mx, my);
    const cx = p[0] + (mx / ml) * (r / Math.sin(half)), cy = p[1] + (my / ml) * (r / Math.sin(half));
    const a0 = Math.atan2(p[1] + uy * d - cy, p[0] + ux * d - cx);
    let da = Math.atan2(p[1] + vy * d - cy, p[0] + vx * d - cx) - a0;
    if (da > Math.PI) da -= TAU;
    if (da < -Math.PI) da += TAU;
    for (let k = 0; k <= steps; k++) out.push([cx + r * Math.cos(a0 + (da * k) / steps), cy + r * Math.sin(a0 + (da * k) / steps)]);
  });
  return out;
}

export function circle(centre: number, radius: number, height = 0, steps = 32): [number, number][] {
  return Array.from({ length: steps }, (_, i) => [centre + radius * Math.cos((i / steps) * TAU), height + radius * Math.sin((i / steps) * TAU)]);
}

const area = (o: [number, number][]) => o.reduce((s, p, i) => { const q = o[(i + 1) % o.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;

/** Ear clipping, for the flat faces of a cut or extruded outline. */
export function triangulate(outline: [number, number][]): number[] {
  const ids = outline.map((_, i) => i);
  const sign = Math.sign(area(outline));
  const cross = (a: number, b: number, c: number) => {
    const [p, q, r] = [outline[a], outline[b], outline[c]];
    return ((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])) * sign;
  };
  const out: number[] = [];
  let guard = ids.length * ids.length;
  while (ids.length > 3 && guard-- > 0) {
    for (let i = 0; i < ids.length; i++) {
      const a = ids[(i + ids.length - 1) % ids.length], b = ids[i], c = ids[(i + 1) % ids.length];
      if (cross(a, b, c) <= 1e-12) {
        if (cross(a, b, c) > -1e-12) { ids.splice(i, 1); break; }
        continue;
      }
      if (ids.some((p) => p !== a && p !== b && p !== c && cross(a, b, p) >= 0 && cross(b, c, p) >= 0 && cross(c, a, p) >= 0)) continue;
      out.push(a, b, c);
      ids.splice(i, 1);
      break;
    }
  }
  if (ids.length === 3) out.push(ids[0], ids[1], ids[2]);
  return out;
}

/** Spins an outline around the axis. `from`/`to` leave a gap to look inside. */
export function lathe(outline: [number, number][], from = 0, to = TAU, segments = 112): Mesh {
  const full = to - from >= TAU - 1e-6;
  const ccw = area(outline) > 0 ? 1 : -1;
  const k = outline.length;
  const maxR = Math.max(...outline.map((p) => p[0]));
  const n = Math.max(8, Math.round((segments * (to - from)) / TAU));
  const normals = outline.map((p, i) => {
    const a = outline[(i + k - 1) % k], b = outline[(i + 1) % k];
    const la = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1, lb = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1;
    // Weight towards the short side, so flats stay flat next to a rounded corner.
    let x = (p[1] - a[1]) / la / la + (b[1] - p[1]) / lb / lb, y = -((p[0] - a[0]) / la / la + (b[0] - p[0]) / lb / lb);
    if (la > lb * 3) { x = (p[1] - a[1]) / la; y = -(p[0] - a[0]) / la; }
    else if (lb > la * 3) { x = (b[1] - p[1]) / lb; y = -(b[0] - p[0]) / lb; }
    const l = Math.hypot(x, y) || 1;
    return [(x / l) * ccw, (y / l) * ccw];
  });
  const vertices: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= n; i++) {
    const t = from + ((to - from) * i) / n;
    const c = Math.cos(t), s = Math.sin(t);
    outline.forEach(([r, y], j) => {
      const [nr, ny] = normals[j];
      // Surfaces facing the bore sit in shade.
      const shade = 1 - 0.5 * Math.max(0, -nr) * Math.min(1, (maxR - r) / maxR + 0.75);
      vertices.push(r * c, y, r * s, nr * c, ny, nr * s, shade);
    });
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
    const a = i * k + j, b = i * k + ((j + 1) % k), c = a + k, d = b + k;
    indices.push(a, b, c, b, d, c);
  }
  if (!full) {
    const tris = triangulate(outline);
    [from, to].forEach((t, side) => {
      const base = vertices.length / 7, c = Math.cos(t), s = Math.sin(t), dir = side ? 1 : -1;
      outline.forEach(([r, y]) => vertices.push(r * c, y, r * s, -s * dir, 0, c * dir, 2));
      tris.forEach((v) => indices.push(base + v));
    });
  }
  return { vertices, indices };
}

/** Pushes a flat x/y outline along z. */
export function extrude(outline: [number, number][], depth: number): Mesh {
  const ccw = area(outline) > 0 ? 1 : -1;
  const vertices: number[] = [], indices: number[] = [];
  const k = outline.length, h = depth / 2;
  const edge = outline.map((p, i) => { const q = outline[(i + 1) % k]; const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [((q[1] - p[1]) / l) * ccw, (-(q[0] - p[0]) / l) * ccw]; });
  const soft = (a: number[], b: number[]) => { if (a[0] * b[0] + a[1] * b[1] < 0.85) return a; const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y); return [x / l, y / l]; };
  outline.forEach((p, i) => {
    const q = outline[(i + 1) % k], e = edge[i];
    const n0 = soft(e, edge[(i + k - 1) % k]), n1 = soft(e, edge[(i + 1) % k]);
    const b = vertices.length / 7;
    vertices.push(p[0], p[1], -h, n0[0], n0[1], 0, 1, q[0], q[1], -h, n1[0], n1[1], 0, 1, p[0], p[1], h, n0[0], n0[1], 0, 1, q[0], q[1], h, n1[0], n1[1], 0, 1);
    indices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
  });
  const tris = triangulate(outline);
  [-1, 1].forEach((d) => {
    const b = vertices.length / 7;
    outline.forEach((p) => vertices.push(p[0], p[1], d * h, 0, 0, d, 1));
    tris.forEach((v) => indices.push(b + v));
  });
  return { vertices, indices };
}

/** A solid cylinder with a round hole straight through its side. */
export function crossDrilled(R: number, height: number, bore: number, boreY: number): Mesh {
  const vertices: number[] = [], indices: number[] = [];
  const H = height / 2, rings = 14;
  const angles = Array.from({ length: 96 }, (_, i) => (i / 96) * TAU);
  [[H, 1], [H, -1], [-H, 1], [-H, -1]].forEach(([y, s]) => angles.push((Math.atan2(y - boreY, (s * Math.PI) / 2) + TAU) % TAU));
  angles.sort((a, b) => a - b);
  angles.push(angles[0] + TAU);
  [1, -1].forEach((side) => {
    const base = vertices.length / 7;
    angles.forEach((a) => {
      const hx = Math.asin((bore * Math.cos(a)) / R), hy = bore * Math.sin(a);
      const dx = Math.cos(a), dy = Math.sin(a);
      const reach = Math.min(Math.abs(dx) > 1e-9 ? Math.PI / 2 / Math.abs(dx) : Infinity, Math.abs(dy) > 1e-9 ? (dy > 0 ? H - boreY : H + boreY) / Math.abs(dy) : Infinity);
      for (let j = 0; j <= rings; j++) {
        const t = j / rings, th = hx + (dx * reach - hx) * t, y = boreY + hy + (dy * reach - hy) * t;
        vertices.push(side * R * Math.cos(th), y, R * Math.sin(th), side * Math.cos(th), 0, Math.sin(th), 1);
      }
    });
    for (let i = 0; i < angles.length - 1; i++) for (let j = 0; j < rings; j++) { const a = base + i * (rings + 1) + j; indices.push(a, a + 1, a + rings + 1, a + 1, a + rings + 2, a + rings + 1); }
  });
  const b = vertices.length / 7, across = 10;
  for (let i = 0; i <= 96; i++) {
    const a = (i / 96) * TAU, z = bore * Math.cos(a), x = Math.sqrt(R * R - z * z);
    for (let j = 0; j <= across; j++) { const u = (j / across) * 2 - 1; vertices.push(x * u, boreY + bore * Math.sin(a), z, 0, -Math.sin(a), -Math.cos(a), 0.45 + 0.4 * u * u); }
  }
  for (let i = 0; i < 96; i++) for (let j = 0; j < across; j++) { const a = b + i * (across + 1) + j; indices.push(a, a + 1, a + across + 1, a + 1, a + across + 2, a + across + 1); }
  [H, -H].forEach((y) => {
    const c = vertices.length / 7;
    vertices.push(0, y, 0, 0, Math.sign(y), 0, 1);
    for (let i = 0; i <= 96; i++) { const a = (i / 96) * TAU; vertices.push(R * Math.cos(a), y, R * Math.sin(a), 0, Math.sign(y), 0, 1); }
    for (let i = 1; i <= 96; i++) indices.push(c, c + i, c + i + 1);
  });
  return { vertices, indices };
}
