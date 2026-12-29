import type { Mesh } from './geometry';
import type { Model, Part } from './models';

/*
 * A small WebGL2 renderer made for one job: showing a single rubber part.
 * It draws only when something changes, so an idle page costs nothing, and
 * destroy() hands all graphics memory back when the visitor leaves the page.
 */
const VERTEX = `#version 300 es
in vec3 aPos; in vec3 aNormal; in float aShade;
uniform vec3 uRight, uUp, uBack, uCentre; uniform float uDist, uFocal, uAspect;
out vec3 vPos, vNormal; out float vShade;
void main() {
  vec3 p = aPos - uCentre;
  float z = uDist - dot(p, uBack);
  vPos = aPos; vNormal = aNormal; vShade = aShade;
  gl_Position = vec4(dot(p, uRight) * uFocal / uAspect, dot(p, uUp) * uFocal, (z - uDist) / uDist * z, z);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec3 vPos, vNormal; in float vShade;
uniform vec3 uRight, uUp, uBack, uCentre, uColor; uniform float uDist, uRough, uMetal; uniform int uSurface;
out vec4 outColor;
float hash(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z); }
float softbox(vec3 r, vec3 d, float size, float blur) { return smoothstep(size - blur, size + blur, dot(r, normalize(d))); }
/* A photo studio around the camera: key light, long strip, cool fill, bright room. */
vec3 studio(vec3 r, float rough) {
  float b = mix(0.03, 0.5, rough), dim = mix(1.0, 0.42, rough);
  vec3 c = mix(vec3(0.16, 0.18, 0.18), vec3(0.62, 0.66, 0.66), smoothstep(-0.7, 0.9, r.y));
  c += vec3(3.4) * dim * softbox(r, vec3(-0.55, 0.8, 0.55), 0.86, b);
  c += vec3(2.2, 2.35, 2.35) * dim * softbox(r, vec3(0.95, 0.35, 0.05), 0.9, b);
  c += vec3(0.9, 1.0, 0.98) * dim * softbox(r, vec3(-0.9, -0.1, 0.1), 0.9, b);
  return c;
}
void main() {
  vec3 V = normalize(uBack * uDist - (vPos - uCentre));
  vec3 N = normalize(vNormal); if (dot(N, V) < 0.0) N = -N;
  bool cut = vShade > 1.5; float shade = cut ? 1.0 : vShade, rough = uRough; vec3 color = uColor;
  if (uSurface > 0) {
    float s = uSurface == 2 ? 46.0 : 60.0, e = 0.012;
    vec3 q = vPos * s; float n0 = noise(q);
    vec3 g = vec3(noise(q + vec3(e * s, 0, 0)), noise(q + vec3(0, e * s, 0)), noise(q + vec3(0, 0, e * s))) - n0;
    N = normalize(N - g * (uSurface == 2 ? 0.28 : 0.09));
    if (uSurface == 2) { float a = atan(vPos.z, vPos.x) * 88.0, w = sin(a) * sin(length(vPos.xz) * 90.0 + vPos.y * 90.0); color *= 1.0 + 0.32 * w; }
  }
  if (cut) { color = mix(color * 1.9, vec3(0.05), uMetal > 0.5 ? 0.0 : 0.25); rough = max(rough, 0.55); }
  /* Lights stay with the camera, so the part is well lit from every side. */
  vec3 n = vec3(dot(N, uRight), dot(N, uUp), dot(N, uBack)), v = vec3(dot(V, uRight), dot(V, uUp), dot(V, uBack));
  vec3 r = reflect(-v, n);
  float facing = clamp(dot(n, v), 0.0, 1.0);
  vec3 f0 = mix(vec3(0.045), color, uMetal);
  vec3 F = f0 + (max(vec3(1.0 - rough), f0) - f0) * pow(1.0 - facing, 5.0);
  float key = max(0.0, dot(n, normalize(vec3(-0.5, 0.8, 0.6)))), fill = max(0.0, dot(n, normalize(vec3(0.9, 0.3, 0.3))));
  vec3 diffuse = color * (1.0 - uMetal) * (0.42 + 0.22 * n.y + 0.75 * key + 0.28 * fill);
  vec3 c = (diffuse + studio(r, rough) * F) * shade;
  c = (c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14);
  outColor = vec4(pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
}`;

const SHADOW_FRAGMENT = `#version 300 es
precision highp float;
in vec3 vPos, vNormal; in float vShade; uniform float uFade; out vec4 outColor;
void main() { float d = length(vNormal.xy); outColor = vec4(0.05, 0.1, 0.08, 1.0) * uFade * smoothstep(1.0, 0.5, d) * mix(0.25, 1.0, smoothstep(0.2, 0.62, d)) * 0.36; }`;

const TAU = Math.PI * 2;
const FOV = 26;
const FOCAL = 1 / Math.tan((FOV * Math.PI) / 360);
const rad = (deg: number) => (deg * Math.PI) / 180;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));

function place(mesh: Mesh, part: Part): Mesh {
  if (!part.move && !part.turn) return mesh;
  const [ax, ay, az] = (part.turn ?? [0, 0, 0]).map(rad);
  const [mx, my, mz] = part.move ?? [0, 0, 0];
  const spin = (x: number, y: number, z: number) => {
    let t = y * Math.cos(ax) - z * Math.sin(ax); z = y * Math.sin(ax) + z * Math.cos(ax); y = t;
    t = x * Math.cos(az) - y * Math.sin(az); y = x * Math.sin(az) + y * Math.cos(az); x = t;
    t = x * Math.cos(ay) + z * Math.sin(ay); z = -x * Math.sin(ay) + z * Math.cos(ay); x = t;
    return [x, y, z];
  };
  const v = mesh.vertices;
  for (let i = 0; i < v.length; i += 7) {
    const p = spin(v[i], v[i + 1], v[i + 2]), n = spin(v[i + 3], v[i + 4], v[i + 5]);
    v[i] = p[0] + mx; v[i + 1] = p[1] + my; v[i + 2] = p[2] + mz;
    v[i + 3] = n[0]; v[i + 4] = n[1]; v[i + 5] = n[2];
  }
  return mesh;
}

interface Drawn { part: Part; vao: WebGLVertexArrayObject; vbo: WebGLBuffer; ibo: WebGLBuffer; count: number }

export class Viewer {
  private gl: WebGL2RenderingContext;
  private program: WebGLProgram;
  private shadow: WebGLProgram;
  private drawn: Drawn[] = [];
  private shadowMesh?: Drawn;
  private frame = 0;
  private last = 0;
  private centre = [0, 0, 0];
  private radius = 1;
  private home: { turn: number; tilt: number };
  private now: { turn: number; tilt: number; zoom: number; open: number };
  private goal: { turn: number; tilt: number; zoom: number; open: number };
  private builtOpen = -1;
  private visible = true;
  private observers: { disconnect(): void }[] = [];
  private still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Returns null where WebGL2 is missing, so the page can show the photo instead. */
  static create(canvas: HTMLCanvasElement, model: Model): Viewer | null {
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
    if (!gl) return null;
    try {
      return new Viewer(canvas, gl, model);
    } catch {
      return null;
    }
  }

  private constructor(private canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, private model: Model) {
    this.gl = gl;
    this.program = this.link(FRAGMENT);
    this.shadow = this.link(SHADOW_FRAGMENT);
    this.home = { turn: rad(model.view?.turn ?? 35), tilt: rad(model.view?.tilt ?? 28) };
    const open = model.startOpen ? 1 : 0;
    this.goal = { ...this.home, zoom: 1, open };
    this.now = this.still ? { ...this.goal } : { ...this.goal, turn: this.home.turn - 1.5, zoom: 0.86, open: 0 };
    this.build();
    const size = new ResizeObserver(() => this.resize());
    size.observe(canvas);
    const seen = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible) this.request(); });
    seen.observe(canvas);
    this.observers = [size, seen];
    this.resize();
  }

  rotate(dx: number, dy: number) {
    this.goal.turn += dx * 0.01;
    this.goal.tilt = clamp(this.goal.tilt + dy * 0.01, -1.4, 1.5);
    this.request();
  }
  zoom(factor: number) { this.goal.zoom = clamp(this.goal.zoom * factor, 0.7, 3); this.request(); }
  setOpen(open: boolean) { this.goal.open = open ? 1 : 0; this.request(); }
  reset() {
    // Go back the short way round.
    this.now.turn = this.home.turn + ((((this.now.turn - this.home.turn + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
    Object.assign(this.goal, this.home, { zoom: 1 });
    this.request();
  }

  destroy() {
    cancelAnimationFrame(this.frame);
    this.observers.forEach((o) => o.disconnect());
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
    this.canvas.width = this.canvas.height = 0;
  }

  private link(fragment: string) {
    const { gl } = this;
    const p = gl.createProgram()!;
    [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]].forEach(([type, source]) => {
      const s = gl.createShader(type as number)!;
      gl.shaderSource(s, source as string);
      gl.compileShader(s);
      gl.attachShader(p, s);
      gl.deleteShader(s);
    });
    ['aPos', 'aNormal', 'aShade'].forEach((name, i) => gl.bindAttribLocation(p, i, name));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'Shader failed');
    return p;
  }

  private upload(target: Drawn | undefined, part: Part, mesh: Mesh): Drawn {
    const { gl } = this;
    const d = target ?? { part, vao: gl.createVertexArray()!, vbo: gl.createBuffer()!, ibo: gl.createBuffer()!, count: 0 };
    gl.bindVertexArray(d.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, d.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh.vertices), gl.DYNAMIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, d.ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mesh.indices), gl.DYNAMIC_DRAW);
    [[0, 3, 0], [1, 3, 12], [2, 1, 24]].forEach(([i, n, offset]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, offset); });
    gl.bindVertexArray(null);
    d.count = mesh.indices.length;
    return d;
  }

  private build() {
    const first = this.drawn.length === 0;
    const open = this.now.open;
    // The opening is centred on the side that faces the visitor at the start.
    const mid = Math.PI / 2 - this.home.turn, gap = open * 1.05;
    const lo = [9, 9, 9], hi = [-9, -9, -9];
    this.model.parts.forEach((part, i) => {
      const cuts = this.model.section && part.cuts !== false;
      if (!first && !cuts) return;
      const mesh = place(cuts && gap > 0.01 ? part.build(mid + gap, mid + TAU - gap) : part.build(0, TAU), part);
      if (first) for (let v = 0; v < mesh.vertices.length; v += 7) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], mesh.vertices[v + a]); hi[a] = Math.max(hi[a], mesh.vertices[v + a]); }
      this.drawn[i] = this.upload(this.drawn[i], part, mesh);
    });
    this.builtOpen = open;
    if (!first) return;
    this.centre = lo.map((l, a) => (l + hi[a]) / 2);
    this.radius = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2;
    const y = lo[1] - 0.012, sx = ((hi[0] - lo[0]) / 2) * 1.3, sz = ((hi[2] - lo[2]) / 2) * 1.3, [cx, , cz] = this.centre;
    const corners = [[-1, -1], [1, -1], [-1, 1], [1, 1]].flatMap(([u, w]) => [cx + u * sx, y, cz + w * sz, u, w, 0, 1]);
    this.shadowMesh = this.upload(undefined, this.model.parts[0], { vertices: corners, indices: [0, 1, 2, 1, 3, 2] });
  }

  private resize() {
    const box = this.canvas.getBoundingClientRect();
    if (!box.width) return;
    // Two pixels per point is as sharp as the eye needs; more only costs memory.
    const scale = Math.min(devicePixelRatio || 1, 2, 1400 / box.width);
    this.canvas.width = Math.round(box.width * scale);
    this.canvas.height = Math.round(box.height * scale);
    this.request();
  }

  private request() { if (!this.frame) this.frame = requestAnimationFrame(this.tick); }

  private tick = (time: number) => {
    this.frame = 0;
    if (!this.visible) { this.last = 0; return; }
    const dt = this.last ? Math.min(0.05, (time - this.last) / 1000) : 0.016;
    let moving = false;
    (['turn', 'tilt', 'zoom', 'open'] as const).forEach((k) => {
      const gap = this.goal[k] - this.now[k];
      if (Math.abs(gap) < 0.0008 || this.still) this.now[k] = this.goal[k];
      else { this.now[k] += gap * (1 - Math.exp(-dt * (k === 'open' ? 7 : 6))); moving = true; }
    });
    if (this.now.open !== this.builtOpen) this.build();
    this.draw();
    this.last = moving ? time : 0;
    if (moving) this.request();
  };

  private draw() {
    const { gl, now, canvas } = this;
    const [ct, st, cp, sp] = [Math.cos(now.turn), Math.sin(now.turn), Math.cos(now.tilt), Math.sin(now.tilt)];
    const back = [st * cp, sp, ct * cp], right = [ct, 0, -st], up = [-st * sp, cp, -ct * sp];
    const aspect = canvas.width / canvas.height || 1;
    const dist = ((this.radius * (aspect < 1.15 ? 1 : 0.9) * FOCAL) / Math.min(1, aspect) + this.radius * 0.35) / now.zoom;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const use = (p: WebGLProgram) => {
      gl.useProgram(p);
      const at = (n: string) => gl.getUniformLocation(p, n);
      gl.uniform3fv(at('uRight'), right); gl.uniform3fv(at('uUp'), up); gl.uniform3fv(at('uBack'), back); gl.uniform3fv(at('uCentre'), this.centre);
      gl.uniform1f(at('uDist'), dist); gl.uniform1f(at('uFocal'), FOCAL); gl.uniform1f(at('uAspect'), aspect);
      return at;
    };
    const paint = (d: Drawn) => { gl.bindVertexArray(d.vao); gl.drawElements(gl.TRIANGLES, d.count, gl.UNSIGNED_SHORT, 0); };
    if (this.shadowMesh && now.tilt > 0) {
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1f(use(this.shadow)('uFade'), Math.min(1, now.tilt * 5));
      paint(this.shadowMesh);
      gl.disable(gl.BLEND);
    }
    gl.enable(gl.DEPTH_TEST);
    const at = use(this.program);
    this.drawn.forEach((d) => {
      const m = d.part.material;
      gl.uniform3fv(at('uColor'), m.color); gl.uniform1f(at('uRough'), m.rough); gl.uniform1f(at('uMetal'), m.metal ?? 0); gl.uniform1i(at('uSurface'), m.surface ?? 0);
      paint(d);
    });
    gl.bindVertexArray(null);
  }
}
