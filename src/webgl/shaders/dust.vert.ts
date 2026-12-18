export const DUST_VERT = /* glsl */ `
uniform sampler2D texturePosition;
uniform float uSize;
uniform float uPixelRatio;
uniform float uTime;
uniform float uAudio;
uniform vec3 uInside;
uniform vec3 uOutside;
uniform float uRadius;

attribute vec2 aRef;
attribute float aSeed;

varying vec3 vColor;
varying float vSeed;

void main() {
  vec3 pos = texture2D(texturePosition, aRef).xyz;
  float r = length(pos.xz);
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;

  float tw = 0.7 + 0.3 * sin(uTime * 2.0 + aSeed * 60.0);
  gl_PointSize = uSize * tw * (1.0 + uAudio * 0.7) * uPixelRatio * (1.0 / max(-mv.z, 0.5));
  gl_PointSize = clamp(gl_PointSize, 1.0, 48.0);

  vColor = mix(uInside, uOutside, clamp(r / max(uRadius, 0.1), 0.0, 1.0));
  vSeed = aSeed;
}
`
