// Fondo CRT: campo de fósforo con dithering ordenado, curvatura, scanlines,
// grano y viñeta. Una sola pasada.
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 uRes;        // tamaño del buffer en píxeles
uniform float uTime;      // segundos
uniform float uCell;      // lado de cada celda de fósforo en píxeles
uniform vec3 uBase;       // color de fondo del tema
uniform vec3 uTone;       // tono de la sección activa
uniform float uIntensity; // 0..1

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y);
}

float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x * 0.5 + a.y * a.y * 0.75);
}

float bayer4(vec2 a) {
  return bayer2(0.5 * a) * 0.25 + bayer2(a);
}

void main() {
  // Curvatura leve del tubo.
  vec2 c = gl_FragCoord.xy / uRes * 2.0 - 1.0;
  float r2 = dot(c, c);
  vec2 px = (c * (1.0 + 0.035 * r2) * 0.5 + 0.5) * uRes;

  // Campo de baja frecuencia evaluado por celda, no por píxel.
  vec2 id = floor(px / uCell);
  vec2 q = id * vec2(0.022, 0.040);
  float t = uTime * 0.09;
  float field = noise(q + vec2(t, -t * 0.6)) * 0.65
              + noise(q * 2.3 - vec2(t * 1.4, t * 0.5)) * 0.35;
  float level = smoothstep(0.36, 0.86, field);

  // Dithering: cada celda está encendida o apagada, sin medios tonos.
  float lit = step(bayer4(id) + 0.03, level);
  vec2 cell = fract(px / uCell);
  float dotMask = step(0.2, cell.x) * step(0.2, cell.y)
                * step(cell.x, 0.8) * step(cell.y, 0.8);

  vec3 col = uBase;
  col += uTone * dotMask * 0.035;
  col = mix(col, uTone, lit * dotMask * uIntensity * 0.55);
  col += uTone * level * uIntensity * 0.06;

  // Scanlines alineadas al píxel real para que no hagan moiré.
  col *= 1.0 - 0.16 * step(2.0, mod(gl_FragCoord.y, 3.0));
  col += (hash(gl_FragCoord.xy + mod(uTime, 10.0) * 61.0) - 0.5) * 0.025;
  col *= 1.0 - 0.32 * smoothstep(0.4, 2.0, r2);

  gl_FragColor = vec4(col, 1.0);
}
