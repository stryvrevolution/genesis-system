'use client';

import * as THREE from 'three';

export class LiquidGlassMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uNormalStrength: { value: 0.01 },
        uFresnelPower: { value: 4.0 },
        uFresnelIntensity: { value: 0.3 },
        uSpecularIntensity: { value: 0.15 },
        uChromaticAberration: { value: 0.0005 },
        uActive: { value: 0.0 }, // 0 or 1 for activation
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorldPosition;
        varying vec3 vNormal;
        varying vec3 vViewDirection;
        
        void main() {
          vUv = uv;
          vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;
          vNormal = normalize(normalMatrix * normal);
          
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vViewDirection = normalize(cameraPosition - worldPosition.xyz);
          
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        
        uniform float uTime;
        uniform float uScroll;
        uniform vec2 uResolution;
        uniform float uNormalStrength;
        uniform float uFresnelPower;
        uniform float uFresnelIntensity;
        uniform float uSpecularIntensity;
        uniform float uChromaticAberration;
        uniform float uActive;
        
        varying vec2 vUv;
        varying vec3 vWorldPosition;
        varying vec3 vNormal;
        varying vec3 vViewDirection;
        
        // Noise disabled for clean, stable edges
        float hash(vec2 p) { return 0.0; }
        float noise(vec2 p) { return 0.0; }
        vec2 gradNoise(vec2 p) { return vec2(0.0); }
        
        // Background color (matches CSS background)
        vec3 getBackground(vec2 uv) {
          float gradient = smoothstep(0.0, 1.0, 1.0 - uv.y);
          vec3 col = mix(vec3(0.04, 0.05, 0.06), vec3(0.11, 0.13, 0.16), gradient);
          
          // Subtle directional light band
          float beam = exp(-pow((uv.y - 0.12) * 6.0, 2.0)) * 0.08;
          col += beam * vec3(0.10, 0.12, 0.14);
          
          return col;
        }
        
        void main() {
          vec2 uv = vUv;
          
          // Distortion removed for clean glass
          vec2 normalOffset = vec2(0.0);
          
          // Chromatic aberration (very subtle)
          vec3 bgR = getBackground(uv + vec2(uChromaticAberration, 0.0));
          vec3 bgG = getBackground(uv);
          vec3 bgB = getBackground(uv + vec2(-uChromaticAberration, 0.0));
          vec3 refracted = vec3(bgR.r, bgG.g, bgB.b);
          
          // Fake normal for fresnel
          vec3 fakeNormal = normalize(vec3(normalOffset * 20.0, 1.0));
          
          // Fresnel (edge highlight)
          float fresnel = pow(1.0 - max(dot(fakeNormal, vViewDirection), 0.0), uFresnelPower * 1.3);
          
          // Rim highlight (monochrome, sans accent)
          vec3 rimColor = vec3(1.0) * 0.18;
          vec3 rim = fresnel * rimColor * uFresnelIntensity;
          
          // Specular highlight (subtle)
          vec3 lightDir = normalize(vec3(-0.3, 0.4, 1.0));
          float spec = pow(max(dot(fakeNormal, lightDir), 0.0), 90.0);
          vec3 specular = spec * vec3(0.12, 0.16, 0.14) * uSpecularIntensity;
          
          // Glass tint (very subtle, neutre)
          vec3 glassTint = mix(vec3(1.0), vec3(0.95, 1.0, 0.97), 0.15);
          
          // Final color
          vec3 finalColor = refracted * glassTint + rim + specular;
          
          // Alpha: transparent center, more opaque at edges
          float alpha = 0.06 + fresnel * 0.10;
          
          gl_FragColor = vec4(finalColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
  }

  updateTime(time: number) {
    if (this.uniforms.uTime) {
      this.uniforms.uTime.value = time;
    }
  }

  updateScroll(scroll: number) {
    if (this.uniforms.uScroll) {
      this.uniforms.uScroll.value = scroll;
    }
  }

  updateActive(active: boolean) {
    if (this.uniforms.uActive) {
      this.uniforms.uActive.value = active ? 1.0 : 0.0;
    }
  }
}




