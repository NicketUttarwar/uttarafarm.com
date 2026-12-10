import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  createBotanicalLeafGeo,
  createDetailedGingerHand,
  createDetailedProteinBar,
  createDetailedTurmericCluster,
  createOrganicSoilMoundGeo,
  getFarmTextures,
} from "./farmGeometry";

export type FarmModelKind =
  | "rhizome"
  | "sprout"
  | "soil-prism"
  | "market-globe"
  | "sun-terraces"
  | "full-circle"
  | "harvest-basket"
  | "vintage-computer"
  | "protein-bar"
  | "story-journey"
  | "bullock-plough"
  | "field-craft"
  | "india-usa-map"
  | "contact-connect";

type FarmScene3DProps = {
  kind: FarmModelKind;
  className?: string;
  /** Softens interaction for background placement. */
  ambient?: boolean;
  /** Subtle speed multiplier (default 1). */
  speed?: number;
};

function buildModel(kind: FarmModelKind): {
  group: THREE.Group;
  update: (t: number) => void;
  dispose: () => void;
} {
  const group = new THREE.Group();
  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];
  const textures = getFarmTextures();

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geos.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    mats.push(m);
    return m;
  };

  const turmericInsideMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xffa314,
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 0.6,
      clearcoatRoughness: 0.18,
    }),
  );
  const terracottaMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc45c26,
      roughness: 0.65,
      metalness: 0.04,
    }),
  );
  const basketMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.basketMap,
      bumpMap: textures.basketMap,
      bumpScale: 0.035,
      roughness: 0.72,
      metalness: 0.03,
    }),
  );
  const forestMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1a4d2e,
      roughness: 0.42,
      metalness: 0.1,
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
  const blackSoilMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x4b3828,
      bumpMap: textures.soilBump,
      bumpScale: 0.045,
      roughness: 0.9,
      metalness: 0.02,
    }),
  );
  const loamSoilMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x7b583c,
      bumpMap: textures.soilBump,
      bumpScale: 0.035,
      roughness: 0.84,
      metalness: 0.02,
    }),
  );
  const glassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xe6f9ef,
      roughness: 0.08,
      metalness: 0.05,
      transmission: 0.55,
      transparent: true,
      opacity: 0.68,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    }),
  );
  const reagentMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x2ba868,
      emissive: 0x165232,
      emissiveIntensity: 0.28,
      roughness: 0.18,
      clearcoat: 0.5,
    }),
  );
  const goldMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6a122,
      roughness: 0.28,
      metalness: 0.45,
    }),
  );

  let update = (t: number) => {
    group.rotation.y = t * 0.4;
  };

  if (kind === "rhizome") {
    // Ultra-detailed multi-branched Ginger Hand + Vibrant Turmeric Cluster + floating golden pollen motes
    const rootGroup = new THREE.Group();

    const gingerHand = createDetailedGingerHand(trackGeo, trackMat, {
      withShoots: true,
      withRootlets: true,
      scale: 1.08,
    });
    gingerHand.position.set(0.18, 0.08, 0.22);
    gingerHand.rotation.set(0.14, -0.22, 0.06);
    rootGroup.add(gingerHand);

    const turmericCluster = createDetailedTurmericCluster(trackGeo, trackMat, 0.96);
    turmericCluster.position.set(-0.28, -0.34, -0.28);
    turmericCluster.rotation.set(-0.1, 0.55, -0.08);
    rootGroup.add(turmericCluster);

    // Subtle floating golden spice/pollen motes around the rhizomes
    const moteCount = 34;
    const mPos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const a = (i / moteCount) * Math.PI * 2;
      const r = 1.15 + (i % 4) * 0.2;
      mPos[i * 3] = Math.cos(a) * r;
      mPos[i * 3 + 1] = ((i % 5) - 2) * 0.28;
      mPos[i * 3 + 2] = Math.sin(a) * r;
    }
    const mGeo = trackGeo(new THREE.BufferGeometry());
    mGeo.setAttribute("position", new THREE.BufferAttribute(mPos, 3));
    const mMat = trackMat(
      new THREE.PointsMaterial({ color: 0xf2a922, size: 0.06, transparent: true, opacity: 0.72 }),
    );
    const motes = new THREE.Points(mGeo, mMat);
    rootGroup.add(motes);

    group.add(rootGroup);

    update = (t) => {
      rootGroup.rotation.y = t * 0.4;
      rootGroup.rotation.x = Math.sin(t * 0.6) * 0.1;
      rootGroup.position.y = Math.sin(t * 1.1) * 0.07;
      motes.rotation.y = -t * 0.25;
    };
  } else if (kind === "sprout") {
    // Field Guidance & Knowledge: Raised-bed (सरी-वरंबा) turmeric crop + Agronomist's field clipboard & golden magnifying glass
    const moundGeo = trackGeo(createOrganicSoilMoundGeo(1.06, 1.18, 0.28));
    const mound = new THREE.Mesh(moundGeo, blackSoilMat);
    mound.position.y = -0.7;
    group.add(mound);

    const ridgeGeo = trackGeo(new THREE.CapsuleGeometry(0.14, 1.28, 16, 28));
    [-0.42, 0, 0.42].forEach((zOff) => {
      const ridge = new THREE.Mesh(ridgeGeo, loamSoilMat);
      ridge.rotation.z = Math.PI / 2;
      ridge.position.set(0, -0.5, zOff);
      ridge.scale.set(1, zOff === 0 ? 1 : 0.78, 1);
      group.add(ridge);
    });

    const stemGeo = trackGeo(new THREE.CylinderGeometry(0.06, 0.095, 0.4, 24));
    const stem = new THREE.Mesh(stemGeo, forestMat);
    stem.position.y = -0.34;
    group.add(stem);

    const leafGeo = trackGeo(createBotanicalLeafGeo(1.36, 0.42));
    const crown = new THREE.Group();
    crown.position.set(0, -0.26, 0);
    for (let i = 0; i < 6; i++) {
      const holder = new THREE.Group();
      holder.rotation.y = (i / 6) * Math.PI * 2;
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.rotation.x = 0.28 + (i % 2) * 0.09;
      leaf.scale.setScalar(i % 2 === 0 ? 1.0 : 0.88);
      holder.add(leaf);
      crown.add(holder);
    }
    group.add(crown);

    // Golden Agronomist's Magnifying Glass hovering beside the crop (symbolizing field inspection & expert guidance)
    const lensGroup = new THREE.Group();
    const rimMesh = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.34, 0.042, 18, 48)), goldMat);
    const lensMesh = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.32, 32)), glassMat);
    const handleMesh = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.036, 0.044, 0.48, 20)), terracottaMat);
    handleMesh.position.set(0, -0.56, 0);
    lensGroup.add(rimMesh, lensMesh, handleMesh);
    lensGroup.position.set(0.86, 0.46, 0.42);
    lensGroup.rotation.set(0.18, -0.45, -0.42);
    group.add(lensGroup);

    update = (t) => {
      group.rotation.y = t * 0.36;
      crown.rotation.z = Math.sin(t * 1.2) * 0.04;
      lensGroup.position.y = 0.46 + Math.sin(t * 1.5) * 0.08;
    };
  } else if (kind === "soil-prism") {
    // Warkem Soil Testing Kit: 3-strata Vidarbha Soil Core + 3-Vial NPK/pH Reagent Test Rack
    const coreGroup = new THREE.Group();
    coreGroup.position.set(-0.52, -0.02, 0);

    const layerGeo = trackGeo(createOrganicSoilMoundGeo(0.52, 0.54, 0.28));
    const topBlack = new THREE.Mesh(layerGeo, blackSoilMat);
    topBlack.position.y = 0.32;
    const midLoam = new THREE.Mesh(layerGeo, loamSoilMat);
    midLoam.position.y = 0;
    const baseMineral = new THREE.Mesh(layerGeo, terracottaMat);
    baseMineral.position.y = -0.32;

    const miniLeafGeo = trackGeo(createBotanicalLeafGeo(0.5, 0.16));
    [0, 2.2, 4.3].forEach((ang) => {
      const h = new THREE.Group();
      h.position.set(0, 0.45, 0);
      h.rotation.y = ang;
      const l = new THREE.Mesh(miniLeafGeo, leafMat);
      l.rotation.x = 0.35;
      h.add(l);
      coreGroup.add(h);
    });
    coreGroup.add(topBlack, midLoam, baseMineral);
    group.add(coreGroup);

    // 3-Vial Soil Test Rack (N, P, K / pH reagent colors)
    const rackGroup = new THREE.Group();
    rackGroup.position.set(0.52, -0.05, 0.12);
    rackGroup.rotation.y = -0.25;

    const rackMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xe6dcc8, roughness: 0.45 }));
    const rackBase = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.98, 0.09, 0.34)), rackMat);
    rackBase.position.y = -0.48;
    const rackTop = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.98, 0.06, 0.32)), rackMat);
    rackTop.position.y = 0.04;
    const postGeo = trackGeo(new THREE.CylinderGeometry(0.026, 0.026, 0.52, 16));
    [-0.42, 0.42].forEach((xP) => {
      const post = new THREE.Mesh(postGeo, rackMat);
      post.position.set(xP, -0.22, 0);
      rackGroup.add(post);
    });
    rackGroup.add(rackBase, rackTop);

    const vialTubeGeo = trackGeo(new THREE.CylinderGeometry(0.115, 0.115, 0.96, 28));
    const vialLiqGeo = trackGeo(new THREE.CylinderGeometry(0.098, 0.098, 0.48, 24));
    const vialCapGeo = trackGeo(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 28));

    const amberLiqMat = trackMat(
      new THREE.MeshPhysicalMaterial({ color: 0xf2a922, roughness: 0.18, clearcoat: 0.5 }),
    );
    const blueLiqMat = trackMat(
      new THREE.MeshPhysicalMaterial({ color: 0x3898b8, roughness: 0.18, clearcoat: 0.5 }),
    );
    const vialConfigs = [
      { x: -0.28, mat: reagentMat, h: 0.52 },
      { x: 0, mat: amberLiqMat, h: 0.64 },
      { x: 0.28, mat: blueLiqMat, h: 0.44 },
    ];
    vialConfigs.forEach(({ x, mat, h }) => {
      const tube = new THREE.Mesh(vialTubeGeo, glassMat);
      tube.position.set(x, 0.02, 0);
      const liq = new THREE.Mesh(vialLiqGeo, mat);
      liq.scale.y = h / 0.48;
      liq.position.set(x, -0.44 + h * 0.5, 0);
      const cap = new THREE.Mesh(vialCapGeo, goldMat);
      cap.position.set(x, 0.54, 0);
      rackGroup.add(tube, liq, cap);
    });

    group.add(rackGroup);

    update = (t) => {
      group.rotation.y = t * 0.38;
      rackGroup.position.y = -0.05 + Math.sin(t * 1.3) * 0.05;
      topBlack.position.y = 0.33 + Math.sin(t * 1.1) * 0.025;
    };
  } else if (kind === "market-globe") {
    // High-poly Maharashtra Relief Slab: Vidarbha Green Farm Patch -> Golden Trade Arc + Harvest Crates -> Mumbai City Skyline
    const mapGroup = new THREE.Group();

    const mhShape = new THREE.Shape();
    mhShape.moveTo(-1.15, -0.45);
    mhShape.quadraticCurveTo(-1.28, -0.05, -1.24, 0.26);
    mhShape.quadraticCurveTo(-1.05, 0.58, -0.72, 0.66);
    mhShape.quadraticCurveTo(-0.1, 0.68, 0.46, 0.62);
    mhShape.quadraticCurveTo(0.95, 0.55, 1.24, 0.34);
    mhShape.quadraticCurveTo(1.12, -0.1, 0.86, -0.36);
    mhShape.quadraticCurveTo(0.32, -0.62, -0.25, -0.68);
    mhShape.quadraticCurveTo(-0.78, -0.64, -1.15, -0.45);

    const mhGeo = trackGeo(
      new THREE.ExtrudeGeometry(mhShape, {
        depth: 0.22,
        curveSegments: 28,
        bevelEnabled: true,
        bevelThickness: 0.055,
        bevelSize: 0.05,
        bevelSegments: 8,
      }),
    );
    mhGeo.rotateX(-Math.PI / 2);
    const mhMesh = new THREE.Mesh(mhGeo, forestMat);
    mhMesh.position.y = -0.35;
    mapGroup.add(mhMesh);

    // East (Bhamb / Ralegaon, Vidarbha): Golden pin + miniature green farm patch
    const vidarbhaPos = new THREE.Vector3(0.58, -0.06, -0.04);
    const pinGeo = trackGeo(new THREE.ConeGeometry(0.095, 0.32, 24));
    const headGeo = trackGeo(new THREE.SphereGeometry(0.105, 24, 18));
    const rippleGeo = trackGeo(new THREE.TorusGeometry(0.22, 0.015, 12, 36));

    const vPin = new THREE.Mesh(pinGeo, goldMat);
    vPin.rotation.x = Math.PI;
    vPin.position.set(vidarbhaPos.x, 0.1, vidarbhaPos.z);
    const vHead = new THREE.Mesh(headGeo, turmericInsideMat);
    vHead.position.set(vidarbhaPos.x, 0.28, vidarbhaPos.z);
    const vRipple = new THREE.Mesh(rippleGeo, goldMat);
    vRipple.rotation.x = Math.PI / 2;
    vRipple.position.set(vidarbhaPos.x, -0.06, vidarbhaPos.z);
    mapGroup.add(vPin, vHead, vRipple);

    // West Coast (Mumbai Tier-1 Market): Stylized 3-tower city skyline
    const mumbaiPos = new THREE.Vector3(-1.02, -0.06, -0.14);
    const cityMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xe6dcc8, roughness: 0.35, metalness: 0.25 }));
    const t1 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.14, 0.48, 0.14)), cityMat);
    t1.position.set(mumbaiPos.x, 0.16, mumbaiPos.z);
    const t2 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.34, 0.12)), terracottaMat);
    t2.position.set(mumbaiPos.x - 0.15, 0.09, mumbaiPos.z + 0.08);
    const t3 = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.12, 0.28, 0.12)), goldMat);
    t3.position.set(mumbaiPos.x + 0.13, 0.06, mumbaiPos.z - 0.09);
    mapGroup.add(t1, t2, t3);

    // Smooth parabolic golden trade arc from Vidarbha -> Mumbai
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(vidarbhaPos.x, 0.26, vidarbhaPos.z),
      new THREE.Vector3(-0.22, 1.24, -0.1),
      new THREE.Vector3(mumbaiPos.x, 0.36, mumbaiPos.z),
    );
    const arcGeo = trackGeo(new THREE.TubeGeometry(curve, 64, 0.03, 16, false));
    const arcMesh = new THREE.Mesh(arcGeo, goldMat);
    mapGroup.add(arcMesh);

    // Miniature stacked harvest crate gliding from Vidarbha to Mumbai
    const cargoGroup = new THREE.Group();
    const crateMesh = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.22, 0.16, 0.18)), basketMat);
    const topCrop = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.08, 16, 12)), turmericInsideMat);
    topCrop.position.y = 0.09;
    cargoGroup.add(crateMesh, topCrop);
    mapGroup.add(cargoGroup);

    group.add(mapGroup);
    mapGroup.rotation.x = 0.3;

    update = (t) => {
      mapGroup.rotation.y = Math.sin(t * 0.42) * 0.42 + 0.15;
      const u = (t * 0.32) % 1;
      curve.getPointAt(u, cargoGroup.position);
      cargoGroup.rotation.y = t * 1.1;
      const pulse = 1 + Math.sin(t * 2.8) * 0.16;
      vRipple.scale.setScalar(pulse);
    };
  } else if (kind === "sun-terraces") {
    // Rich Bhamb Village Family Farm Homestead Diorama:
    // Terracotta-roofed farmhouse with veranda, swaying golden wheat field, neem shade tree,
    // stone well with wooden pulley, rustic fence, haystack, and rising Vidarbha sun
    const plotGeo = trackGeo(createOrganicSoilMoundGeo(1.36, 1.48, 0.28));
    const plot = new THREE.Mesh(plotGeo, blackSoilMat);
    plot.position.y = -0.6;
    group.add(plot);

    const woodMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.86, metalness: 0.04 }),
    );
    const darkWoodMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x472a13, roughness: 0.9, metalness: 0.05 }),
    );
    const wallMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf4ead5, roughness: 0.78 }),
    );
    const plinthMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xcab89d, roughness: 0.88 }),
    );
    const wheatStalkMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xd9a938, roughness: 0.65 }),
    );
    const wheatHeadMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf2c14e, roughness: 0.52, metalness: 0.08 }),
    );
    const windowMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x3b5944, roughness: 0.55 }),
    );

    // 1. Traditional Vidarbha Village Farmhouse (घर) with Veranda (ओटा), Pillars, Windows & Terracotta Roof
    const houseGroup = new THREE.Group();
    const plinth = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.68, 0.07, 0.64)), plinthMat);
    plinth.position.set(0, 0.035, 0.05);
    const walls = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.58, 0.38, 0.46)), wallMat);
    walls.position.y = 0.24;

    // Pitched terracotta tile roof with ridge beam
    const roof = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.5, 0.34, 4)), terracottaMat);
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 0.58;
    const roofTrim = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.66, 0.04, 0.56)), darkWoodMat);
    roofTrim.position.y = 0.43;

    // Veranda overhang & wooden support pillars
    const verandaRoof = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.64, 0.035, 0.18)), terracottaMat);
    verandaRoof.position.set(0, 0.36, 0.31);
    verandaRoof.rotation.x = 0.22;
    [-0.25, 0.25].forEach((px) => {
      const pillar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.018, 0.02, 0.3, 10)), woodMat);
      pillar.position.set(px, 0.2, 0.35);
      houseGroup.add(pillar);
    });

    // Wooden door + two shuttered windows
    const door = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.13, 0.24, 0.03)), darkWoodMat);
    door.position.set(0, 0.19, 0.235);
    [-0.17, 0.17].forEach((wx) => {
      const winFrame = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.11, 0.11, 0.03)), darkWoodMat);
      winFrame.position.set(wx, 0.25, 0.235);
      const winPane = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.08, 0.035)), windowMat);
      winPane.position.set(wx, 0.25, 0.236);
      houseGroup.add(winFrame, winPane);
    });

    houseGroup.add(plinth, walls, roof, roofTrim, verandaRoof, door);
    houseGroup.position.set(-0.46, -0.45, -0.2);
    houseGroup.rotation.y = 0.38;
    group.add(houseGroup);

    // 2. Swaying Golden Wheat Field (गहू) in neat ploughed furrows
    const wheatField = new THREE.Group();
    const furrowGeo = trackGeo(new THREE.CapsuleGeometry(0.055, 0.88, 8, 14));
    const stalkGeo = trackGeo(new THREE.CylinderGeometry(0.009, 0.012, 0.34, 6));
    const earGeo = trackGeo(new THREE.CapsuleGeometry(0.022, 0.095, 8, 10));

    const wheatStalks: THREE.Group[] = [];
    [-0.08, 0.18, 0.44, 0.68].forEach((zRow, rIdx) => {
      const rowLen = zRow > 0.5 ? 0.68 : 1.0;
      const furrow = new THREE.Mesh(furrowGeo, loamSoilMat);
      furrow.rotation.z = Math.PI / 2;
      furrow.position.set(0.28, -0.42, zRow);
      furrow.scale.y = rowLen;
      wheatField.add(furrow);

      const count = zRow > 0.5 ? 6 : 9;
      for (let i = 0; i < count; i++) {
        const xPos = -0.14 + (i / (count - 1)) * (0.86 * rowLen) + (rIdx % 2) * 0.03;
        const stalkGroup = new THREE.Group();
        stalkGroup.position.set(xPos, -0.4, zRow + ((i % 3) - 1) * 0.025);

        const stem = new THREE.Mesh(stalkGeo, wheatStalkMat);
        stem.position.y = 0.17;
        const ear = new THREE.Mesh(earGeo, wheatHeadMat);
        ear.position.set(0.02, 0.36, 0);
        ear.rotation.z = -0.22; // gently bowed heavy grain head
        stalkGroup.add(stem, ear);

        // Slight natural height & lean variation
        const hScale = 0.88 + ((i * 7 + rIdx * 3) % 5) * 0.065;
        stalkGroup.scale.set(1, hScale, 1);
        stalkGroup.rotation.z = ((i % 3) - 1) * 0.07;

        wheatField.add(stalkGroup);
        wheatStalks.push(stalkGroup);
      }
    });
    group.add(wheatField);

    // 3. Shady Village Neem Tree beside the farmhouse
    const treeGroup = new THREE.Group();
    const trunk = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.045, 0.075, 0.52, 12)),
      darkWoodMat,
    );
    trunk.position.y = 0.24;
    treeGroup.add(trunk);

    const canopyOffsets: [number, number, number, number][] = [
      [0, 0.56, 0, 0.24],
      [-0.14, 0.48, 0.08, 0.18],
      [0.14, 0.5, -0.06, 0.19],
      [0.02, 0.68, -0.04, 0.16],
    ];
    canopyOffsets.forEach(([cx, cy, cz, cr]) => {
      const puff = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(cr, 18, 14)), forestMat);
      puff.position.set(cx, cy, cz);
      puff.scale.set(1.1, 0.88, 1.05);
      treeGroup.add(puff);
    });
    treeGroup.position.set(-0.92, -0.45, 0.26);
    group.add(treeGroup);

    // 4. Stacked Golden Haystack (गवताची गंजी) near the homestead
    const haystack = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.2, 0.28, 16)),
      wheatHeadMat,
    );
    haystack.position.set(-0.48, -0.32, 0.54);
    group.add(haystack);

    // 5. Village Stone Well (विहीर) with Wooden Pulley Frame & Water
    const wellGroup = new THREE.Group();
    const wellOuter = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.2, 0.23, 0.26, 32, 1, true)),
      terracottaMat,
    );
    wellOuter.position.y = 0.13;
    const wellRim = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.2, 0.036, 14, 32)),
      terracottaMat,
    );
    wellRim.rotation.x = Math.PI / 2;
    wellRim.position.y = 0.26;
    const waterMat = trackMat(
      new THREE.MeshPhysicalMaterial({ color: 0x3b8ea5, roughness: 0.1, clearcoat: 0.9 }),
    );
    const water = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.18, 28)), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.22;

    // Wooden pulley uprights + crossbar + wheel
    [-0.18, 0.18].forEach((px) => {
      const post = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.016, 0.018, 0.34, 8)), woodMat);
      post.position.set(px, 0.42, 0);
      wellGroup.add(post);
    });
    const crossBar = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.015, 0.015, 0.42, 8)), woodMat);
    crossBar.rotation.z = Math.PI / 2;
    crossBar.position.set(0, 0.56, 0);
    const pulley = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.048, 0.012, 8, 20)), darkWoodMat);
    pulley.position.set(0, 0.56, 0);
    wellGroup.add(wellOuter, wellRim, water, crossBar, pulley);
    wellGroup.position.set(0.68, -0.46, -0.44);
    group.add(wellGroup);

    // 6. Rustic Wooden Farm Fence along the right border of the wheat field
    const fenceGroup = new THREE.Group();
    [-0.18, 0.14, 0.46].forEach((fz) => {
      const fPost = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.018, 0.02, 0.22, 8)), woodMat);
      fPost.position.set(0.96, -0.34, fz);
      fenceGroup.add(fPost);
    });
    [-0.38, -0.28].forEach((fy) => {
      const rail = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.72, 8)), woodMat);
      rail.rotation.x = Math.PI / 2;
      rail.position.set(0.96, fy, 0.14);
      fenceGroup.add(rail);
    });
    group.add(fenceGroup);

    // 7. Smooth golden Vidarbha sun with subtle halo
    const sun = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.28, 32, 24)), turmericInsideMat);
    sun.position.set(0.55, 0.72, -0.42);
    const sunHalo = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.4, 0.015, 12, 48)), goldMat);
    sunHalo.position.copy(sun.position);
    group.add(sun, sunHalo);

    update = (t) => {
      group.rotation.y = t * 0.26;
      sun.position.y = 0.72 + Math.sin(t * 1.1) * 0.05;
      sunHalo.position.copy(sun.position);
      sunHalo.rotation.y = t * 0.45;
      sunHalo.rotation.x = Math.sin(t * 0.6) * 0.35;
      // Gentle Vidarbha breeze rippling across the golden wheat stalks
      wheatStalks.forEach((s, idx) => {
        s.rotation.x = Math.sin(t * 2.1 + idx * 0.45) * 0.08;
      });
    };
  } else if (kind === "full-circle") {
    // High-poly Full-Circle Journey Rings returning home to Bhamb (भांब)
    const ringGeo = trackGeo(new THREE.TorusGeometry(1.08, 0.075, 28, 96));
    const ring = new THREE.Mesh(ringGeo, forestMat);
    ring.rotation.x = Math.PI / 2.4;
    group.add(ring);

    // Sculpted Bhamb soil hearth & multi-leaf sprout in the center
    const homeSoilGeo = trackGeo(createOrganicSoilMoundGeo(0.46, 0.52, 0.2));
    const homeSoil = new THREE.Mesh(homeSoilGeo, blackSoilMat);
    homeSoil.position.y = -0.14;
    group.add(homeSoil);

    const homeLeafGeo = trackGeo(createBotanicalLeafGeo(0.68, 0.22));
    const sproutCenter = new THREE.Group();
    sproutCenter.position.y = -0.02;
    for (let i = 0; i < 4; i++) {
      const h = new THREE.Group();
      h.rotation.y = (i / 4) * Math.PI * 2;
      const l = new THREE.Mesh(homeLeafGeo, leafMat);
      l.rotation.x = 0.3;
      h.add(l);
      sproutCenter.add(h);
    }
    group.add(sproutCenter);

    // 5 polished milestone orbs around the loop
    const markerGeo = trackGeo(new THREE.SphereGeometry(0.11, 24, 18));
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const m = new THREE.Mesh(markerGeo, i === 0 ? turmericInsideMat : goldMat);
      m.position.set(Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0);
      ring.add(m);
    }

    const innerArcGeo = trackGeo(new THREE.TorusGeometry(0.76, 0.026, 18, 72));
    const innerArc = new THREE.Mesh(innerArcGeo, goldMat);
    innerArc.rotation.x = -Math.PI / 3;
    group.add(innerArc);

    update = (t) => {
      ring.rotation.z = t * 0.3;
      innerArc.rotation.y = -t * 0.42;
      sproutCenter.rotation.y = t * 0.4;
    };
  } else if (kind === "vintage-computer") {
    // High-poly 1983-84 Agriculture University CRT Computer + Mechanical Keyboard + Floating Fortran Punch Card
    const pcGroup = new THREE.Group();
    const beigeMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xe6dcc8, roughness: 0.58, metalness: 0.05 }),
    );
    const darkBezelMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x2b2d2f, roughness: 0.45, metalness: 0.12 }),
    );
    const screenMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        map: textures.crtScreenMap,
        emissive: 0x164a28,
        emissiveMap: textures.crtScreenMap,
        emissiveIntensity: 0.55,
        roughness: 0.14,
        clearcoat: 0.85,
      }),
    );
    const keyMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xd4c9b2, roughness: 0.6 }),
    );
    const punchCardMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf7e6c4, roughness: 0.65 }),
    );

    // Rounded CRT monitor housing (ExtrudeGeometry with smooth bevel)
    const boxShape = new THREE.Shape();
    const bw = 0.72;
    const bh = 0.56;
    const r = 0.09;
    boxShape.moveTo(-bw + r, -bh);
    boxShape.lineTo(bw - r, -bh);
    boxShape.quadraticCurveTo(bw, -bh, bw, -bh + r);
    boxShape.lineTo(bw, bh - r);
    boxShape.quadraticCurveTo(bw, bh, bw - r, bh);
    boxShape.lineTo(-bw + r, bh);
    boxShape.quadraticCurveTo(-bw, bh, -bw, bh - r);
    boxShape.lineTo(-bw, -bh + r);
    boxShape.quadraticCurveTo(-bw, -bh, -bw + r, -bh);

    const monitorGeo = trackGeo(
      new THREE.ExtrudeGeometry(boxShape, {
        depth: 0.62,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.05,
        bevelSegments: 6,
      }),
    );
    monitorGeo.translate(0, 0, -0.31);
    const monitor = new THREE.Mesh(monitorGeo, beigeMat);
    monitor.position.set(0, 0.25, -0.15);
    pcGroup.add(monitor);

    // Tapered CRT back tube casing
    const backGeo = trackGeo(new THREE.CylinderGeometry(0.42, 0.58, 0.48, 28));
    backGeo.rotateX(Math.PI / 2);
    const backTube = new THREE.Mesh(backGeo, beigeMat);
    backTube.position.set(0, 0.25, -0.58);
    pcGroup.add(backTube);

    // Recessed bezel + glowing phosphor-green FORTRAN screen
    const bezelGeo = trackGeo(new THREE.BoxGeometry(1.16, 0.86, 0.08));
    const bezel = new THREE.Mesh(bezelGeo, darkBezelMat);
    bezel.position.set(0, 0.27, 0.21);
    pcGroup.add(bezel);

    const screenGeo = trackGeo(new THREE.PlaneGeometry(1.04, 0.76, 16, 12));
    // Slight convex CRT glass curve
    const sp = screenGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < sp.count; i++) {
      const sx = sp.getX(i);
      const sy = sp.getY(i);
      sp.setZ(i, 0.045 * (1 - sx * sx * 0.9 - sy * sy * 1.1));
    }
    screenGeo.computeVertexNormals();
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.set(0, 0.27, 0.255);
    pcGroup.add(screen);

    // Monitor stand + desktop CPU base
    const baseGeo = trackGeo(new THREE.BoxGeometry(1.56, 0.24, 1.05));
    const cpuBase = new THREE.Mesh(baseGeo, beigeMat);
    cpuBase.position.set(0, -0.52, -0.1);
    pcGroup.add(cpuBase);

    // Floppy disk slot on front of desktop unit
    const slotGeo = trackGeo(new THREE.BoxGeometry(0.38, 0.035, 0.03));
    const slot = new THREE.Mesh(slotGeo, darkBezelMat);
    slot.position.set(0.42, -0.52, 0.43);
    pcGroup.add(slot);

    // Slanted mechanical keyboard in front
    const kbGeo = trackGeo(new THREE.BoxGeometry(1.42, 0.1, 0.48));
    const kb = new THREE.Mesh(kbGeo, beigeMat);
    kb.position.set(0, -0.62, 0.72);
    kb.rotation.x = 0.16;
    pcGroup.add(kb);

    const keyGeo = trackGeo(new THREE.BoxGeometry(0.09, 0.045, 0.08));
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 10; col++) {
        const key = new THREE.Mesh(keyGeo, keyMat);
        key.position.set(-0.54 + col * 0.12, -0.55 + (1 - row) * 0.015, 0.6 + row * 0.11);
        key.rotation.x = 0.16;
        pcGroup.add(key);
      }
    }

    // Floating Fortran punch card beside the monitor
    const cardGroup = new THREE.Group();
    const cardGeo = trackGeo(new THREE.BoxGeometry(0.68, 0.34, 0.014));
    const card = new THREE.Mesh(cardGeo, punchCardMat);
    cardGroup.add(card);
    const holeGeo = trackGeo(new THREE.BoxGeometry(0.032, 0.05, 0.018));
    for (let h = 0; h < 7; h++) {
      const hole = new THREE.Mesh(holeGeo, forestMat);
      hole.position.set(-0.24 + h * 0.08, ((h * 3) % 3 - 1) * 0.075, 0);
      cardGroup.add(hole);
    }
    cardGroup.position.set(1.05, 0.52, 0.25);
    cardGroup.rotation.set(0.1, -0.35, -0.15);
    pcGroup.add(cardGroup);

    pcGroup.scale.setScalar(0.88);
    group.add(pcGroup);

    update = (t) => {
      pcGroup.rotation.y = Math.sin(t * 0.45) * 0.55 - 0.15;
      cardGroup.position.y = 0.52 + Math.sin(t * 1.4) * 0.08;
      cardGroup.rotation.z = -0.15 + Math.sin(t * 1.1) * 0.08;
    };
  } else if (kind === "protein-bar") {
    // Upright opened RiteBite MAX PROTEIN DAILY (Choco Almond) bar with big mouth bite, peeled flaps & serrated crimp (no hands)
    const barGroup = createDetailedProteinBar(trackGeo, trackMat, {
      withStevia: true,
      scale: 0.96,
    });
    barGroup.rotation.set(0.06, -0.18, -0.05);
    group.add(barGroup);

    update = (t) => {
      barGroup.rotation.y = -0.18 + Math.sin(t * 0.55) * 0.48;
      barGroup.position.y = Math.sin(t * 1.15) * 0.07;
    };
  } else if (kind === "story-journey") {
    // Story Hero Vignette: Vintage 1983 Computer + Upright Bitten Max Protein Bar + Detailed Ginger & Turmeric on a Full-Circle Stage
    const stageGeo = trackGeo(new THREE.TorusGeometry(1.15, 0.045, 20, 96));
    const stageRing = new THREE.Mesh(stageGeo, goldMat);
    stageRing.rotation.x = Math.PI / 2;
    stageRing.position.y = -0.35;
    group.add(stageRing);

    const trio = new THREE.Group();
    group.add(trio);

    // 1. Mini 1983 CRT Computer (0 deg)
    const miniPc = new THREE.Group();
    const beigeMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xe6dcc8, roughness: 0.55 }));
    const scrMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        map: textures.crtScreenMap,
        emissive: 0x164a28,
        emissiveMap: textures.crtScreenMap,
        emissiveIntensity: 0.5,
        roughness: 0.15,
        clearcoat: 0.8,
      }),
    );
    const mBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.62, 0.5, 0.48)), beigeMat);
    const mScr = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(0.48, 0.36)), scrMat);
    mScr.position.z = 0.246;
    const mKb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.62, 0.07, 0.24)), beigeMat);
    mKb.position.set(0, -0.28, 0.3);
    miniPc.add(mBody, mScr, mKb);
    miniPc.position.set(Math.cos(0) * 1.12, 0.05, Math.sin(0) * 1.12);
    trio.add(miniPc);

    // 2. Upright Opened Bitten RiteBite MAX PROTEIN Choco Almond Bar (120 deg)
    const miniBar = createDetailedProteinBar(trackGeo, trackMat, {
      withStevia: false,
      scale: 0.48,
    });
    miniBar.rotation.set(0.08, 0.3, -0.06);
    miniBar.position.set(Math.cos((Math.PI * 2) / 3) * 1.12, 0.1, Math.sin((Math.PI * 2) / 3) * 1.12);
    trio.add(miniBar);

    // 3. Detailed Ginger Hand & Vibrant Turmeric Cluster (240 deg)
    const miniFarm = new THREE.Group();
    const miniGinger = createDetailedGingerHand(trackGeo, trackMat, {
      withShoots: true,
      withRootlets: false,
      scale: 0.56,
    });
    miniGinger.position.set(0.08, 0.04, 0.06);
    const miniTurm = createDetailedTurmericCluster(trackGeo, trackMat, 0.48);
    miniTurm.position.set(-0.14, -0.06, -0.12);
    miniTurm.rotation.y = 0.8;
    miniFarm.add(miniGinger, miniTurm);
    miniFarm.position.set(Math.cos((Math.PI * 4) / 3) * 1.12, 0.04, Math.sin((Math.PI * 4) / 3) * 1.12);
    trio.add(miniFarm);

    // Central Bhamb soil & sprout anchor
    const centerSoil = new THREE.Mesh(
      trackGeo(createOrganicSoilMoundGeo(0.42, 0.48, 0.18)),
      blackSoilMat,
    );
    centerSoil.position.y = -0.35;
    group.add(centerSoil);

    update = (t) => {
      trio.rotation.y = t * 0.35;
      miniPc.rotation.y = -t * 0.35 + Math.sin(t * 0.6) * 0.25;
      miniBar.rotation.y = -t * 0.35 + 0.4;
      miniFarm.rotation.y = -t * 0.35;
      miniPc.position.y = 0.06 + Math.sin(t * 1.3) * 0.07;
      miniBar.position.y = 0.06 + Math.sin(t * 1.3 + 2.1) * 0.07;
      miniFarm.position.y = 0.04 + Math.sin(t * 1.3 + 4.2) * 0.07;
    };
  } else if (kind === "bullock-plough") {
    // Detailed Old Indian Wooden Bullock Cart & Two Bullocks Pulling a Wooden Plough (Vidarbha Bail-Jodi)
    const sceneGroup = new THREE.Group();

    // Materials: weathered old Indian teak/babul wood, forged iron, ivory-cream zebu bullocks, festive red rope
    const oldWoodMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x6b4423,
        roughness: 0.88,
        metalness: 0.04,
      }),
    );
    const darkWoodMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x4a2c14,
        roughness: 0.92,
        metalness: 0.05,
      }),
    );
    const forgedIronMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x36383a,
        roughness: 0.55,
        metalness: 0.72,
      }),
    );
    const bullockCreamMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf0e8d8,
        roughness: 0.68,
        metalness: 0.02,
      }),
    );
    const bullockShadeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd8cbb4,
        roughness: 0.75,
      }),
    );
    const hornMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x3b2d22,
        roughness: 0.42,
        metalness: 0.1,
      }),
    );
    const ropeRedMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xb8331a,
        roughness: 0.72,
      }),
    );
    const soilMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x5c3c24,
        bumpMap: textures.soilBump,
        bumpScale: 0.055,
        roughness: 0.94,
      }),
    );

    // 1. Ploughed Vidarbha soil base with parallel furrows
    const soilSlab = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.52, 1.62, 0.18, 48)),
      soilMat,
    );
    soilSlab.position.y = -0.68;
    sceneGroup.add(soilSlab);

    for (let f = -4; f <= 4; f++) {
      const furrow = new THREE.Mesh(
        trackGeo(new THREE.CapsuleGeometry(0.038, 2.35, 8, 12)),
        soilMat,
      );
      furrow.rotation.z = Math.PI / 2;
      furrow.position.set(0, -0.58, f * 0.25);
      sceneGroup.add(furrow);
    }

    // 2. Two Detailed Indian Zebu Bullocks (Bail-Jodi) pulling together in front (+X direction)
    const bullockGroups: THREE.Group[] = [];
    const legGeo = trackGeo(new THREE.CylinderGeometry(0.042, 0.032, 0.46, 12));
    const hoofGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.042, 0.06, 10));
    const hornCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.02, 0.1, -0.11),
      new THREE.Vector3(0.08, 0.22, -0.14),
    ]);
    const hornCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.02, 0.1, 0.11),
      new THREE.Vector3(0.08, 0.22, 0.14),
    ]);
    const hornGeoL = trackGeo(new THREE.TubeGeometry(hornCurveL, 14, 0.022, 8, false));
    const hornGeoR = trackGeo(new THREE.TubeGeometry(hornCurveR, 14, 0.022, 8, false));

    [-0.38, 0.38].forEach((zOff, bIdx) => {
      const ox = new THREE.Group();
      ox.position.set(0.62, -0.16, zOff);

      // Muscular torso
      const torso = new THREE.Mesh(
        trackGeo(new THREE.CapsuleGeometry(0.18, 0.46, 16, 24)),
        bullockCreamMat,
      );
      torso.rotation.z = Math.PI / 2;
      ox.add(torso);

      // Iconic Indian zebu shoulder hump
      const hump = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.13, 18, 14)), bullockCreamMat);
      hump.position.set(0.16, 0.17, 0);
      hump.scale.set(1.1, 0.95, 0.85);
      ox.add(hump);

      // Neck & gentle dewlap
      const neck = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.11, 0.15, 0.26, 16)),
        bullockCreamMat,
      );
      neck.position.set(0.32, 0.06, 0);
      neck.rotation.z = -0.65;
      ox.add(neck);

      const dewlap = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.09, 12, 10)), bullockShadeMat);
      dewlap.position.set(0.3, -0.08, 0);
      dewlap.scale.set(1.3, 0.8, 0.6);
      ox.add(dewlap);

      // Festive red rope collar & small brass bell
      const collar = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.135, 0.022, 10, 24)), ropeRedMat);
      collar.position.set(0.28, 0.05, 0);
      collar.rotation.y = Math.PI / 2;
      collar.rotation.x = 0.35;
      ox.add(collar);

      const bell = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.032, 0.06, 12)), goldMat);
      bell.position.set(0.33, -0.09, 0);
      ox.add(bell);

      // Sculpted head, muzzle, ears & curved horns
      const head = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.22, 0.16, 0.15)), bullockCreamMat);
      head.position.set(0.46, 0.13, 0);
      head.rotation.z = -0.22;
      ox.add(head);

      const muzzle = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.075, 14, 12)), bullockShadeMat);
      muzzle.position.set(0.57, 0.09, 0);
      muzzle.scale.set(1.1, 0.85, 0.9);
      ox.add(muzzle);

      // Curved zebu horns with brass/red tips
      const hL = new THREE.Mesh(hornGeoL, hornMat);
      hL.position.set(0.44, 0.2, -0.04);
      const hR = new THREE.Mesh(hornGeoR, hornMat);
      hR.position.set(0.44, 0.2, 0.04);
      ox.add(hL, hR);

      // Drooping ears
      [-0.095, 0.095].forEach((ez) => {
        const ear = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.055, 10, 8)), bullockShadeMat);
        ear.position.set(0.41, 0.15, ez);
        ear.scale.set(0.5, 0.45, 1.35);
        ox.add(ear);
      });

      // 4 articulated legs with dark hooves
      const legCoords: [number, number][] = [
        [0.2, -0.1],
        [0.2, 0.1],
        [-0.22, -0.1],
        [-0.22, 0.1],
      ];
      legCoords.forEach(([lx, lz], lIdx) => {
        const leg = new THREE.Mesh(legGeo, bullockCreamMat);
        const stride = (lIdx + bIdx) % 2 === 0 ? 0.14 : -0.14;
        leg.position.set(lx, -0.24, lz);
        leg.rotation.z = stride;
        ox.add(leg);

        const hoof = new THREE.Mesh(hoofGeo, hornMat);
        hoof.position.set(lx - Math.sin(stride) * 0.22, -0.45, lz);
        ox.add(hoof);
      });

      // Swishing tail
      const tailCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.34, 0.06, 0),
        new THREE.Vector3(-0.44, -0.06, 0.02),
        new THREE.Vector3(-0.46, -0.26, 0),
      ]);
      const tail = new THREE.Mesh(
        trackGeo(new THREE.TubeGeometry(tailCurve, 12, 0.015, 6, false)),
        bullockShadeMat,
      );
      ox.add(tail);

      sceneGroup.add(ox);
      bullockGroups.push(ox);
    });

    // 3. Carved Old Indian Wooden Yoke (Ju) across both bullocks' necks
    const yoke = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 1.18, 16)),
      oldWoodMat,
    );
    yoke.rotation.x = Math.PI / 2;
    yoke.position.set(0.84, 0.02, 0);
    sceneGroup.add(yoke);

    // Wooden yoke pegs (shivla) framing each neck
    [-0.52, -0.24, 0.24, 0.52].forEach((pz) => {
      const peg = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.24, 8)),
        darkWoodMat,
      );
      peg.position.set(0.84, -0.07, pz);
      sceneGroup.add(peg);
    });

    // 4. Long Wooden Draught Pole (Is) connecting the Yoke back to the Wooden Plough & Cart Frame
    const draughtPole = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.038, 0.046, 1.56, 14)),
      oldWoodMat,
    );
    draughtPole.rotation.z = Math.PI / 2 + 0.14;
    draughtPole.position.set(0.1, -0.1, 0);
    sceneGroup.add(draughtPole);

    // 5. Traditional Old Indian Wooden Plough (Nangar) + Weathered Wooden Cart Bed & Spoked Wheels
    const ploughCart = new THREE.Group();
    ploughCart.position.set(-0.62, -0.22, 0);

    // Heavy wooden cart/plough plank deck & side rails
    const deck = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.86, 0.07, 0.72)), oldWoodMat);
    deck.position.set(0, 0.05, 0);
    ploughCart.add(deck);

    // Side wooden lattice rails
    [-0.34, 0.34].forEach((rz) => {
      const topRail = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.88, 0.045, 0.045)), darkWoodMat);
      topRail.position.set(0, 0.3, rz);
      ploughCart.add(topRail);

      [-0.36, -0.12, 0.12, 0.36].forEach((rx) => {
        const post = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.04, 0.26, 0.04)), oldWoodMat);
        post.position.set(rx, 0.18, rz);
        ploughCart.add(post);
      });
    });

    // Wooden plough shoe & forged dark-iron ploughshare (Phal) cutting into the soil furrow underneath
    const ploughBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 0.1, 0.12)), darkWoodMat);
    ploughBody.position.set(0.05, -0.26, 0);
    ploughBody.rotation.z = -0.18;
    ploughCart.add(ploughBody);

    const ironShare = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(0.075, 0.34, 4)), forgedIronMat);
    ironShare.position.set(0.26, -0.32, 0);
    ironShare.rotation.z = -Math.PI / 2 - 0.15;
    ironShare.scale.set(1, 1, 0.55);
    ploughCart.add(ironShare);

    // Upright curved wooden plough stilt handle (Rumane) at the rear
    const handlePost = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.032, 0.04, 0.72, 12)),
      darkWoodMat,
    );
    handlePost.position.set(-0.32, 0.14, 0);
    handlePost.rotation.z = 0.28;
    ploughCart.add(handlePost);

    const handleGrip = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 0.32, 10)),
      oldWoodMat,
    );
    handleGrip.rotation.x = Math.PI / 2;
    handleGrip.position.set(-0.42, 0.46, 0);
    ploughCart.add(handleGrip);

    // Wooden axle
    const axle = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.96, 14)),
      darkWoodMat,
    );
    axle.rotation.x = Math.PI / 2;
    axle.position.set(0, -0.02, 0);
    ploughCart.add(axle);

    // Two large traditional 12-spoke wooden bullock-cart wheels with forged iron rims
    const wheels: THREE.Group[] = [];
    const rimWoodGeo = trackGeo(new THREE.TorusGeometry(0.36, 0.036, 12, 36));
    const rimIronGeo = trackGeo(new THREE.TorusGeometry(0.395, 0.012, 8, 36));
    const hubGeo = trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.12, 16));
    const spokeGeo = trackGeo(new THREE.CylinderGeometry(0.016, 0.02, 0.7, 8));

    [-0.45, 0.45].forEach((wz) => {
      const wheel = new THREE.Group();
      wheel.position.set(0, -0.02, wz);

      wheel.add(new THREE.Mesh(rimWoodGeo, oldWoodMat));
      wheel.add(new THREE.Mesh(rimIronGeo, forgedIronMat));

      const hub = new THREE.Mesh(hubGeo, darkWoodMat);
      hub.rotation.x = Math.PI / 2;
      wheel.add(hub);

      for (let s = 0; s < 6; s++) {
        const spoke = new THREE.Mesh(spokeGeo, oldWoodMat);
        spoke.rotation.z = (s * Math.PI) / 6;
        wheel.add(spoke);
      }

      ploughCart.add(wheel);
      wheels.push(wheel);
    });

    sceneGroup.add(ploughCart);

    sceneGroup.scale.setScalar(0.86);
    sceneGroup.rotation.set(0.18, -0.52, 0);
    group.add(sceneGroup);

    update = (t) => {
      sceneGroup.rotation.y = -0.52 + Math.sin(t * 0.35) * 0.48;
      // Gentle walking stride bob for the two bullocks
      bullockGroups.forEach((ox, idx) => {
        ox.position.y = -0.16 + Math.sin(t * 3.2 + idx * Math.PI) * 0.022;
      });
      // Slow rolling spoked wooden cart wheels
      wheels.forEach((w) => {
        w.rotation.z = -t * 0.9;
      });
    };
  } else if (kind === "field-craft") {
    // "How We Work" Hero Diorama: Living Rhizome Root System in Cross-Section Soil + Organic Fertilizer Pour +
    // Traditional Curved Indian Harvest Sickle (Vila) + Assisting Farm Bullock
    const craftGroup = new THREE.Group();

    const woodMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x6e4522, roughness: 0.84, metalness: 0.05 }),
    );
    const ironMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x43484c, roughness: 0.35, metalness: 0.82 }),
    );
    const oxCreamMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xf0e7d6, roughness: 0.68 }),
    );
    const hornMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x3b2d22, roughness: 0.45 }),
    );
    const fertMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x2d7a4f, roughness: 0.45, metalness: 0.1 }),
    );
    const fertGoldMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xe6a122, roughness: 0.4, metalness: 0.25 }),
    );

    // 1. Cutaway Vidarbha black-soil bed showing the living rhizome & deep fibrous root system
    const soilBed = new THREE.Mesh(
      trackGeo(createOrganicSoilMoundGeo(1.18, 1.32, 0.36)),
      blackSoilMat,
    );
    soilBed.position.y = -0.46;
    craftGroup.add(soilBed);

    // Detailed ginger/turmeric rhizome hand with deep spreading rootlets & green shoots
    const rhizomeRoot = createDetailedGingerHand(trackGeo, trackMat, {
      withShoots: true,
      withRootlets: true,
      scale: 0.72,
    });
    rhizomeRoot.position.set(-0.08, -0.14, 0.16);
    rhizomeRoot.rotation.set(0.15, -0.35, 0.05);
    craftGroup.add(rhizomeRoot);

    // Extra deep branching fibrous roots cascading down the front soil cutaway
    const rootMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xd6b882, roughness: 0.78 }),
    );
    [-0.3, -0.12, 0.06, 0.22].forEach((rx, idx) => {
      const rCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(rx, -0.18, 0.25),
        new THREE.Vector3(rx + (idx % 2 === 0 ? -0.08 : 0.08), -0.44, 0.46),
        new THREE.Vector3(rx + (idx % 2 === 0 ? 0.06 : -0.06), -0.72, 0.38),
      ]);
      const rMesh = new THREE.Mesh(
        trackGeo(new THREE.TubeGeometry(rCurve, 16, 0.016, 8, false)),
        rootMat,
      );
      craftGroup.add(rMesh);
    });

    // 2. Organic Fertilizer Scoop pouring nutrient granules onto the rhizome soil
    const scoopGroup = new THREE.Group();
    const scoopCup = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.16, 0.12, 0.34, 18, 1, true)),
      terracottaMat,
    );
    scoopCup.rotation.z = Math.PI / 2;
    const scoopHandle = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.025, 0.028, 0.28, 10)),
      woodMat,
    );
    scoopHandle.rotation.z = Math.PI / 2;
    scoopHandle.position.x = 0.28;
    scoopGroup.add(scoopCup, scoopHandle);
    scoopGroup.position.set(0.68, 0.62, 0.05);
    scoopGroup.rotation.set(0.1, -0.2, 0.65);
    craftGroup.add(scoopGroup);

    // Falling organic nutrient / fertilizer granules streaming down onto the soil
    const granules: THREE.Mesh[] = [];
    const granGeo = trackGeo(new THREE.DodecahedronGeometry(0.032, 0));
    for (let i = 0; i < 10; i++) {
      const g = new THREE.Mesh(granGeo, i % 2 === 0 ? fertGoldMat : fertMat);
      const tNorm = i / 9;
      g.position.set(
        0.5 - tNorm * 0.36 + Math.sin(i * 2.1) * 0.06,
        0.46 - tNorm * 0.62,
        0.06 + Math.cos(i * 1.7) * 0.08,
      );
      craftGroup.add(g);
      granules.push(g);
    }

    // 3. Traditional Curved Indian Iron Harvest Sickle (Vila) with Wooden Handle resting on the right
    const sickleGroup = new THREE.Group();
    const sickleHandle = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.038, 0.045, 0.38, 14)),
      woodMat,
    );
    sickleHandle.position.set(0, -0.18, 0);
    const bladeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.0, 0),
      new THREE.Vector3(-0.08, 0.26, 0),
      new THREE.Vector3(0.08, 0.5, 0),
      new THREE.Vector3(0.36, 0.56, 0),
      new THREE.Vector3(0.56, 0.42, 0),
    ]);
    const sickleBlade = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(bladeCurve, 28, 0.028, 8, false)),
      ironMat,
    );
    sickleBlade.scale.set(1, 1, 0.35);
    sickleGroup.add(sickleHandle, sickleBlade);
    sickleGroup.position.set(0.62, -0.12, 0.44);
    sickleGroup.rotation.set(0.35, -0.65, -0.35);
    craftGroup.add(sickleGroup);

    // 4. Assisting Indian Farm Bullock standing beside the soil bed (natural animal-assisted farming)
    const ox = new THREE.Group();
    const oxBody = new THREE.Mesh(
      trackGeo(new THREE.CapsuleGeometry(0.14, 0.34, 14, 20)),
      oxCreamMat,
    );
    oxBody.rotation.z = Math.PI / 2;
    const oxHump = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.1, 14, 12)), oxCreamMat);
    oxHump.position.set(0.12, 0.13, 0);
    const oxHead = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.18, 0.13, 0.12)), oxCreamMat);
    oxHead.position.set(0.32, 0.1, 0);
    const oxHornGeo = trackGeo(new THREE.ConeGeometry(0.02, 0.14, 8));
    [-0.06, 0.06].forEach((hz) => {
      const horn = new THREE.Mesh(oxHornGeo, hornMat);
      horn.position.set(0.32, 0.2, hz);
      horn.rotation.x = hz > 0 ? 0.45 : -0.45;
      ox.add(horn);
    });
    const oxLegGeo = trackGeo(new THREE.CylinderGeometry(0.03, 0.024, 0.32, 10));
    [
      [0.14, -0.07],
      [0.14, 0.07],
      [-0.14, -0.07],
      [-0.14, 0.07],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(oxLegGeo, oxCreamMat);
      leg.position.set(lx, -0.18, lz);
      ox.add(leg);
    });
    ox.add(oxBody, oxHump, oxHead);
    ox.position.set(-0.78, -0.06, -0.36);
    ox.rotation.y = 0.55;
    craftGroup.add(ox);

    craftGroup.scale.setScalar(0.92);
    group.add(craftGroup);

    update = (t) => {
      craftGroup.rotation.y = Math.sin(t * 0.42) * 0.48;
      scoopGroup.rotation.z = 0.65 + Math.sin(t * 1.8) * 0.08;
      granules.forEach((g, idx) => {
        const phase = ((t * 0.65 + idx * 0.1) % 1);
        g.position.y = 0.46 - phase * 0.62;
        g.position.x = 0.5 - phase * 0.36 + Math.sin(idx * 2.1) * 0.05;
      });
    };
  } else if (kind === "india-usa-map") {
    // High-poly 3D USA & India relief silhouettes connected by a golden flight arc & miniature airplane
    const mapScene = new THREE.Group();

    const usaMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x235a68, roughness: 0.4, metalness: 0.14 }),
    );
    const oceanBaseMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2c6f7e,
        roughness: 0.45,
        metalness: 0.1,
        transparent: true,
        opacity: 0.18,
      }),
    );

    // Subtle ocean disc beneath both continents
    const oceanDisc = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.52, 1.56, 0.06, 48)),
      oceanBaseMat,
    );
    oceanDisc.position.y = -0.34;
    mapScene.add(oceanDisc);

    // 1. Stylized sculpted USA silhouette (left side)
    const usaShape = new THREE.Shape();
    usaShape.moveTo(-0.58, 0.34); // Pacific NW
    usaShape.lineTo(-0.08, 0.36); // Northern border
    usaShape.lineTo(0.28, 0.28); // Great Lakes
    usaShape.lineTo(0.56, 0.34); // New England
    usaShape.lineTo(0.46, 0.02); // East Coast
    usaShape.lineTo(0.38, -0.28); // Florida
    usaShape.lineTo(0.24, -0.14); // Gulf
    usaShape.lineTo(0.02, -0.32); // Texas
    usaShape.lineTo(-0.24, -0.18); // Southwest
    usaShape.lineTo(-0.54, -0.14); // California
    usaShape.closePath();

    const usaGeo = trackGeo(
      new THREE.ExtrudeGeometry(usaShape, {
        depth: 0.16,
        curveSegments: 20,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.03,
        bevelSegments: 6,
      }),
    );
    usaGeo.rotateX(-Math.PI / 2);
    const usaMesh = new THREE.Mesh(usaGeo, usaMat);
    usaMesh.position.set(-0.78, -0.26, 0.04);
    mapScene.add(usaMesh);

    // 2. Stylized sculpted India silhouette (right side)
    const indiaShape = new THREE.Shape();
    indiaShape.moveTo(0.0, 0.56); // Kashmir / North
    indiaShape.lineTo(0.16, 0.32); // Himalayas
    indiaShape.lineTo(0.42, 0.24); // Northeast
    indiaShape.lineTo(0.3, 0.06); // Bengal
    indiaShape.lineTo(0.18, -0.24); // East Coast
    indiaShape.lineTo(0.0, -0.58); // Kanyakumari / South tip
    indiaShape.lineTo(-0.18, -0.24); // West Coast / Konkan
    indiaShape.lineTo(-0.34, 0.02); // Gujarat
    indiaShape.lineTo(-0.22, 0.24); // Rajasthan / Punjab
    indiaShape.closePath();

    const indiaGeo = trackGeo(
      new THREE.ExtrudeGeometry(indiaShape, {
        depth: 0.16,
        curveSegments: 20,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.03,
        bevelSegments: 6,
      }),
    );
    indiaGeo.rotateX(-Math.PI / 2);
    const indiaMesh = new THREE.Mesh(indiaGeo, forestMat);
    indiaMesh.position.set(0.84, -0.26, 0.04);
    mapScene.add(indiaMesh);

    // Location pins on USA & India (Vidarbha)
    const pinGeo = trackGeo(new THREE.ConeGeometry(0.075, 0.26, 24));
    const headGeo = trackGeo(new THREE.SphereGeometry(0.085, 24, 18));

    const usaPinPos = new THREE.Vector3(-0.72, 0.06, 0.0);
    const uPin = new THREE.Mesh(pinGeo, terracottaMat);
    uPin.rotation.x = Math.PI;
    uPin.position.copy(usaPinPos);
    const uHead = new THREE.Mesh(headGeo, terracottaMat);
    uHead.position.set(usaPinPos.x, 0.2, usaPinPos.z);

    const indiaPinPos = new THREE.Vector3(0.82, 0.06, 0.04);
    const iPin = new THREE.Mesh(pinGeo, goldMat);
    iPin.rotation.x = Math.PI;
    iPin.position.copy(indiaPinPos);
    const iHead = new THREE.Mesh(headGeo, turmericInsideMat);
    iHead.position.set(indiaPinPos.x, 0.2, indiaPinPos.z);

    mapScene.add(uPin, uHead, iPin, iHead);

    // Elevated golden flight arc bridging India & USA
    const flightCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(usaPinPos.x, 0.18, usaPinPos.z),
      new THREE.Vector3(0.05, 1.18, -0.18),
      new THREE.Vector3(indiaPinPos.x, 0.18, indiaPinPos.z),
    );
    const arcGeo = trackGeo(new THREE.TubeGeometry(flightCurve, 64, 0.026, 16, false));
    const arcMesh = new THREE.Mesh(arcGeo, goldMat);
    mapScene.add(arcMesh);

    // Sleek miniature 3D golden airplane flying along the arc
    const planeGroup = new THREE.Group();
    const fuselageGeo = trackGeo(new THREE.CapsuleGeometry(0.04, 0.22, 10, 16));
    fuselageGeo.rotateX(Math.PI / 2);
    const fuselage = new THREE.Mesh(fuselageGeo, turmericInsideMat);
    const wingGeo = trackGeo(new THREE.BoxGeometry(0.32, 0.015, 0.08));
    const wing = new THREE.Mesh(wingGeo, goldMat);
    wing.position.z = -0.02;
    const tailGeo = trackGeo(new THREE.BoxGeometry(0.12, 0.014, 0.05));
    const tail = new THREE.Mesh(tailGeo, goldMat);
    tail.position.z = -0.12;
    planeGroup.add(fuselage, wing, tail);
    mapScene.add(planeGroup);

    mapScene.rotation.x = 0.34;
    group.add(mapScene);

    const lookTarget = new THREE.Vector3();
    update = (t) => {
      mapScene.rotation.y = Math.sin(t * 0.4) * 0.42;
      // Smooth back-and-forth flight between India & USA
      const phase = (t * 0.24) % 2;
      const u = phase <= 1 ? phase : 2 - phase;
      flightCurve.getPointAt(u, planeGroup.position);
      const nextU = Math.min(1, Math.max(0, u + (phase <= 1 ? 0.02 : -0.02)));
      flightCurve.getPointAt(nextU, lookTarget);
      planeGroup.lookAt(lookTarget);
      iHead.scale.setScalar(1 + Math.sin(t * 2.8) * 0.14);
    };
  } else if (kind === "contact-connect") {
    // Contact Page 3D Emblem: Emerald WhatsApp-style speech bubble + Golden Mail Envelope orbiting gently
    const contactGroup = new THREE.Group();

    // Rounded emerald message bubble
    const bubbleShape = new THREE.Shape();
    const bw = 0.68;
    const bh = 0.46;
    const br = 0.18;
    bubbleShape.moveTo(-bw + br, -bh);
    bubbleShape.lineTo(-0.22, -bh);
    bubbleShape.lineTo(-0.46, -bh - 0.22); // speech tail
    bubbleShape.lineTo(-0.02, -bh);
    bubbleShape.lineTo(bw - br, -bh);
    bubbleShape.quadraticCurveTo(bw, -bh, bw, -bh + br);
    bubbleShape.lineTo(bw, bh - br);
    bubbleShape.quadraticCurveTo(bw, bh, bw - br, bh);
    bubbleShape.lineTo(-bw + br, bh);
    bubbleShape.quadraticCurveTo(-bw, bh, -bw, bh - br);
    bubbleShape.lineTo(-bw, -bh + br);
    bubbleShape.quadraticCurveTo(-bw, -bh, -bw + br, -bh);

    const bubbleGeo = trackGeo(
      new THREE.ExtrudeGeometry(bubbleShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.045,
        bevelSize: 0.04,
        bevelSegments: 6,
      }),
    );
    bubbleGeo.translate(0, 0, -0.08);
    const bubble = new THREE.Mesh(bubbleGeo, reagentMat);
    bubble.position.set(-0.26, 0.18, 0.12);
    contactGroup.add(bubble);

    // Three cream message dots inside the speech bubble
    const dotMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xf8f5ee, roughness: 0.3 }));
    const dotGeo = trackGeo(new THREE.SphereGeometry(0.065, 20, 16));
    [-0.22, 0, 0.22].forEach((dx) => {
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.set(-0.26 + dx, 0.18, 0.24);
      contactGroup.add(dot);
    });

    // Sleek golden mail envelope nestled beside the speech bubble
    const envGroup = new THREE.Group();
    const envBody = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.92, 0.6, 0.1)), goldMat);
    const flapGeo = trackGeo(new THREE.ConeGeometry(0.48, 0.32, 3));
    flapGeo.rotateZ(Math.PI);
    flapGeo.scale(1.3, 1, 0.12);
    const flap = new THREE.Mesh(flapGeo, terracottaMat);
    flap.position.set(0, 0.14, 0.055);
    envGroup.add(envBody, flap);
    envGroup.position.set(0.56, -0.24, -0.18);
    envGroup.rotation.set(0.12, -0.35, -0.12);
    contactGroup.add(envGroup);

    group.add(contactGroup);

    update = (t) => {
      contactGroup.rotation.y = Math.sin(t * 0.45) * 0.45;
      bubble.position.y = 0.18 + Math.sin(t * 1.4) * 0.06;
      envGroup.position.y = -0.24 + Math.cos(t * 1.4) * 0.06;
    };
  } else {
    // High-poly woven bamboo harvest basket (टोपली) overflowing with curved knobby turmeric & ginger
    const basketGeo = trackGeo(new THREE.CylinderGeometry(0.96, 0.62, 0.72, 48, 8, false));
    const basket = new THREE.Mesh(basketGeo, basketMat);
    basket.position.y = -0.28;
    group.add(basket);

    // Double braided rim
    const rimGeo = trackGeo(new THREE.TorusGeometry(0.97, 0.06, 20, 64));
    const rim = new THREE.Mesh(rimGeo, terracottaMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.07;
    group.add(rim);

    const lowerBandGeo = trackGeo(new THREE.TorusGeometry(0.82, 0.028, 16, 56));
    const lowerBand = new THREE.Mesh(lowerBandGeo, blackSoilMat);
    lowerBand.rotation.x = Math.PI / 2;
    lowerBand.position.y = -0.26;
    group.add(lowerBand);

    // Overflowing pile of detailed multi-branched Ginger Hands & Vibrant Turmeric Clusters
    const bGinger1 = createDetailedGingerHand(trackGeo, trackMat, {
      withShoots: true,
      withRootlets: false,
      scale: 0.64,
    });
    bGinger1.position.set(-0.24, 0.22, 0.18);
    bGinger1.rotation.set(0.22, 0.45, 0.18);
    group.add(bGinger1);

    const bGinger2 = createDetailedGingerHand(trackGeo, trackMat, {
      withShoots: false,
      withRootlets: false,
      scale: 0.58,
    });
    bGinger2.position.set(0.28, 0.24, -0.18);
    bGinger2.rotation.set(-0.18, 2.35, -0.15);
    group.add(bGinger2);

    const bTurmeric1 = createDetailedTurmericCluster(trackGeo, trackMat, 0.62);
    bTurmeric1.position.set(0.26, 0.2, 0.24);
    bTurmeric1.rotation.set(0.15, -0.65, 0.12);
    group.add(bTurmeric1);

    const bTurmeric2 = createDetailedTurmericCluster(trackGeo, trackMat, 0.56);
    bTurmeric2.position.set(-0.22, 0.22, -0.24);
    bTurmeric2.rotation.set(-0.2, 1.4, -0.18);
    group.add(bTurmeric2);

    // Fresh veined leaves tucked into the harvest basket
    const garnishGeo = trackGeo(createBotanicalLeafGeo(0.85, 0.28));
    const gLeaf1 = new THREE.Mesh(garnishGeo, leafMat);
    gLeaf1.position.set(-0.46, 0.14, -0.12);
    gLeaf1.rotation.set(0.25, 0.6, 0.42);
    const gLeaf2 = new THREE.Mesh(garnishGeo, leafMat);
    gLeaf2.position.set(0.45, 0.14, -0.18);
    gLeaf2.scale.setScalar(0.82);
    gLeaf2.rotation.set(0.2, -0.8, -0.38);
    group.add(gLeaf1, gLeaf2);

    update = (t) => {
      group.rotation.y = t * 0.38;
      group.position.y = Math.sin(t * 1.1) * 0.055;
    };
  }

  return {
    group,
    update,
    dispose: () => {
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
    },
  };
}

/**
 * Self-contained, viewport-managed high-fidelity Three.js canvas for Vidarbha farm & crop 3D objects.
 * Lazily mounts WebGL only when near the viewport and disposes when scrolled away.
 */
export function FarmScene3D({
  kind,
  className = "h-48 w-48",
  ambient = false,
  speed = 1,
}: FarmScene3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setNearViewport(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: "220px 0px 220px 0px", threshold: 0.01 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!nearViewport) return;
    const container = wrapperRef.current;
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
    const width = container.clientWidth || 200;
    const height = container.clientHeight || 200;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / Math.max(height, 1), 0.1, 40);
    camera.position.set(0, 0.55, 4.15);
    camera.lookAt(0, 0, 0);

    // Rich hemisphere + 3-point studio lighting
    const hemi = new THREE.HemisphereLight(0xfff8e7, 0x3b2e22, 1.0);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight(0xffe0a3, 1.8);
    sunLight.position.set(4, 6, 5);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0x4ea874, 0.9);
    fillLight.position.set(-4, -2, 3);
    scene.add(fillLight);

    const model = buildModel(kind);
    scene.add(model.group);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    ro.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;

    if (reducedMotion) {
      model.update(0.7);
      renderer.render(scene, camera);
    } else {
      const animate = () => {
        frameId = window.requestAnimationFrame(animate);
        model.update(clock.getElapsedTime() * speed);
        renderer.render(scene, camera);
      };
      animate();
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      ro.disconnect();
      model.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [nearViewport, kind, speed]);

  return (
    <div
      ref={wrapperRef}
      className={`${ambient ? "pointer-events-none select-none" : ""} ${className}`}
      aria-hidden="true"
    />
  );
}
