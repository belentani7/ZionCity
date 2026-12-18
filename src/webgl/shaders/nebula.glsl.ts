import { NOISE_GLSL } from './noise.glsl.ts'

export const NEBULA_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vNormalDir;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormalDir = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`

export const NEBULA_FRAG = /* glsl */ `
precision highp float;

uniform float uTime;
uniform float uAudio;
uniform float uOmega;
uniform float uGhosted;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;
uniform vec3 uVeinTint;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vNormalDir;

${NOISE_GLSL}

float fbm(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * snoise(p);
    p = p * 2.04 + vec3(13.1, 7.7, 5.3);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(1.0 - abs(dot(viewDir, vNormalDir)), 2.2);

  vec3 q = vWorldPos * 0.14 + vec3(uTime * 0.03, -uTime * 0.02, uTime * 0.025);
  float n1 = fbm(q);
  float n2 = fbm(q * 1.8 + vec3(n1 * 1.3));

  // Harmonic standing wave shimmer
  float tWave = uTime * 0.14;
  float harmonic = sin(q.x * 3.0 + tWave) + sin(q.z * 3.6 - tWave * 1.3) + sin(length(q.xz) * 5.2 - tWave);
  float waveGlow = pow(max(0.0, sin(q.x * 9.0 + tWave) * sin(q.z * 9.0 - tWave)), 14.0) * 0.42;

  float filament = smoothstep(0.06, 0.76, abs(n2 + harmonic * 0.07));
  float edgeFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.75, vUv.y);

  vec3 col = mix(uColorPrimary, uColorSecondary, clamp(n1 * 0.65 + 0.5 + uOmega * 0.25, 0.0, 1.0));
  col += uVeinTint * (waveGlow + pow(filament, 3.0) * 0.34);
  col = mix(col, vec3(dot(col, vec3(0.333))), uGhosted * 0.72);

  float alpha = filament * edgeFade * (0.12 + fresnel * 0.18 + uAudio * 0.11);
  gl_FragColor = vec4(col * (1.05 + uAudio * 0.6), clamp(alpha, 0.0, 0.46));
}
`
