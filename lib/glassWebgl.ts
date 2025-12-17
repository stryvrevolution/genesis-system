import * as THREE from 'three';

export interface GlassZones {
  headerRect: { x: number; y: number; w: number; h: number };
  fingerprintCircle: { cx: number; cy: number; r: number };
}

export class GlassWebGLEngine {
  private scene: THREE.Scene;
  private camera: THREE.OrthographicCamera;
  private renderer: THREE.WebGLRenderer;
  private material: THREE.ShaderMaterial;
  private mesh: THREE.Mesh;
  private animationId: number | null = null;
  private scrollProgress: number = 0;
  private zones: GlassZones = {
    headerRect: { x: 0, y: 0, w: 0, h: 0 },
    fingerprintCircle: { cx: 0, cy: 0, r: 0 },
  };

  constructor(canvas: HTMLCanvasElement) {
    // Scene setup
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);

    // Shader material
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uHeaderRect: { value: new THREE.Vector4(0, 0, 0, 0) },
        uFinger: { value: new THREE.Vector3(0, 0, 0) },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;

        uniform float uTime;
        uniform float uScroll;
        uniform vec2  uRes;

        uniform vec4 uHeaderRect;
        uniform vec3 uFinger;

        float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }
        
        float noise(vec2 p){
          vec2 i=floor(p), f=fract(p);
          float a=hash(i), b=hash(i+vec2(1,0)), c=hash(i+vec2(0,1)), d=hash(i+vec2(1,1));
          vec2 u=f*f*(3.0-2.0*f);
          return mix(a,b,u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
        }

        float sdRoundRect(vec2 p, vec2 b, float r){
          vec2 q = abs(p)-b;
          return length(max(q,0.0)) + min(max(q.x,q.y),0.0) - r;
        }
        
        float sdCircle(vec2 p, float r){ return length(p)-r; }

        vec3 background(vec2 uv){
        float g = smoothstep(0.0, 1.0, uv.y);
        vec3 col = mix(vec3(0.02,0.03,0.04), vec3(0.04,0.05,0.06), g);

        float beam = exp(-pow((uv.y-0.12)*6.0,2.0)) * 0.08;
        col += beam * vec3(0.10,0.12,0.14);
        return col;
        }

      vec2 gradNoise(vec2 uv){
        return vec2(0.0);
      }

        void main(){
          vec2 uv = vUv;
          vec2 px = vec2(uv.x * uRes.x, (1.0 - uv.y) * uRes.y);

          vec2 hCenter = uHeaderRect.xy + 0.5*uHeaderRect.zw;
          vec2 hp = px - hCenter;
          float h = sdRoundRect(hp, 0.5*uHeaderRect.zw - vec2(18.0), 18.0);

          vec2 fp = px - uFinger.xy;
          float c = sdCircle(fp, uFinger.z);

          float maskH = 1.0 - smoothstep(-2.0, 3.0, h);
          float maskC = 1.0 - smoothstep(-2.0, 3.0, c);
          float mask = max(maskH, maskC);

          if(mask < 0.001){
            discard;
          }

          vec2 g = vec2(0.0);
          float strength = 0.0;
          vec2 refr = g * strength;

          vec3 bgR = background(uv + refr*1.10 + vec2( 0.001, 0.0));
          vec3 bgG = background(uv + refr*1.00);
          vec3 bgB = background(uv + refr*0.90 + vec2(-0.001, 0.0));
          vec3 refrCol = vec3(bgR.r, bgG.g, bgB.b);

          vec3 nrm = normalize(vec3(refr*140.0, 1.0));
          vec3 viewDir = vec3(0.0,0.0,1.0);
          float fres = pow(1.0 - max(dot(nrm, viewDir), 0.0), 3.2);

          float isActive = step(0.98, uScroll);
          vec3 rimAccent = vec3(1.0); // neutral white
          vec3 rim = fres * (vec3(1.0) * 0.16 + rimAccent * 0.04 * (1.0 + isActive*0.4));

          float spec = pow(max(dot(nrm, normalize(vec3(-0.35, 0.25, 1.0))), 0.0), 96.0);
          vec3 specCol = spec * vec3(1.0) * 0.12 + spec * vec3(0.16,0.16,0.18) * 0.06;

          vec3 glassTint = mix(vec3(1.0), vec3(0.95,0.95,0.98), 0.14);

          vec3 col = refrCol * glassTint + rim + specCol;

          float alpha = 0.12 + mask*0.18;
          alpha += fres * 0.08;

          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    // Fullscreen quad
    const geometry = new THREE.PlaneGeometry(2, 2);
    this.mesh = new THREE.Mesh(geometry, this.material);
    this.scene.add(this.mesh);

    // Handle resize
    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
  }

  private handleResize(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.camera.left = -width / 2;
    this.camera.right = width / 2;
    this.camera.top = height / 2;
    this.camera.bottom = -height / 2;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);

    if (this.material.uniforms.uRes) {
      this.material.uniforms.uRes.value.set(width, height);
    }
  }

  public updateZones(zones: GlassZones): void {
    this.zones = zones;
    if (this.material.uniforms.uHeaderRect) {
      this.material.uniforms.uHeaderRect.value.set(
        zones.headerRect.x,
        zones.headerRect.y,
        zones.headerRect.w,
        zones.headerRect.h
      );
    }
    if (this.material.uniforms.uFinger) {
      this.material.uniforms.uFinger.value.set(
        zones.fingerprintCircle.cx,
        zones.fingerprintCircle.cy,
        zones.fingerprintCircle.r
      );
    }
  }

  public setScrollProgress(progress: number): void {
    this.scrollProgress = progress;
    if (this.material.uniforms.uScroll) {
      this.material.uniforms.uScroll.value = progress;
    }
  }

  public start(): void {
    const animate = (time: number) => {
      this.animationId = requestAnimationFrame(animate);

      if (this.material.uniforms.uTime) {
        this.material.uniforms.uTime.value = time * 0.001;
      }

      this.renderer.render(this.scene, this.camera);
    };
    animate(0);
  }

  public stop(): void {
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  public dispose(): void {
    this.stop();
    this.material.dispose();
    this.mesh.geometry.dispose();
    this.renderer.dispose();
    window.removeEventListener('resize', () => this.handleResize());
  }
}




