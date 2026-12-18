import { NOISE_GLSL } from './noise.glsl.ts'

export const LIQUID_GOLD_VERT = /* glsl */ `
uniform float uTime;
uniform float uAudio;
uniform float uBeat;
uniform float uViscosity;

varying vec3 vNormalWorld;
varying vec3 vViewDir;
varying vec3 vLocalPos;
varying float vWave;

${NOISE_GLSL}

void main() {
  vec3 p = position;
  float n1 = snoise(p * 2.2 + vec3(uTime * 0.48, -uTime * 0.34, uTime * 0.28));
  float n2 = snoise(p * 4.5 - vec3(uTime * 0.72, uTime * 0.52, -uTime * 0.4));
  float wave = n1 * 0.65 + n2 * 0.35;

  float disp = wave * (0.045 + uAudio * 0.055 + uBeat * 0.045) * uViscosity;
  vec3 displaced = p + normal * disp;

  vec4 wp = modelMatrix * vec4(displaced, 1.0);
  vLocalPos = displaced;
  vWave = wave;
  vNormalWorld = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - wp.xyz);

  gl_Position = projectionMatrix * viewMatrix * wp;
}
`

export const LIQUID_GOLD_FRAG = /* glsl */ `
precision highp float;

uniform float uTime;
uniform float uAudio;
uniform float uBeat;
uniform float uAscend;
uniform float uObsidianMode;
uniform vec3 uAccent;

varying vec3 vNormalWorld;
varying vec3 vViewDir;
varying vec3 vLocalPos;
varying float vWave;

${NOISE_GLSL}

void main() {
  vec3 N = normalize(vNormalWorld);
  vec3 V = normalize(vViewDir);

  // Micro surface perturbation for viscous molten metal ripples
  vec3 rippleVec = vec3(
    snoise(vLocalPos * 7.5 + uTime * 0.6),
    snoise(vLocalPos * 7.5 + vec3(19.3) - uTime * 0.55),
    snoise(vLocalPos * 7.5 + vec3(41.7) + uTime * 0.45)
  );
  N = normalize(N + rippleVec * (0.16 + uBeat * 0.12));

  vec3 R = reflect(-V, N);
  float ndv = max(dot(N, V), 0.0);
  float fresnel = pow(1.0 - ndv, 2.8);

  // Simulated high-dynamic-range studio softboxes
  float softboxA = smoothstep(0.35, 0.96, dot(R, normalize(vec3(0.6, 0.8, 0.4))));
  float softboxB = smoothstep(0.45, 0.98, dot(R, normalize(vec3(-0.7, 0.3, -0.6))));
  float horizonBand = exp(-pow(R.y * 3.4, 2.0));

  vec3 deepGold   = vec3(0.38, 0.22, 0.03);
  vec3 moltenGold = vec3(0.95, 0.72, 0.18);
  vec3 whiteGold  = vec3(1.0, 0.96, 0.80);
  vec3 crimsonRef = vec3(0.96, 0.04, 0.18);
  vec3 cyanOmega  = mix(vec3(0.22, 0.88, 0.86), uAccent, 0.5);

  vec3 goldCol = mix(deepGold, moltenGold, clamp(0.42 + vWave * 0.45 + horizonBand * 0.45, 0.0, 1.0));
  goldCol = mix(goldCol, whiteGold, softboxA * 0.88 + softboxB * 0.52);

  // Glossy pitch-obsidian mirror glass + razor arterial blood-red bands
  vec3 obsidianBase = vec3(0.004, 0.001, 0.002);
  vec3 smokedCrimson = vec3(0.34, 0.005, 0.025);
  vec3 obsCol = mix(obsidianBase, smokedCrimson, clamp(0.35 + vWave * 0.45 + horizonBand * 0.52, 0.0, 1.0));
  obsCol = mix(obsCol, mix(vec3(1.0, 0.06, 0.14), uAccent, 0.45), softboxA * 0.84 + softboxB * 0.52);

  vec3 col = mix(goldCol, obsCol, uObsidianMode);

  // Edge rim bounce
  vec3 rimTint = mix(mix(crimsonRef, cyanOmega, uAscend), mix(vec3(1.0, 0.01, 0.10), uAccent, 0.35), uObsidianMode);
  col += rimTint * fresnel * (0.76 + uAudio * 0.72 + uBeat * 0.62);

  // Specular caustic glint on wave crests
  float crest = pow(max(0.0, vWave * 0.5 + 0.5), 4.0) * (0.38 + uBeat * 0.72);
  vec3 crestTint = mix(whiteGold, mix(vec3(1.0, 0.08, 0.16), uAccent, 0.35), uObsidianMode);
  col += crestTint * crest * 0.84;

  gl_FragColor = vec4(col, 1.0);
}
`
