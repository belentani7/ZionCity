export const COSMIC_LINES_VERT = /* glsl */ `
uniform float uTime;
uniform float uSpin;
uniform float uCompression;
uniform float uShear;
uniform float uFunnelPull;
uniform float uCurl;
uniform float uAudio;
uniform float uBeat;
uniform float uGhosted;

attribute float aArcEnd;
attribute float aSeed;
attribute float aDirection;
attribute float aLayer;

varying float vArcEnd;
varying float vSeed;
varying float vRadial;
varying float vLayer;
varying float vGhost;

void main() {
  vec3 p = position;
  float baseR = max(length(p.xz), 0.12);

  // Radial compression / breathing
  p.xz *= uCompression;

  // Keplerian differential spin lockstep with starfield
  float kepler = (0.14 + 0.85 / (baseR + 0.35)) * aDirection;
  float angle = uTime * uSpin * kepler;
  float c = cos(angle);
  float s = sin(angle);
  p.xz = mat2(c, -s, s, c) * p.xz;

  // Shear Fracture (0xJUDAS / Betrayal phase): eccentric elliptic rip & angular dislocation
  if (uShear > 0.01) {
    float rip = sin(atan(p.z, p.x) * 3.0 + uTime * 1.4 + aSeed * 12.0) * uShear;
    p.xz *= 1.0 + rip * 0.24 * aArcEnd;
    p.y += cos(baseR * 1.3 - uTime * 2.1 + aSeed * 8.0) * uShear * 0.65;
  }

  // Gravitational Well / Funnel Pull (La Deuda) OR Coherent Torus Lift (Mon Amour)
  float funnelCurve = exp(-baseR * 0.22);
  p.y -= funnelCurve * uFunnelPull * 3.2;

  // Helical harmonic curl ribbon wave
  float wavePhase = uTime * (0.55 + uCurl * 0.28) + aSeed * 6.2831 + baseR * 0.45;
  p.y += sin(wavePhase) * (0.12 + uCurl * 0.16) * (0.4 + 0.6 * aLayer);

  // Audio-reactive beat expansion along filament tip
  p.xz *= 1.0 + (uAudio * 0.08 + uBeat * 0.06) * aArcEnd;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  vArcEnd = aArcEnd;
  vSeed = aSeed;
  vRadial = baseR;
  vLayer = aLayer;
  vGhost = uGhosted;
}
`

export const COSMIC_LINES_FRAG = /* glsl */ `
precision highp float;

uniform vec3 uInside;
uniform vec3 uOutside;
uniform vec3 uTipHot;
uniform float uOpacity;
uniform float uAudio;
uniform float uBeat;
uniform float uTime;

varying float vArcEnd;
varying float vSeed;
varying float vRadial;
varying float vLayer;
varying float vGhost;

void main() {
  float radMix = clamp(vRadial / 38.0, 0.0, 1.0);
  vec3 baseCol = mix(uInside, uOutside, radMix);

  // Taper brightness brightly toward the leading arc tip (comet filament look)
  float tip = smoothstep(0.0, 1.0, vArcEnd);
  float shimmer = 0.72 + 0.28 * sin(uTime * 2.4 + vSeed * 42.0);
  vec3 hotCore = mix(baseCol, uTipHot, 0.42 * tip);
  hotCore *= 1.0 + uAudio * 0.95 + uBeat * 0.78;

  float alpha = (0.16 + 0.56 * tip) * uOpacity * shimmer * (1.0 - vGhost * 0.62);
  alpha *= 1.0 - smoothstep(34.0, 56.0, vRadial) * 0.5;
  alpha = clamp(alpha, 0.0, 0.94);

  gl_FragColor = vec4(hotCore, alpha);
}
`
