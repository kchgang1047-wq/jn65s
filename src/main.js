import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createMaterials } from './scene/materials.js';
import { buildJS2228 } from './scene/buildJS2228.js';
import { JS2228Animator } from './scene/animation.js';
import { ASSEMBLY_GROUPS, BOM_PARTS, MESH_INFO, PART_CALLOUTS } from './data/parts.js';

// =========================================================================
// 1. THREE.JS STUDIO SCENE & RENDERER SETUP
// =========================================================================
const canvasWrap = document.getElementById('viewer-canvas-wrap');
const scene = new THREE.Scene();

const isMobileViewport = () => window.innerWidth <= 768;

const camera = new THREE.PerspectiveCamera(
  38,
  window.innerWidth / window.innerHeight,
  0.05,
  80
);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
canvasWrap.appendChild(renderer.domElement);

// Studio PBR environment reflections
const pmrem = new THREE.PMREMGenerator(renderer);
const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environment = envTex;

// Three-point studio lighting + rim light for crisp metallic highlights
const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 0.72);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.95);
keyLight.position.set(4.5, 7.2, 5.2);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(2048, 2048);
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 20;
keyLight.shadow.camera.left = -4;
keyLight.shadow.camera.right = 4;
keyLight.shadow.camera.top = 4;
keyLight.shadow.camera.bottom = -2;
keyLight.shadow.bias = -0.0004;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.78);
fillLight.position.set(-5.0, 3.4, 3.2);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xfca5a5, 0.58);
rimLight.position.set(1.2, 4.5, -5.2);
scene.add(rimLight);

// Subtle studio turntable floor with soft shadow catcher & CAD ring
const floorGroup = new THREE.Group();
const shadowFloor = new THREE.Mesh(
  new THREE.CircleGeometry(5.5, 64),
  new THREE.ShadowMaterial({ opacity: 0.34 })
);
shadowFloor.rotation.x = -Math.PI / 2;
shadowFloor.position.y = 0.002;
shadowFloor.receiveShadow = true;
floorGroup.add(shadowFloor);

const studioRingMat = new THREE.MeshBasicMaterial({
  color: 0x38bdf8,
  transparent: true,
  opacity: 0.14
});
const studioRing = new THREE.Mesh(new THREE.RingGeometry(2.12, 2.15, 72), studioRingMat);
studioRing.rotation.x = -Math.PI / 2;
studioRing.position.y = 0.005;
floorGroup.add(studioRing);

const studioInnerRing = new THREE.Mesh(
  new THREE.RingGeometry(1.38, 1.395, 64),
  new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.10 })
);
studioInnerRing.rotation.x = -Math.PI / 2;
studioInnerRing.position.y = 0.004;
floorGroup.add(studioInnerRing);
scene.add(floorGroup);

// =========================================================================
// 2. BUILD JS2228 3D MODEL & ANIMATOR
// =========================================================================
const materials = createMaterials();
const model = buildJS2228(materials);
scene.add(model.root);

const animator = new JS2228Animator(model, materials);

// Orbit Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.075;
controls.minDistance = 1.6;
controls.maxDistance = 16.5;
controls.maxPolarAngle = Math.PI * 0.53;
controls.autoRotate = false;
controls.autoRotateSpeed = 1.4;

// Camera presets tailored for JS2228 silhouette (optically centered between left dock & right BOM drawer!)
const CAM_PRESETS = {
  iso:   { pos: [ 1.65, 2.55,  6.25], target: [ 0.28, 1.50, 0.00] },
  front: { pos: [ 0.26, 1.58,  6.35], target: [ 0.26, 1.50, 0.00] },
  back:  { pos: [ 0.26, 1.58, -6.35], target: [ 0.26, 1.50, 0.00] },
  nose:  { pos: [-2.65, 0.78,  1.85], target: [-0.96, 0.54, 0.00] },
  top:   { pos: [ 0.15, 6.25,  1.15], target: [ 0.22, 1.48, 0.00] },
  rear:  { pos: [ 3.75, 2.25,  2.45], target: [ 0.85, 1.60, 0.00] }
};

let camAnim = null;
let mobileSheetYOffset = 0;

function moveCamera(presetKey, instant = false) {
  const p = CAM_PRESETS[presetKey] || CAM_PRESETS.iso;
  const mobile = isMobileViewport();
  // Scale distance cleanly for narrow portrait aspect ratios so nose-to-air-plug fits with breathing room
  const mobileScale = mobile ? Math.min(2.25, Math.max(1.65, 0.96 / Math.max(0.42, camera.aspect))) : 1.0;
  // On mobile there are no side drawers, so center target.x symmetrically around the tool!
  const tx = mobile && (presetKey === 'iso' || presetKey === 'front' || presetKey === 'back') ? 0.14 : p.target[0];
  const destPos = new THREE.Vector3(
    p.pos[0] * mobileScale,
    p.pos[1] * (mobile ? 1.32 : 1.0),
    p.pos[2] * mobileScale
  );
  const destTarget = new THREE.Vector3(tx, p.target[1] - mobileSheetYOffset, p.target[2]);

  if (instant) {
    camera.position.copy(destPos);
    controls.target.copy(destTarget);
    controls.update();
    camAnim = null;
    return;
  }

  camAnim = {
    startPos: camera.position.clone(),
    startTarget: controls.target.clone(),
    endPos: destPos,
    endTarget: destTarget,
    t: 0
  };
}

moveCamera('iso', true);

// =========================================================================
// 3. DISPLAY MODES (SOLID / CUTAWAY / X-RAY / WIREFRAME)
// =========================================================================
let currentViewMode = 'solid';

// Store original material props for clean restoration
const originalMatStates = new Map();
model.root.traverse((obj) => {
  if (obj.isMesh && obj.material && !originalMatStates.has(obj.material)) {
    originalMatStates.set(obj.material, {
      transparent: obj.material.transparent,
      opacity: obj.material.opacity,
      wireframe: obj.material.wireframe,
      depthWrite: obj.material.depthWrite
    });
  }
});

function applyViewMode(mode) {
  currentViewMode = mode;

  // Restore all materials first
  originalMatStates.forEach((st, mat) => {
    if (mat === materials.airPuff) return;
    mat.transparent = st.transparent;
    mat.opacity = st.opacity;
    mat.wireframe = false;
    mat.depthWrite = st.depthWrite;
    mat.needsUpdate = true;
  });

  // Reset front cutaway shell visibility
  model.cutawayShellMeshes.forEach((m) => {
    m.visible = true;
  });

  if (mode === 'cutaway') {
    // Open the front +Z cast cylinder shell & trigger boss cleanly to expose internal piston/cylinder/valve!
    materials.castAluminumCutaway.transparent = true;
    materials.castAluminumCutaway.opacity = 0.14;
    materials.castAluminumCutaway.depthWrite = false;
    materials.castAluminumCutaway.needsUpdate = true;
    // Also hide front vertical logo decal on +Z so internal cylinder shines crisply
    model.cutawayShellMeshes.forEach((m) => {
      if (m.material === materials.verticalLogoDecal || m.material === materials.matteBlack) {
        m.visible = false;
      }
    });
  } else if (mode === 'xray') {
    const exteriorMats = [
      materials.jitoolRedCap,
      materials.castAluminum,
      materials.castAluminumCutaway,
      materials.rubberGrip,
      materials.magDarkAnodized,
      materials.magCoverSilver,
      materials.machinedSteel,
      materials.matteBlack
    ];
    exteriorMats.forEach((mat) => {
      mat.transparent = true;
      mat.opacity = 0.22;
      mat.depthWrite = false;
      mat.needsUpdate = true;
    });
  } else if (mode === 'wireframe') {
    originalMatStates.forEach((_, mat) => {
      if (mat === materials.airPuff) return;
      mat.wireframe = true;
      mat.needsUpdate = true;
    });
  }

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
}

// =========================================================================
// 4. 3D SELECTION, HIGHLIGHTING & INSPECTOR HUD
// =========================================================================
let selectedMeshId = null;
let selectedPartNo = null;
const highlightEmissive = new THREE.Color(0x0ea5e9);
const savedEmissives = new Map();

function clearHighlight() {
  savedEmissives.forEach((colorHex, mesh) => {
    if (mesh.material && mesh.material.emissive) {
      mesh.material.emissive.setHex(colorHex);
    }
  });
  savedEmissives.clear();
}

function highlightMeshGroup(meshId) {
  clearHighlight();
  if (!meshId) return;
  model.root.traverse((obj) => {
    if (obj.isMesh && obj.userData.meshId === meshId && obj.material && obj.material.emissive) {
      // Clone material on first highlight only if shared? Better: tint emissive gently on group
      if (!savedEmissives.has(obj)) {
        savedEmissives.set(obj, obj.material.emissive.getHex());
      }
    }
  });
  // Apply emissive safely to unique materials used exclusively or highlight via dedicated emissive
  const groupObj = model.parts[meshId];
  if (groupObj) {
    groupObj.traverse((obj) => {
      if (obj.isMesh && obj.material && obj.material.emissive) {
        obj.material.emissive.copy(highlightEmissive).multiplyScalar(0.32);
      }
    });
  }
}

const inspectorHud = document.getElementById('inspector-hud');
const hudGroup = document.getElementById('hud-group');
const hudTitle = document.getElementById('hud-title');
const hudCodes = document.getElementById('hud-codes');
const hudDesc = document.getElementById('hud-desc');

function showInspector(meshId, exactPart = null) {
  const info = MESH_INFO[meshId];
  if (!info) return;

  hudGroup.textContent = exactPart ? `${info.group} · #${exactPart.no}` : info.group;
  hudTitle.textContent = exactPart ? `#${exactPart.no} ${exactPart.name}` : info.title;
  hudCodes.textContent = exactPart
    ? `PART NO. ${exactPart.code}  |  QTY: ${exactPart.qty}  (${info.title})`
    : `${info.partNos}  |  ${info.codes}`;
  hudDesc.textContent = info.desc;

  inspectorHud.classList.add('visible');
  document.body.classList.add('hud-open');
}

function closeInspector() {
  selectedMeshId = null;
  selectedPartNo = null;
  clearHighlight();
  inspectorHud.classList.remove('visible');
  document.body.classList.remove('hud-open');
  syncBomSelectionUI();
  syncCalloutActiveUI();
}

document.getElementById('hud-close').addEventListener('click', closeInspector);

// =========================================================================
// 5. BOM LIST RENDERING, SEARCH, FILTER & INSTANT JUMP
// =========================================================================
const groupChipsEl = document.getElementById('group-chips');
const bomListEl = document.getElementById('bom-list');
const bomSearchEl = document.getElementById('bom-search');
const rightDrawer = document.getElementById('right-drawer');
const leftDock = document.getElementById('left-dock');

let activeGroup = 'all';
let searchTerm = '';

function renderGroupChips() {
  groupChipsEl.innerHTML = '';
  ASSEMBLY_GROUPS.forEach((g) => {
    const btn = document.createElement('button');
    btn.className = 'chip' + (activeGroup === g.id ? ' active' : '');
    btn.textContent = g.label;
    btn.addEventListener('click', () => {
      activeGroup = g.id;
      renderGroupChips();
      renderBomList();
    });
    groupChipsEl.appendChild(btn);
  });
}

function renderBomList() {
  const q = searchTerm.trim().toLowerCase();
  const filtered = BOM_PARTS.filter((item) => {
    if (activeGroup !== 'all' && item.group !== activeGroup) return false;
    if (!q) return true;
    return (
      String(item.no).includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q)
    );
  });

  bomListEl.innerHTML = '';
  filtered.forEach((part) => {
    const row = document.createElement('div');
    row.className = 'bom-item';
    row.dataset.no = String(part.no);
    row.dataset.meshId = part.meshId;

    if (selectedPartNo === part.no) {
      row.classList.add('exact-hit');
    } else if (selectedMeshId === part.meshId) {
      row.classList.add('selected');
    }

    row.innerHTML = `
      <div class="bom-no">${part.no}</div>
      <div class="bom-info">
        <div class="bom-name">${part.name}</div>
        <div class="bom-code">${part.code}</div>
      </div>
      <div class="bom-qty">×${part.qty}</div>
    `;

    row.addEventListener('click', () => {
      selectPart(part, false);
    });

    bomListEl.appendChild(row);
  });
}

function syncBomSelectionUI() {
  bomListEl.querySelectorAll('.bom-item').forEach((row) => {
    const no = Number(row.dataset.no);
    const mId = row.dataset.meshId;
    row.classList.toggle('exact-hit', selectedPartNo === no);
    row.classList.toggle('selected', selectedPartNo !== no && selectedMeshId === mId);
  });
}

function selectPart(part, openAndScrollBom = true) {
  selectedMeshId = part.meshId;
  selectedPartNo = part.no;

  highlightMeshGroup(part.meshId);
  showInspector(part.meshId, part);
  syncCalloutActiveUI();

  if (openAndScrollBom) {
    // Switch to BOM tab
    switchDrawerTab('bom');

    // Open drawer on desktop or slide up BOM sheet on mobile
    if (isMobileViewport()) {
      openMobileSheet('bom');
    } else {
      rightDrawer.classList.remove('collapsed');
      document.getElementById('btn-toggle-drawer').classList.add('active');
    }

    // Clear blocking filters if target part isn't currently visible
    const isBlocked =
      (activeGroup !== 'all' && part.group !== activeGroup) ||
      (searchTerm.trim() !== '' &&
        !String(part.no).includes(searchTerm.trim()) &&
        !part.name.toLowerCase().includes(searchTerm.trim().toLowerCase()) &&
        !part.code.toLowerCase().includes(searchTerm.trim().toLowerCase()));

    if (isBlocked) {
      activeGroup = 'all';
      searchTerm = '';
      bomSearchEl.value = '';
      renderGroupChips();
      renderBomList();
    } else {
      syncBomSelectionUI();
    }

    // Smoothly scroll exact part row into center view & re-trigger flash animation
    requestAnimationFrame(() => {
      const targetRow = bomListEl.querySelector(`.bom-item[data-no="${part.no}"]`);
      if (targetRow) {
        targetRow.classList.remove('exact-hit');
        void targetRow.offsetWidth;
        targetRow.classList.add('exact-hit');
        targetRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  } else {
    syncBomSelectionUI();
  }
}

bomSearchEl.addEventListener('input', (e) => {
  searchTerm = e.target.value;
  renderBomList();
});

renderGroupChips();
renderBomList();

// Drawer tab switching
function switchDrawerTab(tabName) {
  document.querySelectorAll('.drawer-tab').forEach((t) => {
    t.classList.toggle('active', t.dataset.tab === tabName);
  });
  document.getElementById('tab-bom').style.display = tabName === 'bom' ? 'flex' : 'none';
  document.getElementById('tab-specs').style.display = tabName === 'specs' ? 'flex' : 'none';
}

document.querySelectorAll('.drawer-tab').forEach((tab) => {
  tab.addEventListener('click', () => switchDrawerTab(tab.dataset.tab));
});

// =========================================================================
// 6. 3D PART NUMBER CALLOUT PINS + SVG LEADER LINES
// =========================================================================
const calloutLinesSvg = document.getElementById('callout-lines');
const calloutLayer = document.getElementById('callout-layer');
let calloutsEnabled = true;

const calloutNodes = PART_CALLOUTS.map((def) => {
  const part = BOM_PARTS.find((p) => p.no === def.no);

  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  if (def.interior) line.classList.add('interior');
  calloutLinesSvg.appendChild(line);

  const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  dot.setAttribute('r', '2.8');
  dot.classList.add('anchor-dot');
  if (def.interior) dot.classList.add('interior');
  calloutLinesSvg.appendChild(dot);

  const pin = document.createElement('button');
  pin.className = 'callout-pin' + (def.interior ? ' interior' : '');
  pin.textContent = String(def.no);
  pin.title = part ? `#${part.no} ${part.name} (${part.code}) — 클릭 시 부품리스트 이동` : `#${def.no}`;
  pin.addEventListener('click', (ev) => {
    ev.stopPropagation();
    if (part) {
      selectPart(part, true);
    }
  });
  calloutLayer.appendChild(pin);

  return {
    def,
    part,
    line,
    dot,
    pin,
    localAnchor: new THREE.Vector3(...def.anchor),
    localPin: new THREE.Vector3(
      def.anchor[0] + def.offset[0],
      def.anchor[1] + def.offset[1],
      def.anchor[2] + def.offset[2]
    )
  };
});

function syncCalloutActiveUI() {
  calloutNodes.forEach((node) => {
    const isAct = selectedPartNo === node.def.no;
    node.pin.classList.toggle('active', isAct);
    node.line.classList.toggle('active', isAct);
    node.dot.classList.toggle('active', isAct);
  });
}

const _vAnchor = new THREE.Vector3();
const _vPin = new THREE.Vector3();
const _camDir = new THREE.Vector3();

function updateCallouts() {
  const showInterior =
    currentViewMode === 'cutaway' ||
    currentViewMode === 'xray' ||
    currentViewMode === 'wireframe' ||
    animator.currentExplode >= 0.15;

  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.getWorldDirection(_camDir);

  calloutNodes.forEach((node) => {
    const visible = calloutsEnabled && (!node.def.interior || showInterior);
    if (!visible) {
      node.pin.style.display = 'none';
      node.line.style.display = 'none';
      node.dot.style.display = 'none';
      return;
    }

    const parentGroup = model.parts[node.def.partKey] || model.root;
    _vAnchor.copy(node.localAnchor).applyMatrix4(parentGroup.matrixWorld);
    _vPin.copy(node.localPin).applyMatrix4(parentGroup.matrixWorld);

    _vAnchor.project(camera);
    _vPin.project(camera);

    if (_vAnchor.z > 1 || _vPin.z > 1) {
      node.pin.style.display = 'none';
      node.line.style.display = 'none';
      node.dot.style.display = 'none';
      return;
    }

    const ax = (_vAnchor.x * 0.5 + 0.5) * w;
    const ay = (-_vAnchor.y * 0.5 + 0.5) * h;
    const px = (_vPin.x * 0.5 + 0.5) * w;
    const py = (-_vPin.y * 0.5 + 0.5) * h;

    node.pin.style.display = 'inline-flex';
    node.pin.style.left = `${px.toFixed(1)}px`;
    node.pin.style.top = `${py.toFixed(1)}px`;

    node.line.style.display = 'block';
    node.line.setAttribute('x1', ax.toFixed(1));
    node.line.setAttribute('y1', ay.toFixed(1));
    node.line.setAttribute('x2', px.toFixed(1));
    node.line.setAttribute('y2', py.toFixed(1));

    node.dot.style.display = 'block';
    node.dot.setAttribute('cx', ax.toFixed(1));
    node.dot.setAttribute('cy', ay.toFixed(1));
  });
}

// =========================================================================
// 7. RAYCASTING (CLICK & HOVER ON 3D MESHES)
// =========================================================================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const hoverTooltip = document.getElementById('hover-tooltip');
let pointerDownPos = { x: 0, y: 0 };

renderer.domElement.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
});

renderer.domElement.addEventListener('pointermove', (e) => {
  if (isMobileViewport()) {
    hoverTooltip.style.display = 'none';
    return;
  }
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  const hits = raycaster.intersectObjects(model.root.children, true);
  const hitMesh = hits.find((h) => h.object.visible && h.object.userData.meshId);
  if (hitMesh) {
    const info = MESH_INFO[hitMesh.object.userData.meshId];
    if (info) {
      hoverTooltip.textContent = `${info.title} (${info.partNos})`;
      hoverTooltip.style.left = `${e.clientX + 14}px`;
      hoverTooltip.style.top = `${e.clientY - 12}px`;
      hoverTooltip.style.display = 'block';
      renderer.domElement.style.cursor = 'pointer';
      return;
    }
  }
  hoverTooltip.style.display = 'none';
  renderer.domElement.style.cursor = 'grab';
});

renderer.domElement.addEventListener('pointerup', (e) => {
  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (dist > 6) return; // Ignore orbit drags

  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  const hits = raycaster.intersectObjects(model.root.children, true);
  const hitMesh = hits.find((h) => h.object.visible && h.object.userData.meshId);
  if (hitMesh) {
    const mId = hitMesh.object.userData.meshId;
    const representativePart = BOM_PARTS.find((p) => p.meshId === mId);
    if (representativePart) {
      selectPart(representativePart, !isMobileViewport());
    }
  }
});

// =========================================================================
// 8. UI CONTROLS, SIMULATION BUTTONS & MOBILE SHEETS
// =========================================================================
// Display modes
document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyViewMode(btn.dataset.mode));
});

// Explode slider
const explodeSlider = document.getElementById('explode-slider');
const explodeVal = document.getElementById('explode-val');
explodeSlider.addEventListener('input', (e) => {
  const val = Number(e.target.value);
  explodeVal.textContent = `${val}%`;
  animator.setExplode(val / 100);
});

// Simulation buttons
const stapleBadge = document.getElementById('staple-count');
animator.onStapleChange = (left) => {
  stapleBadge.textContent = `${left}/100`;
};

const handleFire = () => {
  animator.triggerFire();
};
document.getElementById('btn-fire').addEventListener('click', handleFire);
document.getElementById('m-btn-fire').addEventListener('click', handleFire);

const btnMag = document.getElementById('btn-mag');
btnMag.addEventListener('click', () => {
  const opened = animator.toggleMagazine();
  btnMag.classList.toggle('active', opened);
  btnMag.textContent = opened ? '📁 매거진 닫기' : '📂 매거진 열기';
});

const btnPipe = document.getElementById('btn-pipe');
btnPipe.addEventListener('click', () => {
  const shown = animator.togglePbPipe();
  btnPipe.classList.toggle('active', shown);
  btnPipe.textContent = shown ? '🟠 파이프 숨김' : '🟠 PB 파이프';
});

// Camera presets
document.querySelectorAll('.cam-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cam-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    moveCamera(btn.dataset.cam);
  });
});

document.getElementById('btn-reset-cam').addEventListener('click', () => {
  document.querySelectorAll('.cam-btn').forEach((b) => b.classList.toggle('active', b.dataset.cam === 'iso'));
  moveCamera('iso');
});

// Top action bar buttons
const btnCallouts = document.getElementById('btn-callouts');
btnCallouts.addEventListener('click', () => {
  calloutsEnabled = !calloutsEnabled;
  btnCallouts.classList.toggle('active', calloutsEnabled);
  btnCallouts.textContent = calloutsEnabled ? '🏷 번호 ON' : '🏷 번호 OFF';
});

const btnStudio = document.getElementById('btn-studio');
let lightStudio = false;
btnStudio.addEventListener('click', () => {
  lightStudio = !lightStudio;
  canvasWrap.classList.toggle('light-studio', lightStudio);
  btnStudio.classList.toggle('active', lightStudio);
  btnStudio.textContent = lightStudio ? '🌙 다크' : '☀ 스튜디오';
  hemiLight.intensity = lightStudio ? 1.05 : 0.72;
  studioRingMat.color.setHex(lightStudio ? 0x0284c7 : 0x38bdf8);
  studioRingMat.opacity = lightStudio ? 0.24 : 0.14;
});

const btnAutoRotate = document.getElementById('btn-autorotate');
btnAutoRotate.addEventListener('click', () => {
  controls.autoRotate = !controls.autoRotate;
  btnAutoRotate.classList.toggle('active', controls.autoRotate);
});

const btnToggleDrawer = document.getElementById('btn-toggle-drawer');
btnToggleDrawer.addEventListener('click', () => {
  const collapsed = rightDrawer.classList.toggle('collapsed');
  btnToggleDrawer.classList.toggle('active', !collapsed);
});

// Mobile Slide-up Sheet Management (smoothly lifts 3D model into upper half!)
let activeMobileSheet = null; // null | 'controls' | 'bom'
const mBtnControls = document.getElementById('m-btn-controls');
const mBtnBom = document.getElementById('m-btn-bom');

function openMobileSheet(sheet) {
  if (!isMobileViewport()) return;
  if (activeMobileSheet === sheet) {
    closeMobileSheets();
    return;
  }
  activeMobileSheet = sheet;
  leftDock.classList.toggle('mobile-open', sheet === 'controls');
  rightDrawer.classList.toggle('mobile-open', sheet === 'bom');
  mBtnControls.classList.toggle('active', sheet === 'controls');
  mBtnBom.classList.toggle('active', sheet === 'bom');
  document.body.classList.add('mobile-sheet-open');

  // Shift camera target downward slightly so the 3D JS2228 rises into the upper half cleanly!
  mobileSheetYOffset = 0.56;
  camAnim = {
    startPos: camera.position.clone(),
    startTarget: controls.target.clone(),
    endPos: camera.position.clone(),
    endTarget: new THREE.Vector3(controls.target.x, 1.48 - mobileSheetYOffset, controls.target.z),
    t: 0
  };
}

function closeMobileSheets() {
  activeMobileSheet = null;
  leftDock.classList.remove('mobile-open');
  rightDrawer.classList.remove('mobile-open');
  mBtnControls.classList.remove('active');
  mBtnBom.classList.remove('active');
  document.body.classList.remove('mobile-sheet-open');

  if (mobileSheetYOffset !== 0) {
    mobileSheetYOffset = 0;
    camAnim = {
      startPos: camera.position.clone(),
      startTarget: controls.target.clone(),
      endPos: camera.position.clone(),
      endTarget: new THREE.Vector3(controls.target.x, 1.48, controls.target.z),
      t: 0
    };
  }
}

mBtnControls.addEventListener('click', () => openMobileSheet('controls'));
mBtnBom.addEventListener('click', () => openMobileSheet('bom'));
document.getElementById('btn-close-controls').addEventListener('click', closeMobileSheets);
document.getElementById('btn-close-bom').addEventListener('click', closeMobileSheets);

// =========================================================================
// 9. ZOOMABLE 2D BLUEPRINT & PART LIST MODAL
// =========================================================================
const bpModal = document.getElementById('blueprint-modal');
const bpImg = document.getElementById('bp-img');
let bpZoom = 1.0;

function openBlueprintModal() {
  bpZoom = 1.0;
  bpImg.style.transform = 'scale(1)';
  bpModal.classList.add('open');
}

function closeBlueprintModal() {
  bpModal.classList.remove('open');
}

document.getElementById('btn-blueprint').addEventListener('click', openBlueprintModal);
document.getElementById('m-btn-blueprint').addEventListener('click', openBlueprintModal);
document.getElementById('bp-close').addEventListener('click', closeBlueprintModal);
bpModal.addEventListener('click', (e) => {
  if (e.target === bpModal) closeBlueprintModal();
});

document.querySelectorAll('.bp-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.bp-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    bpImg.src = tab.dataset.img;
    bpZoom = 1.0;
    bpImg.style.transform = 'scale(1)';
  });
});

document.getElementById('bp-zoom-in').addEventListener('click', () => {
  bpZoom = Math.min(3.0, bpZoom + 0.25);
  bpImg.style.transform = `scale(${bpZoom})`;
});
document.getElementById('bp-zoom-out').addEventListener('click', () => {
  bpZoom = Math.max(0.6, bpZoom - 0.25);
  bpImg.style.transform = `scale(${bpZoom})`;
});
document.getElementById('bp-zoom-reset').addEventListener('click', () => {
  bpZoom = 1.0;
  bpImg.style.transform = 'scale(1)';
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeBlueprintModal();
    closeInspector();
    if (isMobileViewport()) closeMobileSheets();
  }
});

// =========================================================================
// 10. RESIZE & ANIMATION LOOP
// =========================================================================
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (!isMobileViewport() && activeMobileSheet) {
    closeMobileSheets();
  }
});

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, clock.getDelta());

  // Smooth camera transition
  if (camAnim) {
    camAnim.t = Math.min(1, camAnim.t + dt * 3.4);
    const ease = 1 - Math.pow(1 - camAnim.t, 3);
    camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
    controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
    if (camAnim.t >= 1) camAnim = null;
  }

  animator.update(dt);
  controls.update();

  // Keep world matrices up-to-date before projecting 3D callout pins
  model.root.updateMatrixWorld(true);
  updateCallouts();

  renderer.render(scene, camera);
}

animate();
