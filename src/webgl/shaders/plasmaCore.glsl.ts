import { NOISE_GLSL } from './noise.glsl.ts'

export const PLASMA_CORE_VERT = /* glsl */ `
uniform float uTime;
uniform float uAudio;
uniform float uBeat;

varying float vN;
varying vec3 vPos;
varying vec3 vNormalWorld;
varying vec3 vViewDir;

${NOISE_GLSL}

void main() {
  float n = snoise(position * 1.45 + uTime * 0.32 + uAudio * 0.45);
  float disp = n * (0.14 + uAudio * 0.12 + uBeat * 0.09);
  vec3 displaced = position + normal * disp;

  vec4 wp = modelMatrix * vec4(displaced, 1.0);
  vPos = displaced;
  vN = n;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - wp.xyz);

  gl_Position = projectionMatrix * viewMatrix * wp;
}
`

export const PLASMA_CORE_FRAG = /* glsl */ `
precision highp float;

uniform float uTime;
uniform float uAscend;
uniform float uAudio;
uniform float uBeat;
uniform vec3 uPrimary;
uniform vec3 uAccent;

varying float vN;
varying vec3 vPos;
varying vec3 vNormalWorld;
varying vec3 vViewDir;

void main() {
  vec3 blood = mix(vec3(1.0, 0.02, 0.24), uPrimary, 0.55);
  vec3 lava  = vec3(1.0, 0.36, 0.08);
  vec3 gold  = vec3(0.95, 0.78, 0.22);
  vec3 omega = mix(vec3(0.30, 0.91, 0.88), uAccent, 0.45);

  vec3 col = mix(blood, lava, smoothstep(-0.55, 0.75, vN));
  col = mix(col, gold, smoothstep(0.35, 0.92, vN) * 0.58 + uBeat * 0.22);
  col = mix(col, omega, uAscend * 0.85);

  float fresnel = pow(1.0 - max(dot(normalize(vNormalWorld), normalize(vViewDir)), 0.0), 2.4);
  float pulse = 0.55 + 0.45 * sin(uTime * 1.8 + vPos.y * 2.4) + uAudio * 0.45 + uBeat * 0.5;

  col += (uAscend > 0.5 ? omega : gold) * fresnel * (0.65 + uBeat * 0.4);
  gl_FragColor = vec4(col * (0.88 + pulse * 0.65), 0.96);
}
`
