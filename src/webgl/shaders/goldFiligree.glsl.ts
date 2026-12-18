export const GOLD_FILIGREE_VERT = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

export const GOLD_FILIGREE_FRAG = /* glsl */ `
uniform float uTime;
uniform float uAudio;
uniform float uBeat;
uniform float uOmega;
uniform vec3 uGold;
uniform vec3 uAccent;

varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  if (r > 1.0 || r < 0.28) discard;

  float a = atan(p.y, p.x);

  // Concentric precision astrolabe degree rings
  float ringOuter = smoothstep(0.012, 0.0, abs(r - 0.96));
  float ringMid = smoothstep(0.01, 0.0, abs(r - 0.72));
  float ringInner = smoothstep(0.012, 0.0, abs(r - 0.44));

  // Degree tick marks rotating smoothly
  float ticksMajor = smoothstep(0.018, 0.0, abs(sin((a + uTime * 0.08) * 18.0))) *
    smoothstep(0.08, 0.0, abs(r - 0.88));
  float ticksMinor = smoothstep(0.012, 0.0, abs(sin((a - uTime * 0.12) * 36.0))) *
    smoothstep(0.05, 0.0, abs(r - 0.62));

  // Travelling liquid-gold harmonic pulse arc
  float sweep = pow(max(0.0, cos(a * 3.0 - uTime * (0.9 + uOmega * 0.7))), 6.0) *
    smoothstep(0.14, 0.0, abs(r - 0.56));

  float lineSum = ringOuter + ringMid * 0.8 + ringInner + ticksMajor + ticksMinor * 0.6 + sweep * (0.7 + uBeat);
  if (lineSum < 0.02) discard;

  vec3 goldTint = uGold * (0.78 + uAudio * 0.55 + uBeat * 0.35);
  vec3 col = mix(goldTint, uAccent, clamp(sweep * 0.6 + uOmega * 0.35, 0.0, 1.0));
  float alpha = clamp(lineSum * (0.34 + uAudio * 0.22 + uOmega * 0.2), 0.0, 0.82);

  gl_FragColor = vec4(col, alpha);
}
`
