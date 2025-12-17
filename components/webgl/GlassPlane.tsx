'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface GlassPlaneProps {
  scrollProgress: number;
  isActive: boolean;
}

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform vec2 uResolution;
  uniform float uActive;

  vec3 background(vec2 uv){
    float g = smoothstep(0.0, 1.0, 1.0 - uv.y);
    vec3 col = mix(vec3(0.04,0.05,0.06), vec3(0.10,0.12,0.14), g);
    return col;
  }

  void main(){
    vec2 uv = vUv;

    // Refraction minimale : léger offset statique (0.01 - 0.03)
    vec2 normal = vec2(0.018, -0.014);

    // Chromatic aberration subtile, sans animation
    vec3 bgR = background(uv + normal*1.05 + vec2(0.0006, 0.0));
    vec3 bgG = background(uv + normal);
    vec3 bgB = background(uv + normal*0.95 + vec2(-0.0006, 0.0));
    vec3 refracted = vec3(bgR.r, bgG.g, bgB.b);

    // Fake normal for fresnel/spec
    vec3 nrm = normalize(vec3(normal * 60.0, 1.0));
    vec3 viewDir = vec3(0.0,0.0,1.0);
    float fres = pow(1.0 - max(dot(nrm, viewDir), 0.0), 3.0) * 0.45;

    // Rim (subtil, monochrome)
    vec3 rimCol = vec3(0.16);
    vec3 rim = fres * rimCol * 0.65;

    // Specular très fin
    float spec = pow(max(dot(nrm, normalize(vec3(-0.3,0.35,1.0))), 0.0), 90.0);
    vec3 specCol = spec * vec3(0.10);

    vec3 tint = mix(vec3(1.0), vec3(0.96,1.0,0.97), 0.12);
    vec3 color = refracted * tint + rim + specCol;

    float alpha = 0.06 + fres * 0.08;
    gl_FragColor = vec4(color, alpha);
  }
`;

export default function GlassPlane({ scrollProgress, isActive }: GlassPlaneProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uResolution: { value: new THREE.Vector2(1, 1) },
      uActive: { value: 0 },
    },
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.NormalBlending,
    side: THREE.DoubleSide,
  }), []);

  const { viewport, size } = useThree();

  useEffect(() => {
    material.uniforms.uResolution.value.set(size.width, size.height);
  }, [material, size]);

  useEffect(() => {
    material.uniforms.uActive.value = isActive ? 1.0 : 0.0;
  }, [isActive, material]);

  // Fullscreen plane sized to viewport
  const planeW = viewport.width;
  const planeH = viewport.height;

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.renderOrder = -1; // sous le contenu
    }
  }, []);

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[planeW, planeH]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}
