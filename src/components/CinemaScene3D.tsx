import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface CinemaScene3DProps {
  className?: string;
}

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

export const CinemaScene3D: React.FC<CinemaScene3DProps> = ({ className = '' }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const scrollTargetRef = useRef<number>(0);
  const pointerTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detect software WebGL via renderer string only (never UA)
    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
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

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.055);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(0, 0.35, 8.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Mandatory Studio Environment Reflections (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Handle WebGL context loss safely
    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    // Balanced 3-point warm/cool/crimson cinema lighting rig
    const hemiLight = new THREE.HemisphereLight(0xf3f4f6, 0x1a0808, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffdfb0, 2.6);
    keyLight.position.set(5, 6, 7);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const crimsonRimLight = new THREE.PointLight(0xb22222, 16, 22, 1.4);
    crimsonRimLight.position.set(-4.6, -2.1, 2.2);
    scene.add(crimsonRimLight);

    const goldFillLight = new THREE.PointLight(0xd4af37, 14, 22, 1.5);
    goldFillLight.position.set(4.5, 2.5, 3.0);
    scene.add(goldFillLight);

    // --- Procedural Brushed Metal Texture (linear roughness variation) ---
    const brushCanvas = document.createElement('canvas');
    brushCanvas.width = 256;
    brushCanvas.height = 64;
    const bCtx = brushCanvas.getContext('2d');
    if (bCtx) {
      bCtx.fillStyle = '#888888';
      bCtx.fillRect(0, 0, 256, 64);
      for (let i = 0; i < 64; i++) {
        const shade = 100 + Math.floor(Math.sin(i * 1.7) * 28 + Math.random() * 26);
        bCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
        bCtx.fillRect(0, i, 256, 1);
      }
    }
    const brushedRoughTex = new THREE.CanvasTexture(brushCanvas);
    brushedRoughTex.wrapS = THREE.RepeatWrapping;
    brushedRoughTex.wrapT = THREE.RepeatWrapping;
    brushedRoughTex.repeat.set(3, 1);
    brushedRoughTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    // --- Composite Materials (varied roughness >= 0.25 between adjacent parts) ---
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b0c,
      metalness: 0.3,
      roughness: 0.62,
    });

    const brushedGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4af37,
      metalness: 0.96,
      roughness: 0.22,
      roughnessMap: brushedRoughTex,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
    });

    const polishedGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1d36b,
      metalness: 1.0,
      roughness: 0.14,
      clearcoat: 0.7,
    });

    const crimsonAccentMat = new THREE.MeshStandardMaterial({
      color: 0xb22222,
      emissive: 0x6b0b0b,
      emissiveIntensity: 0.95,
      metalness: 0.5,
      roughness: 0.3,
    });

    const platinumEdgeMat = new THREE.MeshStandardMaterial({
      color: 0xf0f0f0,
      metalness: 0.92,
      roughness: 0.18,
    });

    const lensGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xfff8e7,
      metalness: 0.0,
      roughness: 0.04,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.3 : 1.0,
      ior: 1.58,
      thickness: 0.9,
      attenuationColor: new THREE.Color(0xd4af37),
      attenuationDistance: 4.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      depthWrite: false,
    });

    const crimsonCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0xb22222,
      emissive: 0x450505,
      emissiveIntensity: 0.75,
      metalness: 0.18,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    // Track resources for clean disposal
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [
      obsidianMat,
      brushedGoldMat,
      polishedGoldMat,
      crimsonAccentMat,
      platinumEdgeMat,
      lensGlassMat,
      crimsonCoreMat,
    ];

    // --- Hero Assembly: Sculptural 3D Anamorphic Cinema Optics ---
    const heroGroup = new THREE.Group();
    scene.add(heroGroup);

    // 1. Stepped matte obsidian lens barrel (LatheGeometry)
    const lathePoints = [
      new THREE.Vector2(1.18, -1.05),
      new THREE.Vector2(1.48, -1.05),
      new THREE.Vector2(1.54, -0.78),
      new THREE.Vector2(1.46, -0.58),
      new THREE.Vector2(1.66, -0.35),
      new THREE.Vector2(1.74, 0.25),
      new THREE.Vector2(1.62, 0.65),
      new THREE.Vector2(1.78, 0.78),
      new THREE.Vector2(1.78, 1.02),
      new THREE.Vector2(1.36, 1.02),
      new THREE.Vector2(1.24, 0.75),
      new THREE.Vector2(1.18, -1.05),
    ];
    const barrelGeo = new THREE.LatheGeometry(lathePoints, 48);
    barrelGeo.rotateX(Math.PI / 2);
    geometries.push(barrelGeo);
    const barrelMesh = new THREE.Mesh(barrelGeo, obsidianMat);
    barrelMesh.castShadow = !isSoftwareGl;
    barrelMesh.receiveShadow = !isSoftwareGl;
    heroGroup.add(barrelMesh);

    // 2. Primary brushed gold focus collar
    const goldRingGeo = new THREE.TorusGeometry(1.74, 0.085, 20, 64);
    geometries.push(goldRingGeo);
    const goldFocusRing = new THREE.Mesh(goldRingGeo, brushedGoldMat);
    goldFocusRing.position.z = 0.08;
    heroGroup.add(goldFocusRing);

    // 3. Instanced knurled gold grip ridges around barrel
    const ridgeCount = 44;
    const ridgeGeo = new THREE.BoxGeometry(0.055, 0.085, 0.36);
    geometries.push(ridgeGeo);
    const knurlMesh = new THREE.InstancedMesh(ridgeGeo, polishedGoldMat, ridgeCount);
    for (let i = 0; i < ridgeCount; i++) {
      const angle = (i / ridgeCount) * Math.PI * 2;
      _dummy.position.set(Math.cos(angle) * 1.73, Math.sin(angle) * 1.73, -0.02);
      _dummy.rotation.set(0, 0, angle);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      knurlMesh.setMatrixAt(i, _dummy.matrix);
    }
    knurlMesh.instanceMatrix.needsUpdate = true;
    knurlMesh.computeBoundingSphere();
    heroGroup.add(knurlMesh);

    // 4. Crimson red cinema tally ring & rear marker
    const tallyRingGeo = new THREE.TorusGeometry(1.56, 0.036, 16, 64);
    geometries.push(tallyRingGeo);
    const tallyRing = new THREE.Mesh(tallyRingGeo, crimsonAccentMat);
    tallyRing.position.z = 0.64;
    heroGroup.add(tallyRing);

    // 5. Platinum-white thin precision bezel trim
    const trimGeo = new THREE.TorusGeometry(1.42, 0.02, 12, 64);
    geometries.push(trimGeo);
    const frontTrim = new THREE.Mesh(trimGeo, platinumEdgeMat);
    frontTrim.position.z = 1.02;
    heroGroup.add(frontTrim);

    // 6. Articulated 8-blade gold aperture iris inside barrel
    const irisGroup = new THREE.Group();
    irisGroup.position.z = 0.25;
    heroGroup.add(irisGroup);

    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.quadraticCurveTo(0.45, 0.12, 0.88, 0.56);
    bladeShape.lineTo(0.55, 0.92);
    bladeShape.quadraticCurveTo(0.05, 0.52, -0.1, 0.08);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.028,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    geometries.push(bladeGeo);

    const bladePivots: THREE.Group[] = [];
    const bladeCount = 8;
    for (let i = 0; i < bladeCount; i++) {
      const holder = new THREE.Group();
      const angle = (i / bladeCount) * Math.PI * 2;
      holder.rotation.z = angle;

      const pivot = new THREE.Group();
      pivot.position.set(0.76, 0.36, 0);
      const blade = new THREE.Mesh(bladeGeo, i % 2 === 0 ? brushedGoldMat : obsidianMat);
      blade.position.set(-0.28, -0.25, 0);
      pivot.add(blade);
      holder.add(pivot);
      irisGroup.add(holder);
      bladePivots.push(pivot);
    }

    // 7. Optical front curved glass element
    const glassGeo = new THREE.SphereGeometry(1.36, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.36);
    glassGeo.rotateX(Math.PI / 2);
    geometries.push(glassGeo);
    const lensGlass = new THREE.Mesh(glassGeo, lensGlassMat);
    lensGlass.position.z = -0.35;
    lensGlass.renderOrder = 3;
    heroGroup.add(lensGlass);

    // 8. Faceted crimson prism core floating inside lens cavity
    const prismGeo = new THREE.OctahedronGeometry(0.46, 0);
    geometries.push(prismGeo);
    const prismCore = new THREE.Mesh(prismGeo, crimsonCoreMat);
    prismCore.position.z = -0.22;
    heroGroup.add(prismCore);

    // 9. Sculptural orbiting gimbal arcs (gold & crisp white)
    const gimbalOuterGeo = new THREE.TorusGeometry(2.58, 0.022, 12, 96, Math.PI * 1.45);
    geometries.push(gimbalOuterGeo);
    const gimbalOuter = new THREE.Mesh(gimbalOuterGeo, polishedGoldMat);
    gimbalOuter.rotation.set(0.55, 0.3, 0.4);
    heroGroup.add(gimbalOuter);

    const gimbalInnerGeo = new THREE.TorusGeometry(2.26, 0.014, 12, 84, Math.PI * 1.2);
    geometries.push(gimbalInnerGeo);
    const gimbalInner = new THREE.Mesh(gimbalInnerGeo, platinumEdgeMat);
    gimbalInner.rotation.set(-0.48, 0.65, 1.1);
    heroGroup.add(gimbalInner);

    const gimbalRedGeo = new THREE.TorusGeometry(2.9, 0.012, 12, 96, Math.PI * 0.65);
    geometries.push(gimbalRedGeo);
    const gimbalRed = new THREE.Mesh(gimbalRedGeo, crimsonAccentMat);
    gimbalRed.rotation.set(1.1, -0.35, -0.6);
    heroGroup.add(gimbalRed);

    // 9b. Neural Geodesic AI Lattice Cage + Instanced Synaptic Nodes
    const latticeBaseGeo = new THREE.IcosahedronGeometry(2.12, 1);
    const latticeWireGeo = new THREE.WireframeGeometry(latticeBaseGeo);
    geometries.push(latticeBaseGeo, latticeWireGeo);
    const latticeMat = new THREE.LineBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    materials.push(latticeMat);
    const neuralLattice = new THREE.LineSegments(latticeWireGeo, latticeMat);
    heroGroup.add(neuralLattice);

    // Unique node vertices from icosahedron for glowing gold/crimson AI nodes
    const nodePosAttr = latticeBaseGeo.getAttribute('position');
    const seenNodes = new Set<string>();
    const uniqueNodePts: THREE.Vector3[] = [];
    for (let i = 0; i < nodePosAttr.count; i++) {
      const vx = nodePosAttr.getX(i);
      const vy = nodePosAttr.getY(i);
      const vz = nodePosAttr.getZ(i);
      const key = `${vx.toFixed(2)},${vy.toFixed(2)},${vz.toFixed(2)}`;
      if (!seenNodes.has(key)) {
        seenNodes.add(key);
        uniqueNodePts.push(new THREE.Vector3(vx, vy, vz));
      }
    }
    const nodeGeo = new THREE.OctahedronGeometry(0.048, 0);
    geometries.push(nodeGeo);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    materials.push(nodeMat);
    const neuralNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, uniqueNodePts.length);
    uniqueNodePts.forEach((pt, idx) => {
      _dummy.position.copy(pt);
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.setScalar(idx % 5 === 0 ? 1.45 : 0.85);
      _dummy.updateMatrix();
      neuralNodes.setMatrixAt(idx, _dummy.matrix);
      _color.setHex(idx % 5 === 0 ? 0xe03a3a : idx % 2 === 0 ? 0xd4af37 : 0xfafafa);
      neuralNodes.setColorAt(idx, _color);
    });
    neuralNodes.instanceMatrix.needsUpdate = true;
    if (neuralNodes.instanceColor) neuralNodes.instanceColor.needsUpdate = true;
    neuralNodes.computeBoundingSphere();
    neuralLattice.add(neuralNodes);

    // 9c. Subtle Volumetric Cinema Projection Beam radiating forward from the lens
    const beamGeo = new THREE.ConeGeometry(2.35, 5.4, 32, 1, true);
    beamGeo.translate(0, -2.7, 0);
    beamGeo.rotateX(-Math.PI / 2);
    geometries.push(beamGeo);
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      transparent: true,
      opacity: 0.045,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    materials.push(beamMat);
    const projectionBeam = new THREE.Mesh(beamGeo, beamMat);
    projectionBeam.position.z = 0.95;
    projectionBeam.renderOrder = 1;
    heroGroup.add(projectionBeam);

    // 10. Instanced cinematic dust motes (gold, white, crimson sparks)
    const moteCount = 120;
    const moteGeo = new THREE.OctahedronGeometry(0.035, 0);
    geometries.push(moteGeo);
    const moteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    materials.push(moteMat);
    const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    const moteData: { x: number; y: number; z: number; speed: number; phase: number; scale: number }[] = [];

    for (let i = 0; i < moteCount; i++) {
      const x = (Math.random() - 0.5) * 14;
      const y = (Math.random() - 0.5) * 8.5;
      const z = (Math.random() - 0.5) * 6 - 1.5;
      const scale = 0.45 + Math.random() * 1.1;
      moteData.push({
        x,
        y,
        z,
        speed: 0.2 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        scale,
      });

      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      motes.setMatrixAt(i, _dummy.matrix);

      if (i % 5 === 0) _color.setHex(0xd63636); // crimson spark
      else if (i % 2 === 0) _color.setHex(0xd4af37); // gold dust
      else _color.setHex(0xfafafa); // pure white glint
      motes.setColorAt(i, _color);
    }
    motes.instanceMatrix.needsUpdate = true;
    if (motes.instanceColor) motes.instanceColor.needsUpdate = true;
    motes.computeBoundingSphere();
    motes.frustumCulled = false;
    scene.add(motes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Offset slightly to the left on RTL desktop hero so text sits crisply right
    const updateHeroOffset = () => {
      const isWide = container.clientWidth >= 1024;
      heroGroup.position.x = isWide ? -1.9 : 0;
      heroGroup.position.y = isWide ? 0.05 : -0.15;
      const baseScale = isWide ? 1.02 : 0.72;
      heroGroup.scale.setScalar(baseScale);
    };
    updateHeroOffset();

    // Listeners: scroll progress & pointer parallax
    const handleScroll = () => {
      const maxScroll = Math.max(window.innerHeight * 1.6, 1);
      scrollTargetRef.current = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1.4);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handlePointerMove = (e: PointerEvent) => {
      pointerTargetRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerTargetRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      updateHeroOffset();
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop with software WebGL pacing via afterDraw
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let smoothScroll = 0;
    let smoothPx = 0;
    let smoothPy = 0;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      // Exponential damping for scroll & pointer
      smoothScroll = THREE.MathUtils.damp(smoothScroll, scrollTargetRef.current, 4.5, dt);
      smoothPx = THREE.MathUtils.damp(smoothPx, pointerTargetRef.current.x, 3.8, dt);
      smoothPy = THREE.MathUtils.damp(smoothPy, pointerTargetRef.current.y, 3.8, dt);

      // Scroll-choreographed 3D cinema barrel rotation & zoom
      heroGroup.rotation.y =
        0.38 + smoothPx * 0.28 + smoothScroll * 1.15 + Math.sin(elapsed * 0.32) * 0.08;
      heroGroup.rotation.x =
        -0.08 + smoothPy * 0.16 - smoothScroll * 0.42 + Math.cos(elapsed * 0.26) * 0.05;
      heroGroup.rotation.z = smoothScroll * 0.25;

      camera.position.z = 8.8 - smoothScroll * 2.2;
      camera.position.y = 0.35 - smoothScroll * 0.35;

      // Aperture iris opens smoothly on scroll
      const irisAngle = 0.12 + smoothScroll * 0.48 + Math.sin(elapsed * 0.7) * 0.04;
      for (let i = 0; i < bladePivots.length; i++) {
        bladePivots[i].rotation.z = -irisAngle;
      }

      // Core prism & gimbal arcs orbit
      prismCore.rotation.y = elapsed * 0.65 + smoothScroll * 2.4;
      prismCore.rotation.x = elapsed * 0.42;

      gimbalOuter.rotation.z = 0.4 + elapsed * 0.18 + smoothScroll * 0.9;
      gimbalInner.rotation.y = 0.65 - elapsed * 0.22 - smoothScroll * 1.2;
      gimbalRed.rotation.x = 1.1 + elapsed * 0.14 + smoothScroll * 0.7;

      // Neural AI lattice breathes and orbits gently in counter-rotation
      neuralLattice.rotation.y = -elapsed * 0.14 + smoothScroll * 0.65;
      neuralLattice.rotation.x = Math.sin(elapsed * 0.22) * 0.18 + smoothScroll * 0.3;
      const latticeScale = 1 + Math.sin(elapsed * 0.9) * 0.025 + smoothScroll * 0.18;
      neuralLattice.scale.setScalar(latticeScale);
      projectionBeam.rotation.z = elapsed * 0.12;
      beamMat.opacity = 0.035 + Math.sin(elapsed * 1.1) * 0.012 + Math.min(smoothScroll * 0.03, 0.03);

      // Dust motes drift gently
      if (!prefersReducedMotion) {
        for (let i = 0; i < moteCount; i++) {
          const m = moteData[i];
          const py = m.y + Math.sin(elapsed * m.speed + m.phase) * 0.38 + smoothScroll * 1.1;
          const px = m.x + Math.cos(elapsed * m.speed * 0.6 + m.phase) * 0.18;
          _dummy.position.set(px, py, m.z);
          _dummy.rotation.set(elapsed * 0.4 + m.phase, elapsed * 0.3, 0);
          _dummy.scale.setScalar(m.scale);
          _dummy.updateMatrix();
          motes.setMatrixAt(i, _dummy.matrix);
        }
        motes.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      brushedRoughTex.dispose();
      envTarget.texture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
};
