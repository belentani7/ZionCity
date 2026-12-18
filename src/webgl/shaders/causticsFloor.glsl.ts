export const CAUSTICS_FLOOR_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`

export const CAUSTICS_FLOOR_FRAG = /* glsl */ `
uniform float uTime;
uniform float uAudio;
uniform float uBeat;
uniform float uOmega;
uniform float uChapter;
uniform vec3 uPrimary;
uniform vec3 uGold;

varying vec2 vUv;
varying vec3 vWorldPos;

float causticWave(vec2 p, float t) {
  float a = sin(p.x * 3.1 + t * 0.9) * cos(p.y * 3.4 - t * 0.75);
  float b = sin(length(p) * 4.5 - t * 1.45);
  float c = cos((p.x - p.y) * 2.8 + t * 0.6);
  return pow(abs(a + b * 0.65 + c * 0.45) * 0.55, 2.2);
}

void main() {
  vec2 centered = (vUv - 0.5) * 2.0;
  float r = length(centered);
  if (r > 1.0) discard;

  float radialMask = smoothstep(1.0, 0.16, r);
  float innerHole = smoothstep(0.06, 0.2, r);
  float t = uTime * (0.65 + uOmega * 0.35);

  vec2 polar = vec2(atan(centered.y, centered.x), r * 4.2);
  float c1 = causticWave(centered * 3.2, t);
  float c2 = causticWave(vec2(polar.x * 1.5, polar.y), -t * 0.8);
  float ringPulse = smoothstep(0.03, 0.0, abs(fract(r * 4.0 - t * 0.25) - 0.5) - 0.42);

  float energy = (c1 * 0.55 + c2 * 0.45) + ringPulse * (0.28 + uBeat * 0.45);
  vec3 tintGold = uGold * (0.72 + uAudio * 0.78 + uOmega * 0.44);
  vec3 tintCore = mix(uPrimary, mix(uPrimary, vec3(1.0, 0.14, 0.2), 0.35), uOmega * 0.65);

  vec3 col = mix(tintCore, tintGold, clamp(c1 * 0.8 + ringPulse * 0.5, 0.0, 1.0));
  float alpha = radialMask * innerHole * clamp(energy * (0.24 + uAudio * 0.28 + uBeat * 0.25), 0.0, 0.65);

  // Subtle architectural compass hairlines
  float spokes = smoothstep(0.014, 0.0, abs(sin(polar.x * 4.0))) * radialMask * 0.14;
  col += uGold * spokes;
  alpha = clamp(alpha + spokes, 0.0, 0.72);

  gl_FragColor = vec4(col, alpha);
}
`
