import { NOISE_GLSL } from './noise.glsl.ts'

export const SIM_POS_FRAG = /* glsl */ `
precision highp float;

uniform float uDt;
uniform float uSpeed;
uniform float uRadius;
uniform float uTime;

${NOISE_GLSL}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.xy;
  vec4 posData = texture2D(texturePosition, uv);
  vec3 vel = texture2D(textureVelocity, uv).xyz;
  vec3 pos = posData.xyz + vel * uDt * uSpeed;

  float r = length(pos.xz);
  if (r > uRadius * 1.7 || abs(pos.y) > uRadius * 0.6) {
    vec3 h = hash31(uv.x * 911.0 + uv.y * 337.0 + floor(uTime * 0.5));
    float rr = h.x * uRadius;
    float branch = floor(h.y * 5.0) / 5.0 * 6.2831853;
    float spin = rr * 1.15;
    pos = vec3(cos(branch + spin) * rr, (h.z - 0.5) * 0.4, sin(branch + spin) * rr);
  }

  gl_FragColor = vec4(pos, posData.w);
}
`
