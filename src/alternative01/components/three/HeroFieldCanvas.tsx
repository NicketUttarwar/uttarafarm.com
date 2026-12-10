import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  createBotanicalLeafGeo,
  createDetailedGingerHand,
  createDetailedTurmericCluster,
  createOrganicSoilMoundGeo,
  getFarmTextures,
} from "./farmGeometry";

/**
 * High-fidelity 3D Vidarbha farmland Hero scene:
 * - High-resolution ploughed black-cotton-soil (Regur) undulating ridges
 * - Sculpted high-polygon Turmeric & Ginger plant with veined arching leaves,
 *   curved nodal rhizomes, sliced golden turmeric cross-section, and flower bract
 * - Warm sunlit pollen motes & smooth pointer parallax
 */
export function HeroFieldCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 480);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      (container.clientWidth || 640) / (container.clientHeight || 480),
      0.1,
      100,
    );
    camera.position.set(0, 2.25, 7.4);
    camera.lookAt(0, 0.25, 0);

    // Rich 3-point + hemisphere studio sunlight
    const hemi = new THREE.HemisphereLight(0xfff8e7, 0x3b2e22, 1.05);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight(0xffe0a3, 1.9);
    sunLight.position.set(5, 8, 6);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x4ea874, 0.95);
    rimLight.position.set(-6, 3.5, -4);
    scene.add(rimLight);

    const textures = getFarmTextures();

    const geos: THREE.BufferGeometry[] = [];
    const mats: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geos.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      mats.push(m);
      return m;
    };

    // 1. High-resolution ploughed Vidarbha furrowed terrain (96 x 56 grid)
    const terrainGeo = trackGeo(new THREE.PlaneGeometry(16, 10, 96, 56));
    terrainGeo.rotateX(-Math.PI / 2.25);
    const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
    const baseY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const hill = Math.sin(x * 0.35) * 0.28 + Math.cos(z * 0.42) * 0.22;
      const furrow = Math.sin(z * 3.2) * 0.085;
      const y = hill + furrow;
      posAttr.setY(i, y);
      baseY[i] = y;
    }
    terrainGeo.computeVertexNormals();

    const terrainSurfaceMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x3f3226,
        roughness: 0.9,
        metalness: 0.03,
        transparent: true,
        opacity: 0.14,
      }),
    );
    const terrainSurface = new THREE.Mesh(terrainGeo, terrainSurfaceMat);
    terrainSurface.position.set(0, -1.65, -1.1);
    scene.add(terrainSurface);

    const terrainWireMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x1a4d2e,
        wireframe: true,
        transparent: true,
        opacity: 0.13,
      }),
    );
    const terrainWire = new THREE.Mesh(terrainGeo, terrainWireMat);
    terrainWire.position.copy(terrainSurface.position);
    terrainWire.position.y += 0.015;
    scene.add(terrainWire);

    // 2. High-polygon sculpted Turmeric & Ginger Plant centerpiece (right side)
    const plantGroup = new THREE.Group();
    plantGroup.position.set(2.35, 0.32, 0.4);
    scene.add(plantGroup);

    const soilMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x4b3828,
        bumpMap: textures.soilBump,
        bumpScale: 0.045,
        roughness: 0.92,
        metalness: 0.02,
      }),
    );
    const leafMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: textures.leafMap,
        roughness: 0.36,
        metalness: 0.04,
        side: THREE.DoubleSide,
      }),
    );
    const stemMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x246b42,
        roughness: 0.44,
        metalness: 0.04,
      }),
    );
    const bractMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xf7e1a0,
        roughness: 0.38,
        clearcoat: 0.2,
        side: THREE.DoubleSide,
      }),
    );

    // High-poly organic Vidarbha black-soil bed (48 segments)
    const moundGeo = trackGeo(createOrganicSoilMoundGeo(1.22, 1.38, 0.36));
    const mound = new THREE.Mesh(moundGeo, soilMat);
    mound.position.y = -0.58;
    plantGroup.add(mound);

    // Ultra-detailed multi-branched Ginger Hand (front-right) with rosy buds, glossy lemon-gold cut & rootlets
    const heroGinger = createDetailedGingerHand(trackGeo, trackMat, {
      withShoots: false,
      withRootlets: false,
      scale: 0.78,
    });
    heroGinger.position.set(0.32, -0.26, 0.48);
    heroGinger.rotation.set(0.14, -0.35, 0.08);
    plantGroup.add(heroGinger);

    // Vibrant multi-finger Turmeric Cluster (front-left) with glowing saffron-orange cut face
    const heroTurmeric = createDetailedTurmericCluster(trackGeo, trackMat, 0.76);
    heroTurmeric.position.set(-0.42, -0.3, 0.36);
    heroTurmeric.rotation.set(0.1, 0.55, -0.06);
    plantGroup.add(heroTurmeric);

    // Second young ginger hand nestled behind the stem
    const backGinger = createDetailedGingerHand(trackGeo, trackMat, {
      withShoots: false,
      withRootlets: false,
      scale: 0.64,
    });
    backGinger.position.set(-0.12, -0.3, -0.52);
    backGinger.rotation.set(0.08, 2.5, 0.05);
    plantGroup.add(backGinger);

    // Smooth tapered pseudostem (32 radial segments)
    const stemGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.15, 0.96, 32, 8));
    const stem = new THREE.Mesh(stemGeo, stemMat);
    stem.position.set(0, 0.08, 0);
    plantGroup.add(stem);

    // 7 High-poly veined arching turmeric leaves
    const leafGeo = trackGeo(createBotanicalLeafGeo(1.88, 0.56));
    const leavesGroup = new THREE.Group();
    leavesGroup.position.set(0, 0.26, 0);
    plantGroup.add(leavesGroup);

    const leafConfigs = [
      { rotY: 0.15, tiltX: 0.28, scale: 1.04 },
      { rotY: 1.05, tiltX: 0.36, scale: 0.94 },
      { rotY: 1.98, tiltX: 0.31, scale: 0.98 },
      { rotY: 2.92, tiltX: 0.39, scale: 0.88 },
      { rotY: 3.85, tiltX: 0.32, scale: 0.96 },
      { rotY: 4.82, tiltX: 0.37, scale: 0.9 },
      { rotY: 5.65, tiltX: 0.24, scale: 0.82 },
    ];
    leafConfigs.forEach(({ rotY, tiltX, scale }) => {
      const holder = new THREE.Group();
      holder.rotation.y = rotY;
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.rotation.x = tiltX;
      leaf.scale.setScalar(scale);
      holder.add(leaf);
      leavesGroup.add(holder);
    });

    // Sculpted layered Curcuma (turmeric) flower bract rosette in center
    const petalGeo = trackGeo(createBotanicalLeafGeo(0.46, 0.19));
    const bractGroup = new THREE.Group();
    bractGroup.position.set(0, 0.56, 0);
    for (let i = 0; i < 8; i++) {
      const h = new THREE.Group();
      h.rotation.y = (i / 8) * Math.PI * 2;
      const petal = new THREE.Mesh(petalGeo, bractMat);
      petal.rotation.x = 0.22 + (i % 2) * 0.14;
      petal.position.y = (i % 3) * 0.07;
      h.add(petal);
      bractGroup.add(h);
    }
    leavesGroup.add(bractGroup);

    // 3. Floating warm Vidarbha sunlight motes
    const particleCount = 110;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 13;
      pPositions[i * 3 + 1] = (Math.random() - 0.35) * 5.0;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    const pGeo = trackGeo(new THREE.BufferGeometry());
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = trackMat(
      new THREE.PointsMaterial({
        color: 0xe08e1b,
        size: 0.052,
        transparent: true,
        opacity: 0.62,
      }),
    );
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Pointer parallax
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetPointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const updateLayout = (w: number, h: number) => {
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (w < 768) {
        plantGroup.position.set(0, 0.8, -0.5);
        plantGroup.scale.setScalar(0.7);
      } else {
        plantGroup.position.set(2.35, 0.28, 0.35);
        plantGroup.scale.setScalar(1.02);
      }
    };
    updateLayout(container.clientWidth || 640, container.clientHeight || 480);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) updateLayout(width, height);
      }
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;

    const renderFrame = (elapsed: number) => {
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const z = posAttr.getZ(i);
        const wave = Math.sin(x * 0.4 + elapsed * 0.45) * 0.08 + Math.cos(z * 0.45 + elapsed * 0.35) * 0.06;
        posAttr.setY(i, baseY[i] + wave);
      }
      posAttr.needsUpdate = true;

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.04;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.04;

      camera.position.x = currentPointer.x * 0.42;
      camera.position.y = 2.25 - currentPointer.y * 0.22;
      camera.lookAt(0, 0.25, 0);

      plantGroup.rotation.y = elapsed * 0.26;
      leavesGroup.rotation.z = Math.sin(elapsed * 0.9) * 0.03;
      particles.rotation.y = elapsed * 0.03;

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderFrame(0.8);
    } else {
      const animate = () => {
        frameId = window.requestAnimationFrame(animate);
        if (!isVisible) return;
        renderFrame(clock.getElapsedTime());
      };
      animate();
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      io.disconnect();

      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
      aria-hidden="true"
    />
  );
}
