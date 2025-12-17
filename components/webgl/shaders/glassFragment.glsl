'use client';

precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform float uScroll;
uniform vec2  uResolution;

// Helpers ----------------------------------------------------
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }

float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

vec2 gradNoise(vec2 p) {
  float e = 1.0 / uResolution.x;
  float n = noise(p);
  float nx = noise(p + vec2(e, 0.0));
  float ny = noise(p + vec2(0.0, e));
  return vec2(nx - n, ny - n);
}

// Background (matches dark CSS tone) -------------------------
vec3 background(vec2 uv) {
  // Gentle vertical gradient
  float g = smoothstep(0.0, 1.0, 1.0 - uv.y);
  vec3 col = mix(vec3(0.04, 0.05, 0.06), vec3(0.10, 0.12, 0.14), g);

  // Soft vignette
  float vignette = smoothstep(1.2, 0.4, length(uv - 0.5));
  col *= mix(1.0, 0.92, vignette * 0.4);

  // Directional light band (very subtle)
  float beam = exp(-pow((uv.y - 0.12) * 5.5, 2.0)) * 0.07;
  col += beam * vec3(0.10, 0.12, 0.14);

  // Film grain / dithering
  float n = noise(uv * uResolution * 0.32 + uTime * 0.4);
  col += (n - 0.5) * 0.012;

  return col;
}

void main() {
  vec2 uv = vUv;

  // Procedural normal from noise, animated with time + scroll
  vec2 n = gradNoise(uv * 3.5 + vec2(0.0, uScroll * 0.25) + uTime * 0.05);
  float strength = mix(0.006, 0.012, smoothstep(0.0, 1.0, uScroll));
  vec2 refractUV = uv + n * strength;

  // Chromatic aberration (micro)
  float ca = 0.0008;
  vec3 bgR = background(refractUV + vec2( ca, 0.0));
  vec3 bgG = background(refractUV);
  vec3 bgB = background(refractUV + vec2(-ca, 0.0));
  vec3 refracted = vec3(bgR.r, bgG.g, bgB.b);

  // Fresnel edge highlight
  vec3 fakeNormal = normalize(vec3(n * 120.0, 1.0));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  float fres = pow(1.0 - max(dot(fakeNormal, viewDir), 0.0), 4.0);

  // Rim light (white + accent)
  vec3 rim = fres * (vec3(1.0) * 0.22 + vec3(0.0, 0.86, 0.51) * 0.06);

  // Specular
  float spec = pow(max(dot(fakeNormal, normalize(vec3(-0.35, 0.25, 1.0))), 0.0), 80.0);
  vec3 specCol = spec * vec3(1.0) * 0.15;

  // Slight tint (neutral with accent lift)
  vec3 tint = mix(vec3(1.0), vec3(0.96, 1.0, 0.97), 0.18);

  vec3 color = refracted * tint + rim + specCol;

  // Alpha: transparent center, stronger on edges
  float alpha = 0.10 + fres * 0.14;

  gl_FragColor = vec4(color, alpha);
}
