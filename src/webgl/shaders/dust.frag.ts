export const DUST_FRAG = /* glsl */ `
precision highp float;

varying vec3 vColor;
varying float vSeed;

uniform float uGhosted;

void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.05, d);
  vec3 col = mix(vColor, vec3(dot(vColor, vec3(0.333))), uGhosted * 0.7);
  gl_FragColor = vec4(col * a, a * (1.0 - uGhosted * 0.5));
}
`
