export const ACCRETION_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vPos;
void main() {
  vUv = uv;
  vPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

export const ACCRETION_FRAG = /* glsl */ `
precision highp float;

uniform float uTime;
uniform float uAudio;
uniform float uOmega;
uniform vec3 uColorPrimary;
uniform vec3 uColorSecondary;

varying vec2 vUv;
varying vec3 vPos;

void main() {
  float r = length(vPos.xy);
  float angle = atan(vPos.y, vPos.x);

  float band1 = sin(r * 16.0 - uTime * 2.2 + sin(angle * 3.0 + uTime)) * 0.5 + 0.5;
  float band2 = sin(r * 28.0 + uTime * 1.4 - angle * 5.0) * 0.5 + 0.5;
  float edge = smoothstep(1.3, 1.75, r) * (1.0 - smoothstep(3.1, 3.85, r));

  vec3 col = mix(uColorPrimary, uColorSecondary, band2 * 0.7 + uOmega * 0.35);
  col += mix(uColorPrimary, vec3(1.0, 0.22, 0.26), 0.55) * pow(band1 * band2, 3.0) * 1.55;

  float alpha = edge * (0.16 + 0.34 * band1 + uAudio * 0.25 + uOmega * 0.18);
  gl_FragColor = vec4(col * (1.2 + uAudio * 0.8), clamp(alpha, 0.0, 0.85));
}
`
