export const STAR_NEST_FRAG = /* glsl */ `
precision highp float;
// Star Nest — Pablo Roman Andrioli (Kali), MIT License. shadertoy.com/view/XlfGRj
// Adapted for BELENTANI: crimson-cyan chromatic palettes, quality-bounded iterations.

uniform float uTime;
uniform float uAspect;
uniform float uIntensity;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uSpeed;
uniform int uIterations;

varying vec2 vUv;

#define FORMUPARAM 0.53
#define STEPSIZE 0.10
#define TILE 0.850
#define BRIGHTNESS 0.0015
#define DARKMATTER 0.30
#define DISTFADING 0.73
#define SATURATION 0.85

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  p.x *= uAspect;
  vec3 dir = normalize(vec3(p * 1.1, 1.0));
  float t = uTime * uSpeed * 0.02;
  float cz = cos(t * 0.3);
  float sz = sin(t * 0.3);
  dir.xy = mat2(cz, -sz, sz, cz) * dir.xy;
  dir += vec3(0.0, 0.0, t);

  float s = 0.10;
  float fade = 1.0;
  vec3 v = vec3(0.0);

  for (int r = 0; r < 14; r++) {
    if (r >= uIterations) break;
    vec3 pp = s * dir;
    pp = abs(vec3(TILE) - mod(pp, vec3(TILE * 2.0)));
    float pa = 0.0;
    float a = 0.0;
    for (int i = 0; i < 13; i++) {
      pp = abs(pp) / max(dot(pp, pp), 1e-4) - FORMUPARAM;
      a += abs(length(pp) - pa);
      pa = length(pp);
    }
    float dm = max(0.0, DARKMATTER - a * a * 0.001);
    a *= a * a;
    if (r > 6) fade *= 1.0 - dm;
    v += fade;
    v += vec3(s, s * s, s * s * s * s) * a * BRIGHTNESS * fade;
    fade *= DISTFADING;
    s += STEPSIZE;
  }

  float lum = length(v);
  v = mix(vec3(lum), v, SATURATION);
  vec3 col = v * uColorA * 0.0135 + uColorB * pow(lum, 2.35) * 0.0024;
  col *= uIntensity;
  col += uColorB * 0.006;
  col += vec3(0.002, 0.0, 0.001);
  gl_FragColor = vec4(col, 1.0);
}
`

export const STAR_NEST_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.9999, 1.0);
}
`
