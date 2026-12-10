import * as THREE from "three";

type TextureCache = {
  rhizomeBump: THREE.CanvasTexture;
  gingerColorMap: THREE.CanvasTexture;
  gingerCutMap: THREE.CanvasTexture;
  turmericColorMap: THREE.CanvasTexture;
  turmericCutMap: THREE.CanvasTexture;
  soilBump: THREE.CanvasTexture;
  leafMap: THREE.CanvasTexture;
  basketMap: THREE.CanvasTexture;
  crtScreenMap: THREE.CanvasTexture;
  proteinWrapperMap: THREE.CanvasTexture;
};

let cachedTextures: TextureCache | null = null;

/**
 * Generates rich procedural CanvasTextures once and caches them for all
 * Three.js scenes (zero external image downloads).
 */
export function getFarmTextures(): TextureCache {
  if (cachedTextures) return cachedTextures;

  // 1. High-detail Rhizome annular growth rings + fibrous papery skin bump texture
  const rCanvas = document.createElement("canvas");
  rCanvas.width = 512;
  rCanvas.height = 512;
  const rCtx = rCanvas.getContext("2d")!;
  rCtx.fillStyle = "#808080";
  rCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 38) {
    const grad = rCtx.createLinearGradient(0, y, 0, y + 14);
    grad.addColorStop(0, "#3b3b3b");
    grad.addColorStop(0.45, "#cccccc");
    grad.addColorStop(1, "#6d6d6d");
    rCtx.fillStyle = grad;
    rCtx.fillRect(0, y, 512, 12);
  }
  for (let i = 0; i < 1800; i++) {
    const shade = 88 + Math.floor(Math.random() * 82);
    rCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    rCtx.fillRect(Math.random() * 512, Math.random() * 512, 2 + Math.random() * 3, 6 + Math.random() * 14);
  }
  const rhizomeBump = new THREE.CanvasTexture(rCanvas);
  rhizomeBump.wrapS = THREE.RepeatWrapping;
  rhizomeBump.wrapT = THREE.RepeatWrapping;

  // 2. Vibrant Fresh Ginger Skin Color Texture (golden-honey ochre + warm sienna nodal rings + papery sheen + blush tip)
  const gcCanvas = document.createElement("canvas");
  gcCanvas.width = 512;
  gcCanvas.height = 512;
  const gcCtx = gcCanvas.getContext("2d")!;
  const gcGrad = gcCtx.createLinearGradient(0, 0, 0, 512);
  gcGrad.addColorStop(0, "#e5b776"); // young creamy-gold tip
  gcGrad.addColorStop(0.18, "#d99d4e"); // warm honey ginger
  gcGrad.addColorStop(0.65, "#c6863c"); // rich golden-tan midbody
  gcGrad.addColorStop(1, "#a6682c"); // earthy base
  gcCtx.fillStyle = gcGrad;
  gcCtx.fillRect(0, 0, 512, 512);

  // Subtle rosy-coral blush near top growing bud
  const blushGrad = gcCtx.createLinearGradient(0, 0, 0, 105);
  blushGrad.addColorStop(0, "rgba(218, 118, 108, 0.42)");
  blushGrad.addColorStop(1, "rgba(218, 118, 108, 0)");
  gcCtx.fillStyle = blushGrad;
  gcCtx.fillRect(0, 0, 512, 105);

  // Distinct papery annular node rings
  for (let y = 26; y < 500; y += 38) {
    gcCtx.fillStyle = "rgba(116, 62, 22, 0.48)";
    gcCtx.fillRect(0, y, 512, 4);
    gcCtx.fillStyle = "rgba(248, 222, 170, 0.34)";
    gcCtx.fillRect(0, y + 4, 512, 5);
  }
  // Fine longitudinal ginger skin fibers & subtle speckles
  for (let i = 0; i < 1600; i++) {
    gcCtx.fillStyle =
      i % 3 === 0 ? "rgba(255, 232, 182, 0.16)" : "rgba(112, 60, 20, 0.14)";
    gcCtx.fillRect(Math.random() * 512, Math.random() * 512, 1.8, 8 + Math.random() * 18);
  }
  const gingerColorMap = new THREE.CanvasTexture(gcCanvas);
  gingerColorMap.wrapS = THREE.RepeatWrapping;
  gingerColorMap.wrapT = THREE.ClampToEdgeWrapping;
  gingerColorMap.colorSpace = THREE.SRGBColorSpace;

  // 3. Fresh Sliced Ginger Cross-Section (juicy bright lemon-gold interior with fibrous ring)
  const gCutCanvas = document.createElement("canvas");
  gCutCanvas.width = 256;
  gCutCanvas.height = 256;
  const gCutCtx = gCutCanvas.getContext("2d")!;
  const gRad = gCutCtx.createRadialGradient(128, 128, 8, 128, 128, 126);
  gRad.addColorStop(0, "#fff4a8");
  gRad.addColorStop(0.55, "#f5da66");
  gRad.addColorStop(0.74, "#dfba3d"); // fibrous cortex ring
  gRad.addColorStop(0.88, "#f0d46a");
  gRad.addColorStop(1, "#b57430"); // outer skin rim
  gCutCtx.fillStyle = gRad;
  gCutCtx.fillRect(0, 0, 256, 256);
  // Subtle vascular dots
  for (let i = 0; i < 95; i++) {
    const a = Math.random() * Math.PI * 2;
    const rad = 18 + Math.random() * 82;
    gCutCtx.fillStyle = "rgba(195, 145, 30, 0.35)";
    gCutCtx.beginPath();
    gCutCtx.arc(128 + Math.cos(a) * rad, 128 + Math.sin(a) * rad, 1.8, 0, Math.PI * 2);
    gCutCtx.fill();
  }
  const gingerCutMap = new THREE.CanvasTexture(gCutCanvas);
  gingerCutMap.colorSpace = THREE.SRGBColorSpace;

  // 4. Vibrant Turmeric Skin Color Texture (deep burnt-saffron & warm amber with dark rings)
  const tcCanvas = document.createElement("canvas");
  tcCanvas.width = 512;
  tcCanvas.height = 512;
  const tcCtx = tcCanvas.getContext("2d")!;
  const tcGrad = tcCtx.createLinearGradient(0, 0, 0, 512);
  tcGrad.addColorStop(0, "#f2a922");
  tcGrad.addColorStop(0.45, "#df8312");
  tcGrad.addColorStop(1, "#b85c0b");
  tcCtx.fillStyle = tcGrad;
  tcCtx.fillRect(0, 0, 512, 512);
  for (let y = 24; y < 500; y += 34) {
    tcCtx.fillStyle = "rgba(110, 42, 6, 0.52)";
    tcCtx.fillRect(0, y, 512, 4);
    tcCtx.fillStyle = "rgba(255, 204, 96, 0.32)";
    tcCtx.fillRect(0, y + 4, 512, 4);
  }
  const turmericColorMap = new THREE.CanvasTexture(tcCanvas);
  turmericColorMap.wrapS = THREE.RepeatWrapping;
  turmericColorMap.wrapT = THREE.ClampToEdgeWrapping;
  turmericColorMap.colorSpace = THREE.SRGBColorSpace;

  // 5. Vivid Sliced Turmeric Cross-Section (glowing saffron-vermilion interior)
  const tCutCanvas = document.createElement("canvas");
  tCutCanvas.width = 256;
  tCutCanvas.height = 256;
  const tCutCtx = tCutCanvas.getContext("2d")!;
  const tRad = tCutCtx.createRadialGradient(128, 128, 6, 128, 128, 126);
  tRad.addColorStop(0, "#ffc933");
  tRad.addColorStop(0.48, "#ff9900");
  tRad.addColorStop(0.75, "#e66400");
  tRad.addColorStop(0.9, "#f28a0f");
  tRad.addColorStop(1, "#9c4709");
  tCutCtx.fillStyle = tRad;
  tCutCtx.fillRect(0, 0, 256, 256);
  const turmericCutMap = new THREE.CanvasTexture(tCutCanvas);
  turmericCutMap.colorSpace = THREE.SRGBColorSpace;

  // 6. Crumbly Vidarbha black-cotton soil (Regur) bump texture
  const sCanvas = document.createElement("canvas");
  sCanvas.width = 256;
  sCanvas.height = 256;
  const sCtx = sCanvas.getContext("2d")!;
  sCtx.fillStyle = "#7a7a7a";
  sCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1800; i++) {
    const v = 50 + Math.floor(Math.random() * 145);
    sCtx.fillStyle = `rgb(${v},${v},${v})`;
    sCtx.beginPath();
    sCtx.arc(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 3.5, 0, Math.PI * 2);
    sCtx.fill();
  }
  const soilBump = new THREE.CanvasTexture(sCanvas);
  soilBump.wrapS = THREE.RepeatWrapping;
  soilBump.wrapT = THREE.RepeatWrapping;

  // 7. Botanical turmeric/ginger leaf texture with central midrib & parallel veins
  const lCanvas = document.createElement("canvas");
  lCanvas.width = 256;
  lCanvas.height = 512;
  const lCtx = lCanvas.getContext("2d")!;
  const lGrad = lCtx.createLinearGradient(0, 512, 0, 0);
  lGrad.addColorStop(0, "#15522d");
  lGrad.addColorStop(0.48, "#28824c");
  lGrad.addColorStop(1, "#48ab6c");
  lCtx.fillStyle = lGrad;
  lCtx.fillRect(0, 0, 256, 512);

  lCtx.strokeStyle = "rgba(195, 245, 205, 0.26)";
  lCtx.lineWidth = 1.6;
  for (let y = 30; y < 500; y += 14) {
    lCtx.beginPath();
    lCtx.moveTo(128, y);
    lCtx.quadraticCurveTo(64, y - 16, 4, y - 38);
    lCtx.stroke();
    lCtx.beginPath();
    lCtx.moveTo(128, y);
    lCtx.quadraticCurveTo(192, y - 16, 252, y - 38);
    lCtx.stroke();
  }
  const midGrad = lCtx.createLinearGradient(122, 0, 134, 0);
  midGrad.addColorStop(0, "rgba(180,235,195,0.05)");
  midGrad.addColorStop(0.5, "rgba(220,252,225,0.62)");
  midGrad.addColorStop(1, "rgba(180,235,195,0.05)");
  lCtx.fillStyle = midGrad;
  lCtx.fillRect(122, 0, 12, 512);

  const leafMap = new THREE.CanvasTexture(lCanvas);
  leafMap.colorSpace = THREE.SRGBColorSpace;

  // 8. Woven bamboo / terracotta harvest basket (टोपली) texture
  const bCanvas = document.createElement("canvas");
  bCanvas.width = 256;
  bCanvas.height = 256;
  const bCtx = bCanvas.getContext("2d")!;
  bCtx.fillStyle = "#a85324";
  bCtx.fillRect(0, 0, 256, 256);
  const cell = 16;
  for (let y = 0; y < 256; y += cell) {
    for (let x = 0; x < 256; x += cell) {
      const even = (x / cell + y / cell) % 2 === 0;
      bCtx.fillStyle = even ? "#cf7435" : "#8f431b";
      bCtx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
      bCtx.fillStyle = even ? "rgba(255,220,165,0.2)" : "rgba(40,18,5,0.16)";
      bCtx.fillRect(x + 1, y + 1, cell - 2, 3);
    }
  }
  const basketMap = new THREE.CanvasTexture(bCanvas);
  basketMap.wrapS = THREE.RepeatWrapping;
  basketMap.wrapT = THREE.RepeatWrapping;
  basketMap.repeat.set(3, 1.5);
  basketMap.colorSpace = THREE.SRGBColorSpace;

  // 9. 1983-84 Fortran CRT phosphor-green terminal screen texture
  const cCanvas = document.createElement("canvas");
  cCanvas.width = 256;
  cCanvas.height = 192;
  const cCtx = cCanvas.getContext("2d")!;
  cCtx.fillStyle = "#0a1f14";
  cCtx.fillRect(0, 0, 256, 192);
  cCtx.fillStyle = "rgba(0, 0, 0, 0.25)";
  for (let y = 0; y < 192; y += 4) {
    cCtx.fillRect(0, y, 256, 1.5);
  }
  cCtx.fillStyle = "#4ade80";
  cCtx.font = "bold 16px monospace";
  cCtx.fillText("> FORTRAN 77", 18, 38);
  cCtx.font = "13px monospace";
  cCtx.fillStyle = "#86efac";
  cCtx.fillText("AGRONOMY STAT.F", 18, 66);
  cCtx.fillText("DO 10 I=1, N", 18, 92);
  cCtx.fillText("  YIELD = SUM/N", 18, 114);
  cCtx.fillText("10 CONTINUE", 18, 136);
  cCtx.fillStyle = "#4ade80";
  cCtx.fillRect(18, 152, 12, 16);
  const crtScreenMap = new THREE.CanvasTexture(cCanvas);
  crtScreenMap.colorSpace = THREE.SRGBColorSpace;

  // 10. Crisp Metallic "RiteBite MAX PROTEIN DAILY — CHOCO ALMOND BAR" Upright Foil Wrapper Texture
  const pCanvas = document.createElement("canvas");
  pCanvas.width = 512;
  pCanvas.height = 640;
  const pCtx = pCanvas.getContext("2d")!;

  // Helper for rounded rectangles
  const roundRect = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  // Top half: Deep espresso chocolate brown
  const chocGrad = pCtx.createLinearGradient(0, 0, 512, 340);
  chocGrad.addColorStop(0, "#38150b");
  chocGrad.addColorStop(0.5, "#2b0f07");
  chocGrad.addColorStop(1, "#210a04");
  pCtx.fillStyle = chocGrad;
  pCtx.fillRect(0, 0, 512, 355);

  // Subtle lighter brown horizontal band behind CHOCO ALMOND BAR
  pCtx.fillStyle = "rgba(110, 52, 28, 0.42)";
  pCtx.fillRect(0, 214, 512, 42);

  // Bottom half: Rich RiteBite periwinkle-indigo blue
  const blueGrad = pCtx.createLinearGradient(0, 320, 512, 640);
  blueGrad.addColorStop(0, "#666ab9");
  blueGrad.addColorStop(0.55, "#595da8");
  blueGrad.addColorStop(1, "#484c92");
  pCtx.fillStyle = blueGrad;
  pCtx.fillRect(0, 325, 512, 315);

  // Iconic diagonal X chevron motif across the split seam
  pCtx.save();
  pCtx.fillStyle = "#7a7fd0";
  pCtx.beginPath();
  pCtx.moveTo(0, 290);
  pCtx.lineTo(135, 290);
  pCtx.lineTo(315, 425);
  pCtx.lineTo(195, 425);
  pCtx.closePath();
  pCtx.fill();

  pCtx.beginPath();
  pCtx.moveTo(512, 290);
  pCtx.lineTo(377, 290);
  pCtx.lineTo(197, 425);
  pCtx.lineTo(317, 425);
  pCtx.closePath();
  pCtx.fill();

  // Dark inner X triangle accent
  pCtx.fillStyle = "#2b0f07";
  pCtx.beginPath();
  pCtx.moveTo(155, 290);
  pCtx.lineTo(357, 290);
  pCtx.lineTo(256, 362);
  pCtx.closePath();
  pCtx.fill();
  pCtx.restore();

  // "RiteBite" small logo + white swoosh at top-left
  pCtx.textAlign = "left";
  pCtx.strokeStyle = "rgba(255,255,255,0.75)";
  pCtx.lineWidth = 3;
  pCtx.beginPath();
  pCtx.moveTo(40, 44);
  pCtx.quadraticCurveTo(85, 26, 132, 38);
  pCtx.stroke();
  pCtx.fillStyle = "#f2e5d9";
  pCtx.font = "italic 700 28px Georgia, serif";
  pCtx.fillText("RiteBite", 38, 66);

  // Bold white stacked MAX PROTEIN
  pCtx.fillStyle = "#ffffff";
  pCtx.font = "italic 900 72px sans-serif";
  pCtx.fillText("MAX", 36, 130);
  pCtx.font = "900 58px sans-serif";
  pCtx.fillText("PROTEIN", 36, 182);

  // Periwinkle "DAILY"
  pCtx.fillStyle = "#8a90e8";
  pCtx.font = "800 32px sans-serif";
  pCtx.fillText("DAILY", 38, 210);

  // Crisp "CHOCO ALMOND BAR" strip
  pCtx.fillStyle = "#f7ede3";
  pCtx.font = "700 26px sans-serif";
  pCtx.fillText("CHOCO ALMOND BAR", 38, 244);

  // Center illustration: Glossy dark chocolate curl + two golden roasted almonds
  // Chocolate swirl curl on left-center
  pCtx.save();
  pCtx.translate(188, 362);
  pCtx.fillStyle = "#3a1609";
  pCtx.beginPath();
  pCtx.arc(0, 0, 56, 0, Math.PI * 2);
  pCtx.fill();
  pCtx.strokeStyle = "#6e341a";
  pCtx.lineWidth = 8;
  pCtx.beginPath();
  pCtx.arc(-4, 2, 38, 0.3, Math.PI * 1.85);
  pCtx.stroke();
  pCtx.strokeStyle = "#220a03";
  pCtx.lineWidth = 10;
  pCtx.beginPath();
  pCtx.arc(-4, 4, 21, 0, Math.PI * 1.7);
  pCtx.stroke();
  pCtx.restore();

  // Back roasted almond
  const drawAlmond = (cx: number, cy: number, rx: number, ry: number, angle: number) => {
    pCtx.save();
    pCtx.translate(cx, cy);
    pCtx.rotate(angle);
    const aGrad = pCtx.createLinearGradient(-rx, -ry, rx, ry);
    aGrad.addColorStop(0, "#e39a4b");
    aGrad.addColorStop(0.55, "#c9742a");
    aGrad.addColorStop(1, "#8c4412");
    pCtx.fillStyle = aGrad;
    pCtx.beginPath();
    pCtx.moveTo(0, -ry);
    pCtx.bezierCurveTo(rx * 1.1, -ry * 0.4, rx * 1.05, ry * 0.65, 0, ry);
    pCtx.bezierCurveTo(-rx * 1.05, ry * 0.65, -rx * 1.1, -ry * 0.4, 0, -ry);
    pCtx.fill();
    // Longitudinal almond grooves
    pCtx.strokeStyle = "rgba(92, 38, 8, 0.45)";
    pCtx.lineWidth = 2.5;
    for (let g = -1; g <= 1; g++) {
      pCtx.beginPath();
      pCtx.moveTo(g * rx * 0.28, -ry * 0.72);
      pCtx.quadraticCurveTo(g * rx * 0.38, 0, g * rx * 0.22, ry * 0.78);
      pCtx.stroke();
    }
    pCtx.restore();
  };
  drawAlmond(268, 336, 32, 54, -0.18);
  drawAlmond(312, 366, 34, 58, 0.22);

  // Dark chocolate "10g PROTEIN" rounded badge (top-right of blue section)
  pCtx.fillStyle = "#2c1008";
  roundRect(pCtx, 362, 434, 114, 92, 16);
  pCtx.fill();
  pCtx.textAlign = "center";
  pCtx.fillStyle = "#ffffff";
  pCtx.font = "italic 900 38px sans-serif";
  pCtx.fillText("10g", 419, 476);
  pCtx.font = "800 18px sans-serif";
  pCtx.fillText("PROTEIN", 419, 506);

  // "ALL NEW WORK-OUT BAR" small label
  pCtx.textAlign = "left";
  pCtx.fillStyle = "#e6e8ff";
  pCtx.font = "700 20px sans-serif";
  pCtx.fillText("ALL NEW", 38, 464);
  pCtx.fillText("WORK-OUT BAR", 38, 490);

  // 3 mini rounded nutrition stat badges (5g FIBER | ZERO ADDED SUGAR | 2h ENERGY)
  const badges: [string, string, boolean][] = [
    ["5g", "FIBER", false],
    ["ZERO", "SUGAR", false],
    ["2h", "ENERGY", true],
  ];
  badges.forEach(([top, bot, filled], idx) => {
    const bx = 38 + idx * 102;
    const by = 516;
    roundRect(pCtx, bx, by, 90, 74, 14);
    if (filled) {
      pCtx.fillStyle = "#ffffff";
      pCtx.fill();
      pCtx.fillStyle = "#484c92";
    } else {
      pCtx.strokeStyle = "rgba(255,255,255,0.88)";
      pCtx.lineWidth = 3;
      pCtx.stroke();
      pCtx.fillStyle = "#ffffff";
    }
    pCtx.textAlign = "center";
    pCtx.font = "900 24px sans-serif";
    pCtx.fillText(top, bx + 45, by + 35);
    pCtx.font = "800 16px sans-serif";
    pCtx.fillText(bot, bx + 45, by + 58);
  });

  // 50g + Indian 100% VEG green dot-in-square icon at bottom-right
  pCtx.fillStyle = "#ffffff";
  pCtx.font = "700 22px sans-serif";
  pCtx.textAlign = "right";
  pCtx.fillText("50g", 422, 578);
  pCtx.fillStyle = "#ffffff";
  pCtx.fillRect(434, 548, 38, 38);
  pCtx.strokeStyle = "#168a3e";
  pCtx.lineWidth = 4;
  pCtx.strokeRect(438, 552, 30, 30);
  pCtx.fillStyle = "#168a3e";
  pCtx.beginPath();
  pCtx.arc(453, 567, 9, 0, Math.PI * 2);
  pCtx.fill();

  // Subtle vertical foil sheen
  pCtx.fillStyle = "rgba(255, 255, 255, 0.08)";
  pCtx.fillRect(26, 0, 26, 640);
  pCtx.fillRect(444, 0, 16, 640);

  const proteinWrapperMap = new THREE.CanvasTexture(pCanvas);
  proteinWrapperMap.colorSpace = THREE.SRGBColorSpace;

  cachedTextures = {
    rhizomeBump,
    gingerColorMap,
    gingerCutMap,
    turmericColorMap,
    turmericCutMap,
    soilBump,
    leafMap,
    basketMap,
    crtScreenMap,
    proteinWrapperMap,
  };
  return cachedTextures;
}

/**
 * Ultra-high-polygon, organically curved & segmented rhizome lobe (40 radial x 48 vertical).
 * Features pinched nodal rings (annuli), asymmetrical knuckle bulges, and natural curl.
 */
export function createRhizomeFingerGeo(
  length = 1.05,
  radius = 0.22,
  bend = 0.16,
  curlZ = 0.06,
): THREE.BufferGeometry {
  const segsY = 48;
  const segsR = 40;
  const geo = new THREE.CylinderGeometry(radius * 0.72, radius * 0.88, length, segsR, segsY, false);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const u = y / (length * 0.5); // [-1, 1]
    const endTaper = Math.sqrt(Math.max(0.04, 1 - Math.pow(Math.abs(u), 3.6) * 0.94));
    // Distinct pinched annular nodes along the rhizome
    const ringPinch = 1 - 0.1 * Math.pow(Math.sin(u * Math.PI * 3.5), 4);
    const angle = Math.atan2(z, x);
    // Natural organic knuckle swelling & slight flattening typical of ginger hands
    const knuckle =
      1 +
      0.085 * Math.sin(u * 4.8 + angle * 2.0) +
      0.045 * Math.cos(u * 8.2 - angle * 3.0);
    const flattenZ = 0.86;

    const scaleR = endTaper * ringPinch * knuckle;
    const bendX = bend * (u * u - 0.35) + bend * 0.25 * Math.sin(u * Math.PI);
    const bendZ = curlZ * Math.sin(u * Math.PI * 1.15);

    pos.setX(i, x * scaleR + bendX);
    pos.setZ(i, z * scaleR * flattenZ + bendZ);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds an ultra-detailed, multi-branched anatomical 3D Ginger Rhizome Hand
 * (Zingiber officinale) with:
 * - Curved mother rhizome + 5 branching organic fingers/knuckles
 * - Vibrant golden-ochre papery skin texture + bump map + rosy young bud tips
 * - Glossy freshly sliced lemon-gold cross-section
 * - Delicate curved fibrous rootlets + optional curled green sprout shoots
 */
export function createDetailedGingerHand(
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  trackMat: <T extends THREE.Material>(m: T) => T,
  options?: { withShoots?: boolean; withRootlets?: boolean; scale?: number },
): THREE.Group {
  const { withShoots = true, withRootlets = true, scale = 1 } = options ?? {};
  const textures = getFarmTextures();
  const hand = new THREE.Group();

  const skinMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.gingerColorMap,
      bumpMap: textures.rhizomeBump,
      bumpScale: 0.042,
      roughness: 0.56,
      metalness: 0.03,
      clearcoat: 0.14,
      clearcoatRoughness: 0.55,
    }),
  );
  const youngBudMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xe8b48e,
      emissive: 0x5c2418,
      emissiveIntensity: 0.12,
      bumpMap: textures.rhizomeBump,
      bumpScale: 0.025,
      roughness: 0.42,
      clearcoat: 0.25,
    }),
  );
  const cutMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.gingerCutMap,
      roughness: 0.18,
      metalness: 0.02,
      clearcoat: 0.78,
      clearcoatRoughness: 0.12,
    }),
  );
  const rootletMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xb8864b,
      roughness: 0.72,
    }),
  );
  const shootMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.leafMap,
      roughness: 0.34,
      side: THREE.DoubleSide,
    }),
  );

  // 1. Plump curved primary mother rhizome
  const mainGeo = trackGeo(createRhizomeFingerGeo(1.18, 0.25, 0.2, 0.09));
  const mainBody = new THREE.Mesh(mainGeo, skinMat);
  mainBody.rotation.z = Math.PI / 2.05;
  hand.add(mainBody);

  // 2. Five organic branching ginger fingers / knuckles (creating the signature palmate "hand")
  const branchGeo1 = trackGeo(createRhizomeFingerGeo(0.76, 0.195, 0.16, 0.08));
  const branchGeo2 = trackGeo(createRhizomeFingerGeo(0.58, 0.165, 0.14, -0.07));
  const knobGeo = trackGeo(createRhizomeFingerGeo(0.38, 0.14, 0.08, 0.04));

  const fingers: Array<{
    geo: THREE.BufferGeometry;
    pos: [number, number, number];
    rot: [number, number, number];
    mat: THREE.Material;
  }> = [
    // Upper-right thumb finger curling upward
    { geo: branchGeo1, pos: [0.34, 0.24, 0.08], rot: [0.18, 0.28, -0.58], mat: skinMat },
    // Center-top upright budding knuckle
    { geo: branchGeo2, pos: [-0.04, 0.26, -0.06], rot: [-0.22, 0.12, 0.18], mat: skinMat },
    // Left-upper curling finger
    { geo: branchGeo2, pos: [-0.4, 0.16, 0.12], rot: [0.24, -0.35, 0.85], mat: skinMat },
    // Front-right secondary plump bud with rosy blush
    { geo: knobGeo, pos: [0.56, 0.04, 0.22], rot: [0.42, 0.55, -1.05], mat: youngBudMat },
    // Back-left counter-balancing knuckle
    { geo: knobGeo, pos: [-0.26, -0.08, -0.24], rot: [-0.55, -0.4, 1.15], mat: youngBudMat },
  ];
  fingers.forEach(({ geo, pos, rot, mat }) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos);
    m.rotation.set(...rot);
    hand.add(m);
  });

  // 3. Rosy-pink growing tip caps on the freshest buds
  const tipCapGeo = trackGeo(new THREE.SphereGeometry(0.105, 24, 18));
  const tipPositions: [number, number, number][] = [
    [0.54, 0.52, 0.16],
    [-0.08, 0.52, -0.14],
    [-0.62, 0.34, 0.2],
  ];
  tipPositions.forEach((p) => {
    const cap = new THREE.Mesh(tipCapGeo, youngBudMat);
    cap.position.set(...p);
    cap.scale.set(0.95, 1.25, 0.88);
    hand.add(cap);
  });

  // 4. Glossy freshly sliced lemon-gold ginger cross-section at left end
  const sliceGeo = trackGeo(new THREE.CylinderGeometry(0.185, 0.185, 0.04, 40));
  const slice = new THREE.Mesh(sliceGeo, cutMat);
  slice.position.set(-0.59, -0.02, 0.01);
  slice.rotation.z = Math.PI / 2.05;
  hand.add(slice);

  // 5. Delicate fibrous curved rootlets hanging from the underside
  if (withRootlets) {
    const rootCurves = [
      [new THREE.Vector3(-0.22, -0.18, 0.05), new THREE.Vector3(-0.32, -0.44, 0.14), new THREE.Vector3(-0.24, -0.68, 0.08)],
      [new THREE.Vector3(0.08, -0.2, -0.04), new THREE.Vector3(0.14, -0.46, -0.14), new THREE.Vector3(0.06, -0.72, -0.06)],
      [new THREE.Vector3(0.32, -0.16, 0.06), new THREE.Vector3(0.42, -0.4, 0.12), new THREE.Vector3(0.36, -0.62, 0.2)],
      [new THREE.Vector3(-0.06, -0.2, 0.1), new THREE.Vector3(-0.1, -0.42, 0.22), new THREE.Vector3(-0.18, -0.58, 0.18)],
    ];
    rootCurves.forEach((pts) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const rGeo = trackGeo(new THREE.TubeGeometry(curve, 18, 0.014, 8, false));
      hand.add(new THREE.Mesh(rGeo, rootletMat));
    });
  }

  // 6. Tender curled chartreuse-emerald young shoots unfurling from the top nodes
  if (withShoots) {
    const shootGeo = trackGeo(createBotanicalLeafGeo(0.68, 0.21));
    const shoot1 = new THREE.Mesh(shootGeo, shootMat);
    shoot1.position.set(0.48, 0.44, 0.12);
    shoot1.rotation.set(0.2, 0.5, -0.28);
    hand.add(shoot1);

    const shoot2 = new THREE.Mesh(shootGeo, shootMat);
    shoot2.position.set(-0.08, 0.44, -0.12);
    shoot2.scale.setScalar(0.84);
    shoot2.rotation.set(-0.22, 2.3, 0.22);
    hand.add(shoot2);
  }

  hand.scale.setScalar(scale);
  return hand;
}

/**
 * Builds a vibrant, high-polygon Turmeric Rhizome Cluster (Curcuma longa)
 * with rich burnt-saffron skin texture and glowing orange-vermilion cut interior.
 */
export function createDetailedTurmericCluster(
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  trackMat: <T extends THREE.Material>(m: T) => T,
  scale = 1,
): THREE.Group {
  const textures = getFarmTextures();
  const cluster = new THREE.Group();

  const skinMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.turmericColorMap,
      bumpMap: textures.rhizomeBump,
      bumpScale: 0.04,
      roughness: 0.5,
      metalness: 0.04,
      clearcoat: 0.16,
      clearcoatRoughness: 0.5,
    }),
  );
  const cutMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.turmericCutMap,
      roughness: 0.18,
      metalness: 0.04,
      clearcoat: 0.82,
      clearcoatRoughness: 0.12,
    }),
  );

  const mainGeo = trackGeo(createRhizomeFingerGeo(1.06, 0.19, 0.16, 0.06));
  const sideGeo = trackGeo(createRhizomeFingerGeo(0.74, 0.155, 0.12, -0.05));

  const f1 = new THREE.Mesh(mainGeo, skinMat);
  f1.rotation.z = Math.PI / 2.15;
  cluster.add(f1);

  const f2 = new THREE.Mesh(sideGeo, skinMat);
  f2.position.set(0.28, 0.18, 0.16);
  f2.rotation.set(0.28, 0.35, -0.62);
  cluster.add(f2);

  const f3 = new THREE.Mesh(sideGeo, skinMat);
  f3.position.set(-0.18, 0.12, -0.18);
  f3.rotation.set(-0.35, -0.45, 0.78);
  cluster.add(f3);

  const sliceGeo = trackGeo(new THREE.CylinderGeometry(0.15, 0.15, 0.036, 36));
  const slice = new THREE.Mesh(sliceGeo, cutMat);
  slice.position.set(-0.54, -0.05, 0.01);
  slice.rotation.z = Math.PI / 2.15;
  cluster.add(slice);

  cluster.scale.setScalar(scale);
  return cluster;
}

/**
 * Builds an upright, opened RiteBite MAX PROTEIN DAILY (Choco Almond) Bar with:
 * - A big realistic 3-scallop mouth bite taken out of the top-right corner
 * - Exposed caramel/fudge + roasted almond chunks inside the bite
 * - Glossy dark chocolate coating & drizzle ribbons
 * - Vertical espresso-brown & periwinkle-blue RiteBite MAX PROTEIN wrapper with silver-lined peeled flaps
 * - Dark espresso serrated zigzag crimped bottom seal (no hands)
 */
export function createDetailedProteinBar(
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  trackMat: <T extends THREE.Material>(m: T) => T,
  options?: { withStevia?: boolean; scale?: number },
): THREE.Group {
  const { withStevia = false, scale = 1 } = options ?? {};
  const textures = getFarmTextures();
  const barRoot = new THREE.Group();

  const darkChocMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x35170b,
      roughness: 0.28,
      metalness: 0.04,
      clearcoat: 0.55,
      clearcoatRoughness: 0.2,
    }),
  );
  const caramelMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xb86622,
      roughness: 0.22,
      clearcoat: 0.65,
    }),
  );
  const nougatCoreMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x6e3d20,
      roughness: 0.72,
    }),
  );
  const almondChunkMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6b46c,
      roughness: 0.5,
    }),
  );
  const drizzleMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x572611,
      roughness: 0.18,
      clearcoat: 0.85,
    }),
  );
  const wrapperFrontMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.proteinWrapperMap,
      roughness: 0.28,
      metalness: 0.22,
      clearcoat: 0.4,
      clearcoatRoughness: 0.22,
    }),
  );
  const wrapperSideMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x4b4e96,
      roughness: 0.3,
      metalness: 0.32,
    }),
  );
  const silverFoilMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xdbe2e8,
      roughness: 0.22,
      metalness: 0.82,
      side: THREE.DoubleSide,
    }),
  );
  const darkCrimpMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2b1008,
      roughness: 0.35,
      metalness: 0.28,
    }),
  );

  // 1. Upright chocolate-almond bar with a big curved 3-scallop mouth bite out of the top-right corner
  const barShape = new THREE.Shape();
  barShape.moveTo(-0.42, -0.05);
  barShape.lineTo(0.42, -0.05);
  barShape.lineTo(0.42, 0.58);
  // 3-scallop curved bite mark biting diagonally into top-right corner
  barShape.quadraticCurveTo(0.29, 0.58, 0.24, 0.69);
  barShape.quadraticCurveTo(0.12, 0.72, 0.08, 0.84);
  barShape.quadraticCurveTo(-0.02, 0.89, -0.06, 1.0);
  // Remaining intact top-left corner
  barShape.lineTo(-0.35, 1.0);
  barShape.quadraticCurveTo(-0.42, 1.0, -0.42, 0.92);
  barShape.closePath();

  const barGeo = trackGeo(
    new THREE.ExtrudeGeometry(barShape, {
      depth: 0.22,
      curveSegments: 24,
      bevelEnabled: true,
      bevelThickness: 0.038,
      bevelSize: 0.032,
      bevelSegments: 6,
    }),
  );
  barGeo.translate(0, 0, -0.11);
  const chocolateBar = new THREE.Mesh(barGeo, darkChocMat);
  barRoot.add(chocolateBar);

  // Exposed caramel + nougat fudge + crunchy roasted almond chunks along the bite cavity
  const bitePts: [number, number, number][] = [
    [0.31, 0.62, 0],
    [0.17, 0.75, 0],
    [0.02, 0.89, 0],
  ];
  const coreBlobGeo = trackGeo(new THREE.SphereGeometry(0.082, 18, 14));
  const caramelBlobGeo = trackGeo(new THREE.SphereGeometry(0.058, 16, 12));
  const almondGeo = trackGeo(new THREE.DodecahedronGeometry(0.038, 0));

  bitePts.forEach(([bx, by, bz], idx) => {
    const nougat = new THREE.Mesh(coreBlobGeo, nougatCoreMat);
    nougat.position.set(bx, by, bz);
    nougat.scale.set(1.1, 0.85, 1.42);
    barRoot.add(nougat);

    const caramel = new THREE.Mesh(caramelBlobGeo, caramelMat);
    caramel.position.set(bx - 0.02, by + 0.03, 0.072);
    caramel.scale.set(1.2, 0.6, 0.7);
    barRoot.add(caramel);

    // Crunchy roasted almond chunks peeking out of the bite cross-section
    const a1 = new THREE.Mesh(almondGeo, almondChunkMat);
    a1.position.set(bx + 0.03, by + 0.02, 0.06 - idx * 0.02);
    a1.scale.set(1.2, 0.8, 0.9);
    const a2 = new THREE.Mesh(almondGeo, almondChunkMat);
    a2.position.set(bx - 0.03, by - 0.02, -0.05 + idx * 0.015);
    a2.scale.set(1.15, 0.8, 0.85);
    barRoot.add(a1, a2);
  });

  // Glossy chocolate drizzle waves across the exposed upper front of the bar
  for (let i = 0; i < 4; i++) {
    const yPos = 0.28 + i * 0.16;
    const xMax = i < 2 ? 0.38 : i === 2 ? 0.21 : 0.04;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.38, yPos, 0.155),
      new THREE.Vector3(-0.18, yPos + 0.04, 0.165),
      new THREE.Vector3(0.02, yPos - 0.03, 0.165),
      new THREE.Vector3(xMax, yPos + 0.02, 0.155),
    ]);
    const dGeo = trackGeo(new THREE.TubeGeometry(curve, 24, 0.017, 10, false));
    barRoot.add(new THREE.Mesh(dGeo, drizzleMat));
  }

  // 2. Upright Opened RiteBite MAX PROTEIN Wrapper encasing the lower 62% of the bar
  const wrapGeo = trackGeo(new THREE.BoxGeometry(0.98, 1.18, 0.34));
  const wrapMats = [
    wrapperSideMat,
    wrapperSideMat,
    silverFoilMat, // open top edge
    darkCrimpMat,
    wrapperFrontMat, // front face with authentic RiteBite MAX PROTEIN Choco Almond artwork
    wrapperFrontMat, // back face
  ];
  const wrapper = new THREE.Mesh(wrapGeo, wrapMats);
  wrapper.position.set(0, -0.36, 0);
  barRoot.add(wrapper);

  // Peeled-back silver-lined wrapper flaps flaring open at the top tear edge
  const flapGeo = trackGeo(new THREE.PlaneGeometry(0.96, 0.22, 12, 4));
  const fPos = flapGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < fPos.count; i++) {
    const fy = fPos.getY(i);
    fPos.setZ(i, Math.pow(fy + 0.11, 2) * 1.45);
  }
  flapGeo.computeVertexNormals();

  const frontFlap = new THREE.Mesh(flapGeo, silverFoilMat);
  frontFlap.position.set(0, 0.25, 0.185);
  frontFlap.rotation.x = 0.58;
  barRoot.add(frontFlap);

  const backFlap = new THREE.Mesh(flapGeo, silverFoilMat);
  backFlap.position.set(0, 0.25, -0.185);
  backFlap.rotation.y = Math.PI;
  backFlap.rotation.x = 0.58;
  barRoot.add(backFlap);

  // Dark espresso-chocolate serrated zigzag crimped foil seal along the bottom of the wrapper
  const crimpBar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.0, 0.13, 0.042)), darkCrimpMat);
  crimpBar.position.set(0, -1.01, 0);
  barRoot.add(crimpBar);

  // Serrated triangular zigzag teeth along the bottom edge (matching the real RiteBite wrapper)
  const toothGeo = trackGeo(new THREE.ConeGeometry(0.044, 0.068, 3));
  for (let x = -0.45; x <= 0.46; x += 0.082) {
    const tooth = new THREE.Mesh(toothGeo, darkCrimpMat);
    tooth.position.set(x, -1.095, 0);
    tooth.rotation.x = Math.PI;
    tooth.scale.set(1, 1, 0.45);
    barRoot.add(tooth);
  }

  // Optional subtle stevia leaf tucked behind the lower right corner
  if (withStevia) {
    const steviaLeafMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: textures.leafMap,
        roughness: 0.36,
        side: THREE.DoubleSide,
      }),
    );
    const steviaLeaf = new THREE.Mesh(trackGeo(createBotanicalLeafGeo(0.75, 0.28)), steviaLeafMat);
    steviaLeaf.position.set(0.52, -0.78, -0.22);
    steviaLeaf.rotation.set(0.28, 0.45, -0.45);
    barRoot.add(steviaLeaf);
  }

  barRoot.scale.setScalar(scale);
  return barRoot;
}

/**
 * High-polygon botanical lance-shaped leaf (Curcuma longa / ginger) with
 * graceful outward arch, raised midrib crease, and subtle edge undulation.
 */
export function createBotanicalLeafGeo(length = 1.75, width = 0.54): THREE.BufferGeometry {
  const segsX = 18;
  const segsY = 36;
  const geo = new THREE.PlaneGeometry(width, length, segsX, segsY);
  geo.translate(0, length / 2, 0);

  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const rawX = pos.getX(i);
    const rawY = pos.getY(i);

    const v = Math.min(1, Math.max(0, rawY / length));
    const u = rawX / (width * 0.5);

    const profile = Math.sin(Math.pow(v, 0.72) * Math.PI);
    const x = rawX * profile;

    const archZ = Math.pow(v, 1.85) * (length * 0.42);
    const cupZ = -Math.abs(u) * profile * 0.095;
    const rippleZ = Math.sin(v * Math.PI * 5) * Math.abs(u) * 0.018 * profile;

    pos.setX(i, x);
    pos.setZ(i, archZ + cupZ + rippleZ);
  }

  geo.computeVertexNormals();
  return geo;
}

/**
 * High-polygon organic earth mound with natural clod displacement on the top surface.
 */
export function createOrganicSoilMoundGeo(
  topRadius = 1.15,
  bottomRadius = 1.32,
  height = 0.36,
): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(topRadius, bottomRadius, height, 48, 8, false);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.sqrt(x * x + z * z);
    const angle = Math.atan2(z, x);

    const edgeNoise = 1 + 0.035 * Math.sin(angle * 5) + 0.025 * Math.cos(angle * 9);
    const topBump =
      y > 0
        ? 0.05 * Math.cos((r / Math.max(topRadius, 0.1)) * Math.PI * 0.5) +
          0.02 * Math.sin(x * 7) * Math.cos(z * 7)
        : 0;

    pos.setX(i, x * edgeNoise);
    pos.setZ(i, z * edgeNoise);
    pos.setY(i, y + topBump);
  }

  geo.computeVertexNormals();
  return geo;
}
