'use client';

// Simple passthrough vertex shader for full-screen plane
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 1.0);
}
