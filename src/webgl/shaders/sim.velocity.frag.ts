import { NOISE_GLSL } from './noise.glsl.ts'

export const SIM_VEL_FRAG = /* glsl */ `
precision highp float;

uniform float uTime;
uniform float uDt;
uniform float uCurl;
uniform float uScale;
uniform float uDamping;
uniform float uPull;
uniform float uFlatten;
uniform float uRadius;

${NOISE_GLSL}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution.xy;
  vec3 pos = texture2D(texturePosition, uv).xyz;
  vec3 vel = texture2D(textureVelocity, uv).xyz;

  vec3 curl = curlNoise(pos * uScale + vec3(0.0, uTime * 0.05, uTime * 0.03));
  float r = length(pos.xz) + 1e-4;
  vec3 tangent = vec3(-pos.z / r, 0.0, pos.x / r);

  vec3 force = curl * uCurl;
  force += tangent * uPull * 1.6;
  force += -pos * uPull * 0.06;
  force.y += -pos.y * uFlatten * 1.4;

  vel += force * uDt;
  vel *= uDamping;

  float sp = length(vel);
  if (sp > 6.0) vel *= 6.0 / sp;

  gl_FragColor = vec4(vel, 1.0);
}
`
