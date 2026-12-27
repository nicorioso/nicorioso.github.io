import fragment from './crt-shader.frag?raw';
import { getSection, isMotionOn, onDesktopChange, setRenderer } from '../lib/desktop';

type Rgb = [number, number, number];

interface Params {
  base: Rgb;
  tone: Rgb;
  intensity: number;
}

interface Renderer {
  name: string;
  animated: boolean;
  draw(p: Params, time: number, cell: number): void;
}

const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';
const FRAME_MS = 1000 / 24; // cadencia baja a propósito: más retro y menos GPU
const FADE_MS = 200;

function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex.trim().slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

const css = (c: Rgb, a = 1) => `rgb(${c.map((v) => Math.round(v * 255)).join(' ')} / ${a})`;

function createWebgl(canvas: HTMLCanvasElement): Renderer | null {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
    // Sin GPU real preferimos el fallback 2D a emular el shader en la CPU.
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return null;

  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
      console.warn('[crt]', gl.getShaderInfoLog(shader));
    }
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // Un único triángulo que cubre la pantalla.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const u = (name: string) => gl.getUniformLocation(program, name);
  const loc = {
    res: u('uRes'),
    time: u('uTime'),
    cell: u('uCell'),
    base: u('uBase'),
    tone: u('uTone'),
    intensity: u('uIntensity'),
  };

  return {
    name: 'WebGL',
    animated: true,
    draw(p, time, cell) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(loc.res, canvas.width, canvas.height);
      gl.uniform1f(loc.time, time);
      gl.uniform1f(loc.cell, cell);
      gl.uniform3fv(loc.base, p.base);
      gl.uniform3fv(loc.tone, p.tone);
      gl.uniform1f(loc.intensity, p.intensity);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

/** Fallback estático: rejilla, scanlines y viñeta. Solo se redibuja si algo cambia. */
function createCanvas2d(canvas: HTMLCanvasElement): Renderer | null {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return null;
  return {
    name: 'Canvas 2D',
    animated: false,
    draw(p, _time, cell) {
      const { width: w, height: h } = canvas;
      ctx.fillStyle = css(p.base);
      ctx.fillRect(0, 0, w, h);

      const tile = document.createElement('canvas');
      tile.width = tile.height = cell;
      const t = tile.getContext('2d')!;
      t.fillStyle = css(p.tone, 0.05 + p.intensity * 0.12);
      t.fillRect(1, 1, cell - 3, cell - 3);
      ctx.fillStyle = ctx.createPattern(tile, 'repeat')!;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgb(0 0 0 / 0.16)';
      for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1);

      const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.hypot(w, h) / 2);
      g.addColorStop(0, 'rgb(0 0 0 / 0)');
      g.addColorStop(1, 'rgb(0 0 0 / 0.35)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    },
  };
}

export function startBackground(initial: HTMLCanvasElement) {
  let canvas = initial;
  let renderer = createWebgl(canvas);
  if (!renderer) {
    // Un canvas que ya entregó un contexto WebGL no puede dar uno 2D: se sustituye.
    const fresh = canvas.cloneNode() as HTMLCanvasElement;
    canvas.replaceWith(fresh);
    canvas = fresh;
    renderer = createCanvas2d(canvas);
  }
  if (!renderer) return; // queda el color de fondo de <body>

  let cell = 7;
  let raf = 0;
  let last = 0;
  let clock = 40; // arranca con el campo ya formado
  let lost = false;
  let from = readTarget();
  let target = from;
  let fadeStart = -Infinity;

  function readTarget(): Params {
    const vars = getComputedStyle(document.documentElement);
    const section = document.getElementById(getSection());
    return {
      base: hexToRgb(vars.getPropertyValue('--bg')),
      tone: hexToRgb(vars.getPropertyValue(`--${section?.dataset.tone ?? 'accent'}`)),
      intensity: Number(section?.dataset.intensity ?? 0.8),
    };
  }

  function current(now: number): Params {
    const k = Math.min(1, Math.max(0, (now - fadeStart) / FADE_MS));
    const mix = (a: number, b: number) => a + (b - a) * k;
    const mix3 = (a: Rgb, b: Rgb) => a.map((v, i) => mix(v, b[i]!)) as Rgb;
    return {
      base: mix3(from.base, target.base),
      tone: mix3(from.tone, target.tone),
      intensity: mix(from.intensity, target.intensity),
    };
  }

  const running = () => renderer!.animated && isMotionOn() && !document.hidden && !lost;

  function draw(now: number) {
    if (!lost) renderer!.draw(current(now), clock, cell);
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = now - last;
    if (dt < FRAME_MS - 1) return;
    last = now;
    clock += Math.min(dt, 100) / 1000;
    draw(now);
  }

  function sync() {
    cancelAnimationFrame(raf);
    if (running()) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    } else {
      draw(performance.now());
    }
  }

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const ratio = dpr > 1.5 ? dpr / 2 : dpr; // en HiDPI basta media resolución
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    cell = Math.max(5, Math.round(7 * ratio));
    draw(performance.now());
  }

  onDesktopChange(() => {
    const now = performance.now();
    from = current(now);
    target = readTarget();
    fadeStart = running() ? now : -Infinity;
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  new ResizeObserver(resize).observe(canvas);
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    lost = true;
    sync();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    const next = createWebgl(canvas);
    if (!next) return;
    renderer = next;
    lost = false;
    sync();
  });

  resize();
  sync();
  setRenderer(renderer.name);
}
