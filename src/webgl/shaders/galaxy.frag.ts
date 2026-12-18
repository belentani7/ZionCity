export const GALAXY_FRAG = /* glsl */ `
precision highp float;

varying vec3 vColor;
varying float vSeed;
varying float vGhost;
varying float vRadial;

uniform float uTime;
uniform float uAudio;
uniform float uCrimsonBias;
uniform float uRoseBias;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;

  float core = smoothstep(0.5, 0.0, d);
  float glow = clamp(0.048 / max(d, 0.014) - 0.092, 0.0, 1.0);
  float strength = core * core * 1.15 + glow * 0.58;

  // Anisotropic 4-point + diagonal micro optical diffraction spikes on flagship stars
  if (vSeed > 0.84) {
    float spikeX = exp(-abs(uv.y) * 34.0) * exp(-abs(uv.x) * 6.0);
    float spikeY = exp(-abs(uv.x) * 34.0) * exp(-abs(uv.y) * 6.0);
    float starBoost = smoothstep(0.84, 1.0, vSeed);
    strength += (spikeX + spikeY) * starBoost * 1.12;
    if (vSeed > 0.94) {
      vec2 rotUv = mat2(0.7071, -0.7071, 0.7071, 0.7071) * uv;
      float diagA = exp(-abs(rotUv.y) * 42.0) * exp(-abs(rotUv.x) * 10.0);
      float diagB = exp(-abs(rotUv.x) * 42.0) * exp(-abs(rotUv.y) * 10.0);
      strength += (diagA + diagB) * 0.65;
    }
  }

  strength *= 0.85 + 0.15 * sin(uTime * 2.0 + vSeed * 50.0);
  strength *= 1.0 + uAudio * 0.75;

  vec3 col = vColor * strength;
  vec3 crimsonHighlight = vec3(1.0, 0.12, 0.16);
  vec3 roseHighlight = vec3(1.0, 0.58, 0.82);
  vec3 legacyHighlight = vec3(1.0, 0.94, 0.90);

  vec3 hotHighlight = mix(legacyHighlight, crimsonHighlight, uCrimsonBias);
  hotHighlight = mix(hotHighlight, roseHighlight, uRoseBias);

  col += hotHighlight * pow(core, 4.5) * 0.82;
  col.b += pow(core, 3.0) * 0.08 * smoothstep(2.0, 10.0, vRadial) * (1.0 - uCrimsonBias);

  float alpha = clamp(strength * (1.0 - vGhost * 0.55), 0.0, 1.0);
  gl_FragColor = vec4(col, alpha);
}
`
