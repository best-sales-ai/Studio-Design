import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * World-Class Three.js WebGL Cinematic Hero Overlay.
 *
 * Implements:
 * 1. Interactive cursor-responsive luminous optical veil (floating 3D mesh with vertex wave kinematics)
 * 2. Subtle 35mm cinema dust & light motes (instanced particle field with depth bokeh)
 * 3. Anamorphic lens diffusion & warm-ivory optical dispersion
 * 4. Exponential damping for physically-weighted optical camera feel
 * 5. Full software-WebGL performance guard
 */
export const HeroWebGLOverlay: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    // 1. Detect software WebGL to maintain 60fps on all environments
    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.pointerEvents = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, 5.5);

    // 2. Optical Caustic Veil Mesh (curved ribbon plane)
    const veilGeo = new THREE.PlaneGeometry(8, 5, isSoftwareGl ? 16 : 32, isSoftwareGl ? 12 : 24);
    const veilUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uIntensity: { value: isSoftwareGl ? 0.35 : 0.65 },
    };

    const veilMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: veilUniforms,
      vertexShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec2 vUv;
        varying float vElevation;

        void main() {
          vUv = uv;
          vec3 pos = position;

          // Gentle fluid undulation
          float wave1 = sin(pos.x * 0.8 + uTime * 0.45 + uMouse.x * 1.2) * 0.22;
          float wave2 = cos(pos.y * 1.1 + uTime * 0.35 + uMouse.y * 1.2) * 0.18;
          pos.z += wave1 + wave2;

          vElevation = pos.z;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uIntensity;
        varying vec2 vUv;
        varying float vElevation;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        void main() {
          // Warm ivory to subtle umber gradient
          vec3 ivory = vec3(0.96, 0.94, 0.90);
          vec3 warmUmber = vec3(0.37, 0.27, 0.20);
          
          float centerDist = length(vUv - vec2(0.5, 0.5));
          float mouseDist = length(vUv - (uMouse * 0.5 + 0.5));

          // Soft cursor spotlight
          float spot = exp(-mouseDist * 3.2) * 0.22;
          
          // Anamorphic horizontal optical streak
          float streak = exp(-abs(vUv.y - (uMouse.y * 0.5 + 0.5)) * 14.0) * exp(-mouseDist * 1.5) * 0.12;

          // 35mm fine grain
          float grain = (hash(vUv * 620.0 + fract(uTime * 19.0)) - 0.5) * 0.035;

          // Corner vignette to keep typography razor-sharp
          float vignette = smoothstep(0.28, 0.92, centerDist) * 0.48;

          vec3 color = mix(ivory, warmUmber, clamp((vElevation + 0.2) * 1.5, 0.0, 1.0));
          color += grain;

          float alpha = clamp((spot + streak + (vignette * 0.85)) * uIntensity, 0.0, 0.48);
          gl_FragColor = vec4(color, alpha);
        }
      `,
    });

    const veilMesh = new THREE.Mesh(veilGeo, veilMat);
    veilMesh.position.set(0, 0, 0);
    scene.add(veilMesh);

    // 3. Ambient 3D Dust & Light Motes (Particles)
    const particleCount = isSoftwareGl ? 35 : 90;
    const particleGeo = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    const scaleArray = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      posArray[i * 3 + 0] = (Math.random() - 0.5) * 8;
      posArray[i * 3 + 1] = (Math.random() - 0.5) * 5;
      posArray[i * 3 + 2] = (Math.random() - 0.5) * 3 + 1;
      scaleArray[i] = Math.random() * 0.6 + 0.4;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particleGeo.setAttribute('aScale', new THREE.BufferAttribute(scaleArray, 1));

    // Circular soft particle shader
    const particleMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        uniform float uTime;
        attribute float aScale;
        varying float vAlpha;

        void main() {
          vec3 pos = position;
          // Very slow, natural floating motion
          pos.y += sin(uTime * 0.3 + pos.x) * 0.15;
          pos.x += cos(uTime * 0.2 + pos.y) * 0.1;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = (14.0 * aScale) / -mvPosition.z;
          vAlpha = smoothstep(3.5, 1.5, -mvPosition.z) * 0.32;
        }
      `,
      fragmentShader: `
        varying float vAlpha;

        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float strength = smoothstep(0.5, 0.0, dist) * vAlpha;
          // Soft warm ivory light mote
          gl_FragColor = vec4(0.96, 0.94, 0.88, strength);
        }
      `,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 4. Mouse Tracking with Silky Exponential Damping
    const mouseTarget = new THREE.Vector2(0, 0);
    const mouseCurrent = new THREE.Vector2(0, 0);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouseTarget.set(x, y);
    };

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Exponential damping
      mouseCurrent.lerp(mouseTarget, 0.05);

      veilUniforms.uTime.value = elapsed;
      veilUniforms.uMouse.value.copy(mouseCurrent);
      particleMat.uniforms.uTime.value = elapsed;

      // Subtle camera parallax
      camera.position.x = mouseCurrent.x * 0.18;
      camera.position.y = mouseCurrent.y * 0.12;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      veilGeo.dispose();
      veilMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2]"
    />
  );
};
