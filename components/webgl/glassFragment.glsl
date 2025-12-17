precision highp float;
varying vec2 vUv;

uniform float uTime;
uniform float uScroll;
uniform vec2 uResolution;
uniform float uActive;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  float a=hash(i), b=hash(i+vec2(1,0)), c=hash(i+vec2(0,1)), d=hash(i+vec2(1,1));
  vec2 u=f*f*(3.0-2.0*f);
  return mix(a,b,u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
}
vec2 gradNoise(vec2 p){
  // Noise disabled for stability (no flicker)
  return vec2(0.0);
}

vec3 background(vec2 uv){
  float g = smoothstep(0.0, 1.0, 1.0 - uv.y);
  vec3 col = mix(vec3(0.04,0.05,0.06), vec3(0.10,0.12,0.14), g);
  float beam = exp(-pow((uv.y-0.12)*5.5,2.0)) * 0.06;
  col += beam * vec3(0.10,0.12,0.14);
  return col;
}

void main(){
  vec2 uv = vUv;
  // Distortion removed for clean refraction
  vec2 normal = vec2(0.0);

  vec3 bgR = background(uv + normal*1.05 + vec2(0.001, 0.0));
  vec3 bgG = background(uv + normal);
  vec3 bgB = background(uv + normal*0.95 + vec2(-0.001, 0.0));
  vec3 refracted = vec3(bgR.r, bgG.g, bgB.b);

  vec3 nrm = normalize(vec3(normal * 80.0, 1.0));
  vec3 viewDir = vec3(0.0,0.0,1.0);
  float fres = pow(1.0 - max(dot(nrm, viewDir), 0.0), 5.0);

  vec3 rimCol = vec3(0.12) + vec3(0.0,0.86,0.51) * 0.16 * (1.0 + uActive*0.5); // accent rim + green glow
  vec3 rim = fres * rimCol;

  float spec = pow(max(dot(nrm, normalize(vec3(-0.3,0.35,1.0))), 0.0), 90.0);
  vec3 specCol = spec * vec3(0.12, 0.20, 0.16) * 0.9;

  vec3 tint = mix(vec3(1.0), vec3(0.96,1.0,0.97), 0.18);
  vec3 color = refracted * tint + rim + specCol;

  float alpha = 0.10 + fres * 0.12;
  gl_FragColor = vec4(color, alpha);
}




