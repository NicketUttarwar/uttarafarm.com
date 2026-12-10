import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  createBotanicalLeafGeo,
  createDetailedGingerHand,
  createDetailedTurmericCluster,
  getFarmTextures,
} from "./farmGeometry";

type HowWeWorkOrbit3DProps = {
  activeStep: number;
  onSelectStep: (index: number) => void;
};

/**
 * Interactive 3D Farmer Success Story Diorama on a 3x3 (9-plot) Vidarbha farmland grid.
 * Tells a progressive visual story as the user clicks through Steps 1 -> 5:
 *   Step 1: 1 of 9 plots (1x1) prepared with dark furrows, hoe & Warkem soil-test vials
 *   Step 2: 1x1 plot planted with detailed turmeric & ginger rhizomes + tender shoots
 *   Step 3: 1x1 plot in full lush harvest with woven basket brimming with rhizomes
 *   Step 4: Market returns — ascending golden coin stacks, currency bundles & upward growth arrow
 *   Step 5: Expanded to 4 of 9 plots (2x2) with drip irrigation, lush shoots & rising sun —
 *           signifying 4x growth with 5 remaining plots showing even more room to grow.
 */
export function HowWeWorkOrbit3D({ activeStep }: HowWeWorkOrbit3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeStepRef = useRef(activeStep);

  useEffect(() => {
    activeStepRef.current = activeStep;
  }, [activeStep]);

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
    renderer.setSize(container.clientWidth || 520, container.clientHeight || 380);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 520) / Math.max(container.clientHeight || 380, 1),
      0.1,
      50,
    );
    camera.position.set(0, 3.6, 5.2);
    camera.lookAt(0, -0.1, 0);

    const hemi = new THREE.HemisphereLight(0xfff8e7, 0x3b2e22, 1.05);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffe1a8, 1.85);
    sun.position.set(4.5, 6.5, 5);
    scene.add(sun);

    const rim = new THREE.DirectionalLight(0x4ea874, 0.85);
    rim.position.set(-5, 2.5, -4);
    scene.add(rim);

    const textures = getFarmTextures();
    const extraGeos: THREE.BufferGeometry[] = [];
    const extraMats: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      extraGeos.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      extraMats.push(m);
      return m;
    };

    const diorama = new THREE.Group();
    scene.add(diorama);

    // Shared materials
    const landBaseMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc8b48e,
        bumpMap: textures.soilBump,
        bumpScale: 0.03,
        roughness: 0.94,
      }),
    );
    const fallowPlotMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd6c39c,
        bumpMap: textures.soilBump,
        bumpScale: 0.025,
        roughness: 0.92,
      }),
    );
    const activeSoilMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x4b3422,
        bumpMap: textures.soilBump,
        bumpScale: 0.045,
        roughness: 0.9,
      }),
    );
    const loamMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x6b472b,
        bumpMap: textures.soilBump,
        bumpScale: 0.04,
        roughness: 0.88,
      }),
    );
    const woodMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x734a26, roughness: 0.84, metalness: 0.05 }),
    );
    const ironMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x3b3f42, roughness: 0.45, metalness: 0.78 }),
    );
    const goldMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xf0b429,
        roughness: 0.22,
        metalness: 0.78,
        clearcoat: 0.4,
      }),
    );
    const waterLineMat = trackMat(
      new THREE.MeshPhysicalMaterial({ color: 0x3ba3c4, roughness: 0.15, clearcoat: 0.85 }),
    );
    const basketMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: textures.basketMap,
        roughness: 0.82,
        side: THREE.DoubleSide,
      }),
    );
    const leafGeo = trackGeo(createBotanicalLeafGeo(0.92, 0.28));
    const leafMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: textures.leafMap,
        roughness: 0.36,
        side: THREE.DoubleSide,
      }),
    );

    // ── Base Farmland Slab + 3x3 (9-plot) Grid ──
    const baseSlab = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(4.05, 0.26, 4.05)),
      landBaseMat,
    );
    baseSlab.position.y = -0.34;
    diorama.add(baseSlab);

    // 3x3 plots: col in [0, 1, 2] (left -> right), row in [0, 1, 2] (front -> back)
    // Plot (0,0) is front-left (1x1 starter plot); plots (0,0), (1,0), (0,1), (1,1) form the 2x2 expanded farm!
    const plotSize = 1.12;
    const spacing = 1.26;
    const plotGeo = trackGeo(new THREE.BoxGeometry(plotSize, 0.12, plotSize));
    const plotMeshes: { mesh: THREE.Mesh; col: number; row: number }[] = [];

    const getPlotPos = (col: number, row: number): [number, number] => [
      (col - 1) * spacing,
      (1 - row) * spacing, // row 0 is front (+z), row 2 is back (-z)
    ];

    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const [px, pz] = getPlotPos(col, row);
        const mesh = new THREE.Mesh(plotGeo, fallowPlotMat);
        mesh.position.set(px, -0.16, pz);
        diorama.add(mesh);
        plotMeshes.push({ mesh, col, row });
      }
    }

    // Coordinates of the starter 1x1 plot (front-left: col 0, row 0)
    const [p0x, p0z] = getPlotPos(0, 0);

    // Helper to add ploughed soil furrows on any plot
    const furrowGeo = trackGeo(new THREE.CapsuleGeometry(0.045, 0.88, 6, 12));
    const addFurrowsTo = (parent: THREE.Group, cx: number, cz: number, withDrip = false) => {
      [-0.36, -0.12, 0.12, 0.36].forEach((zOff, idx) => {
        const f = new THREE.Mesh(furrowGeo, loamMat);
        f.rotation.z = Math.PI / 2;
        f.position.set(cx, -0.07, cz + zOff);
        parent.add(f);
        if (withDrip && idx % 2 === 1) {
          const drip = new THREE.Mesh(
            trackGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.96, 8)),
            waterLineMat,
          );
          drip.rotation.z = Math.PI / 2;
          drip.position.set(cx, -0.03, cz + zOff + 0.12);
          parent.add(drip);
        }
      });
    };

    // ── 5 Progressive Storytelling Stage Layers ──
    const stageGroups: THREE.Group[] = [];

    // STAGE 0 (Step 1): 1x1 Soil & Ground Preparation (1 of 9 plots)
    const s0 = new THREE.Group();
    addFurrowsTo(s0, p0x, p0z, false);

    // Traditional wooden-handled iron hoe working the 1x1 plot
    const hoe = new THREE.Group();
    const handle = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.026, 0.03, 0.92, 12)), woodMat);
    handle.position.y = 0.36;
    const blade = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.18, 0.035)), ironMat);
    blade.position.set(0, -0.04, 0.035);
    blade.rotation.x = 0.25;
    hoe.add(handle, blade);
    hoe.position.set(p0x - 0.18, 0.02, p0z + 0.08);
    hoe.rotation.set(0.18, 0.4, -0.34);
    s0.add(hoe);

    // 3 Warkem NPK / pH soil-test vials on the corner of the 1x1 plot
    [0xc45c26, 0x2d7a4f, 0xe6a122].forEach((hex, idx) => {
      const vMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: hex,
          roughness: 0.15,
          clearcoat: 0.9,
          transparent: true,
          opacity: 0.92,
        }),
      );
      const vial = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 0.3, 14)), vMat);
      vial.position.set(p0x + 0.22 + idx * 0.11, 0.08, p0z - 0.28 + idx * 0.1);
      s0.add(vial);
    });
    diorama.add(s0);
    stageGroups.push(s0);

    // STAGE 1 (Step 2): 1x1 Planted with Detailed Ginger & Turmeric Rhizomes + Tender Shoots
    const s1 = new THREE.Group();
    addFurrowsTo(s1, p0x, p0z, false);

    const g1 = createDetailedGingerHand(trackGeo, trackMat, {
      withShoots: true,
      withRootlets: false,
      scale: 0.48,
    });
    g1.position.set(p0x + 0.18, 0.04, p0z + 0.18);
    g1.rotation.set(0.1, -0.4, 0.06);
    s1.add(g1);

    const t1 = createDetailedTurmericCluster(trackGeo, trackMat, 0.46);
    t1.position.set(p0x - 0.2, 0.02, p0z - 0.16);
    t1.rotation.set(-0.08, 0.7, -0.05);
    s1.add(t1);

    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Group();
      sp.position.set(p0x + (i % 2 === 0 ? -0.22 : 0.22), -0.02, p0z + (i < 2 ? -0.22 : 0.22));
      const lf = new THREE.Mesh(leafGeo, leafMat);
      lf.scale.setScalar(0.56);
      lf.rotation.y = i * 1.4;
      lf.rotation.x = 0.26;
      sp.add(lf);
      s1.add(sp);
    }
    diorama.add(s1);
    stageGroups.push(s1);

    // STAGE 2 (Step 3): 1x1 Bountiful Harvest (lush foliage + woven basket brimming with golden rhizomes)
    const s2 = new THREE.Group();
    addFurrowsTo(s2, p0x, p0z, false);

    for (let i = 0; i < 6; i++) {
      const h = new THREE.Group();
      h.position.set(p0x - 0.14, -0.04, p0z - 0.1);
      h.rotation.y = (i / 6) * Math.PI * 2;
      const lf = new THREE.Mesh(leafGeo, leafMat);
      lf.scale.setScalar(0.95);
      lf.rotation.x = 0.34;
      h.add(lf);
      s2.add(h);
    }

    // Woven harvest basket overflowing with rhizomes right beside the harvested plot
    const bsk = new THREE.Group();
    const bskBody = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.42, 0.28, 0.34, 28, 1, true)),
      basketMat,
    );
    bskBody.position.y = 0.17;
    const bskRim = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.42, 0.032, 12, 32)), woodMat);
    bskRim.rotation.x = Math.PI / 2;
    bskRim.position.y = 0.34;
    const bskG = createDetailedGingerHand(trackGeo, trackMat, {
      withShoots: false,
      withRootlets: false,
      scale: 0.4,
    });
    bskG.position.set(0.08, 0.36, 0.08);
    const bskT = createDetailedTurmericCluster(trackGeo, trackMat, 0.38);
    bskT.position.set(-0.08, 0.34, -0.06);
    bsk.add(bskBody, bskRim, bskG, bskT);
    bsk.position.set(p0x + 0.85, -0.08, p0z + 0.05);
    s2.add(bsk);
    diorama.add(s2);
    stageGroups.push(s2);

    // STAGE 3 (Step 4 — Infrastructure & funding): Retail-Ready Powdered Turmeric & Powdered Ginger Jars + Heaped Bowls
    const s3 = new THREE.Group();
    addFurrowsTo(s3, p0x, p0z, false);

    // Helper to create crisp botanical root/rhizome illustrated jar labels (no text)
    const makeSpiceLabel = (kind: "turmeric" | "ginger", accentHex: string, bgHex: string) => {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 256;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, 512, 256);

      // Decorative top & bottom accent bands
      ctx.fillStyle = accentHex;
      ctx.fillRect(0, 0, 512, 24);
      ctx.fillRect(0, 232, 512, 24);

      // Subtle botanical medallion frame in the center
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(256, 128, 128, 86, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Fresh green botanical leaf tucked behind the rhizome
      ctx.save();
      ctx.translate(312, 76);
      ctx.rotate(-0.45);
      ctx.fillStyle = "#2d7a4f";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(38, -28, 72, 0);
      ctx.quadraticCurveTo(38, 28, 0, 0);
      ctx.fill();
      ctx.strokeStyle = "#52a873";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(4, 0);
      ctx.lineTo(64, 0);
      ctx.stroke();
      ctx.restore();

      if (kind === "turmeric") {
        // Illustrated golden-orange Turmeric Rhizome cluster + bright saffron cut slice
        const drawFinger = (x: number, y: number, rx: number, ry: number, rot: number) => {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rot);
          const grad = ctx.createLinearGradient(-rx, -ry, rx, ry);
          grad.addColorStop(0, "#d97706");
          grad.addColorStop(0.55, "#b45309");
          grad.addColorStop(1, "#78350f");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
          // Annular rhizome rings
          ctx.strokeStyle = "rgba(255, 224, 150, 0.45)";
          ctx.lineWidth = 3;
          for (let r = -rx * 0.55; r <= rx * 0.55; r += rx * 0.35) {
            ctx.beginPath();
            ctx.moveTo(r, -ry * 0.85);
            ctx.quadraticCurveTo(r + 6, 0, r, ry * 0.85);
            ctx.stroke();
          }
          ctx.restore();
        };
        drawFinger(222, 122, 68, 26, -0.22);
        drawFinger(268, 152, 56, 22, 0.25);
        drawFinger(252, 92, 44, 18, -0.55);

        // Bright saffron-orange sliced turmeric cross-section
        ctx.fillStyle = "#b45309";
        ctx.beginPath();
        ctx.arc(316, 156, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.arc(316, 156, 23, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fbbf24";
        ctx.beginPath();
        ctx.arc(316, 156, 13, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Illustrated knobby golden-ochre Ginger Root Hand + pale lemon-gold cut slice
        const drawLobe = (x: number, y: number, rx: number, ry: number, rot: number) => {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rot);
          const grad = ctx.createLinearGradient(-rx, -ry, rx, ry);
          grad.addColorStop(0, "#e5c17b");
          grad.addColorStop(0.55, "#c99748");
          grad.addColorStop(1, "#8f6224");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(110, 70, 22, 0.45)";
          ctx.lineWidth = 3;
          for (let r = -rx * 0.5; r <= rx * 0.5; r += rx * 0.34) {
            ctx.beginPath();
            ctx.moveTo(r, -ry * 0.8);
            ctx.quadraticCurveTo(r + 5, 0, r, ry * 0.8);
            ctx.stroke();
          }
          ctx.restore();
        };
        drawLobe(232, 138, 66, 30, -0.1);
        drawLobe(184, 106, 34, 22, -0.65);
        drawLobe(244, 96, 32, 20, -0.2);
        drawLobe(288, 120, 38, 22, 0.35);

        // Pale lemon-gold freshly cut ginger cross-section
        ctx.fillStyle = "#a67532";
        ctx.beginPath();
        ctx.arc(316, 158, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f7e396";
        ctx.beginPath();
        ctx.arc(316, 158, 21, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#d9b45a";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(316, 158, 13, 0, Math.PI * 2);
        ctx.stroke();
      }

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const turmericPowderMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xe89611, roughness: 0.88, metalness: 0.02 }),
    );
    const gingerPowderMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xdfb97a, roughness: 0.9, metalness: 0.02 }),
    );
    const glassJarMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.08,
        metalness: 0.05,
        transmission: 0.55,
        transparent: true,
        opacity: 0.42,
        clearcoat: 1.0,
      }),
    );
    const ceramicBowlMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xf4ece0,
        roughness: 0.28,
        clearcoat: 0.6,
      }),
    );

    const buildRetailSpiceSet = (
      x: number,
      z: number,
      kind: "turmeric" | "ginger",
      accentHex: string,
      powderMat: THREE.Material,
    ) => {
      const set = new THREE.Group();

      // Inner spice powder fill inside the glass jar
      const fill = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.64, 28)),
        powderMat,
      );
      fill.position.y = 0.34;
      set.add(fill);

      // Clear glass jar body
      const jar = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.31, 0.31, 0.76, 32)),
        glassJarMat,
      );
      jar.position.y = 0.38;
      set.add(jar);

      // Wrap-around illustrated botanical root/rhizome label band (no text)
      const labelTex = makeSpiceLabel(kind, accentHex, "#fbf6ec");
      const labelMat = trackMat(
        new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.45 }),
      );
      const labelBand = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.316, 0.316, 0.36, 32, 1, true)),
        labelMat,
      );
      labelBand.position.y = 0.38;
      labelBand.rotation.y = -Math.PI / 2;
      set.add(labelBand);

      // Brushed brass/gold retail screw lid
      const lid = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.27, 0.28, 0.14, 28)),
        goldMat,
      );
      lid.position.y = 0.82;
      set.add(lid);

      // Small ceramic tasting/display bowl in front with heaped conical spice powder & wooden scoop
      const bowl = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.24, 24, 14, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48)),
        ceramicBowlMat,
      );
      bowl.position.set(0.08, 0.16, 0.46);
      set.add(bowl);

      const powderMound = new THREE.Mesh(
        trackGeo(new THREE.ConeGeometry(0.21, 0.18, 24)),
        powderMat,
      );
      powderMound.position.set(0.08, 0.2, 0.46);
      set.add(powderMound);

      // Tiny wooden spice scoop resting in the powder
      const scoopHandle = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.015, 0.018, 0.3, 8)),
        woodMat,
      );
      scoopHandle.position.set(0.2, 0.28, 0.48);
      scoopHandle.rotation.z = -0.85;
      set.add(scoopHandle);

      set.position.set(x, -0.08, z);
      s3.add(set);
    };

    // Place Turmeric Powder (left) and Ginger Powder (right) retail sets prominently on the showcase
    buildRetailSpiceSet(p0x + 0.35, p0z - 0.12, "turmeric", "#d97706", turmericPowderMat);
    buildRetailSpiceSet(p0x + 1.25, p0z - 0.32, "ginger", "#2d7a4f", gingerPowderMat);

    diorama.add(s3);
    stageGroups.push(s3);

    // STAGE 4 (Step 5): 2x2 Expanded Farm (4 of 9 plots active — 4x growth + 5 fallow plots showing room to grow!)
    const s4 = new THREE.Group();
    const expandedCoords: [number, number][] = [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ];
    expandedCoords.forEach(([col, row], pIdx) => {
      const [px, pz] = getPlotPos(col, row);
      addFurrowsTo(s4, px, pz, true);

      // Thriving shoots sprouting across ALL 4 plots
      for (let k = 0; k < 3; k++) {
        const sp = new THREE.Group();
        sp.position.set(px + (k - 1) * 0.28, -0.02, pz + (k % 2 === 0 ? -0.18 : 0.18));
        const lf = new THREE.Mesh(leafGeo, leafMat);
        lf.scale.setScalar(0.62);
        lf.rotation.y = pIdx * 1.3 + k * 2.1;
        lf.rotation.x = 0.28;
        sp.add(lf);
        s4.add(sp);
      }
    });

    // Reinvested golden coin stack & rising sun shining over the 2x2 expanded farm
    const coinGeo = trackGeo(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 26));
    for (let c = 0; c < 6; c++) {
      const coin = new THREE.Mesh(coinGeo, goldMat);
      coin.scale.setScalar(0.75);
      coin.position.set(0.6, -0.04 + c * 0.052, 0.55);
      s4.add(coin);
    }
    const risingSun = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.26, 24, 18)), goldMat);
    risingSun.position.set(-0.65, 1.15, -0.65);
    const sunHalo = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.38, 0.016, 10, 36)), goldMat);
    sunHalo.position.copy(risingSun.position);
    s4.add(risingSun, sunHalo);
    diorama.add(s4);
    stageGroups.push(s4);

    // Initialize visibility
    stageGroups.forEach((sg, idx) => {
      const initScale = idx === activeStepRef.current ? 1 : 0.001;
      sg.scale.setScalar(initScale);
      sg.visible = idx === activeStepRef.current;
    });

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        }
      }
    });
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;

    const renderFrame = (elapsed: number) => {
      const activeIdx = activeStepRef.current;

      // Subtle, calm storytelling angle sway (no spinning carousel!)
      diorama.rotation.y = -0.38 + Math.sin(elapsed * 0.35) * 0.16;

      // Highlight 1x1 plot for Steps 1-4, and expand to 2x2 (4 of 9 plots) on Step 5!
      plotMeshes.forEach(({ mesh, col, row }) => {
        const isStarter = col === 0 && row === 0;
        const isExpanded2x2 = col <= 1 && row <= 1;
        const isActivePlot = activeIdx === 4 ? isExpanded2x2 : isStarter;
        mesh.material = isActivePlot ? activeSoilMat : fallowPlotMat;
        const targetY = isActivePlot ? -0.14 : -0.17;
        mesh.position.y += (targetY - mesh.position.y) * 0.12;
      });

      // Smoothly transition between the 5 storytelling stages
      stageGroups.forEach((sg, idx) => {
        const isCurrent = idx === activeIdx;
        const target = isCurrent ? 1 : 0.001;
        const nextScale = sg.scale.x + (target - sg.scale.x) * (reducedMotion ? 1 : 0.14);
        sg.scale.setScalar(nextScale);
        sg.visible = nextScale > 0.015;
      });

      renderer.render(scene, camera);
    };

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      if (!visible) return;
      renderFrame(reducedMotion ? 0 : clock.getElapsedTime());
    };
    animate();

    return () => {
      window.cancelAnimationFrame(frameId);
      ro.disconnect();
      io.disconnect();

      extraGeos.forEach((g) => g.dispose());
      extraMats.forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="h-[320px] w-full sm:h-[380px]" />;
}
