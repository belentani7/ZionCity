export const GALAXY_VERT = /* glsl */ `
uniform float uTime;
uniform float uSize;
uniform float uPixelRatio;
uniform float uSpin;
uniform float uTwinkle;
uniform float uAudio;
uniform float uBeat;
uniform float uGhosted;
uniform float uCompression;
uniform float uShear;
uniform float uFunnelPull;

attribute vec3 aColor;
attribute float aScale;
attribute float aSeed;
attribute float aDirection;

varying vec3 vColor;
varying float vSeed;
varying float vGhost;
varying float vRadial;

void main() {
  vec3 p = position;
  float r = length(p.xz);

  // Continuous choreography compression / expansion
  p.xz *= uCompression;

  // Keplerian differential orbital velocity + retrograde star streams
  float kepler = (0.14 + 0.85 / (r + 0.35)) * aDirection;
  float angle = uTime * uSpin * kepler;
  float c = cos(angle);
  float s = sin(angle);
  p.xz = mat2(c, -s, s, c) * p.xz;
  p.x *= 1.12;

  // Shear Fracture perturbation (Betrayal / 0xJUDAS phase)
  if (uShear > 0.01) {
    float rip = sin(atan(p.z, p.x) * 3.0 + uTime * 1.4 + aSeed * 12.0) * uShear;
    p.xz *= 1.0 + rip * 0.22;
    p.y += cos(r * 1.3 - uTime * 2.1 + aSeed * 8.0) * uShear * 0.58;
  }

  // Gravitational Well / Funnel Pull (La Deuda)
  p.y -= exp(-r * 0.22) * uFunnelPull * 3.1;

  p.y += sin(uTime * 0.42 + aSeed * 6.2831) * 0.07 * uTwinkle;

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;

  float tw = 0.72 + 0.28 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 40.0);
  float pulse = 1.0 + uAudio * 0.95 + uBeat * 0.45;
  float coreEnvelope = 0.62 + 0.38 * smoothstep(0.0, 1.4, r);
  gl_PointSize = uSize * aScale * tw * pulse * coreEnvelope * uPixelRatio * (1.0 / max(-mv.z, 0.5));
  gl_PointSize = clamp(gl_PointSize, 1.0, 64.0);

  vec3 luma = vec3(dot(aColor, vec3(0.333)));
  vColor = mix(aColor, luma, uGhosted * 0.72);
  vSeed = aSeed;
  vGhost = uGhosted;
  vRadial = r;
}
`
