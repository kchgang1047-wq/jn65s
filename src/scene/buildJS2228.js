import * as THREE from 'three';

function tagSubtree(obj, meshId) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.userData.meshId = meshId;
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
}

function createHelicalSpring(radius, height, turns, wireRadius, material) {
  const pts = [];
  const steps = turns * 18;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(angle) * radius, t * height, Math.sin(angle) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const geo = new THREE.TubeGeometry(curve, steps, wireRadius, 8, false);
  return new THREE.Mesh(geo, material);
}

function createSocketBolt(radius, headH, shankL, material) {
  const g = new THREE.Group();
  const head = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, headH, 16), material);
  head.position.y = headH * 0.5;
  g.add(head);

  const socket = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.54, radius * 0.54, headH * 0.45, 6),
    new THREE.MeshStandardMaterial({ color: 0x161920, metalness: 0.4, roughness: 0.7 })
  );
  socket.position.y = headH * 0.84;
  g.add(socket);

  if (shankL > 0) {
    const shank = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, shankL, 12), material);
    shank.position.y = -shankL * 0.5;
    g.add(shank);
  }
  return g;
}

// Create a single 22mm wide-crown, 28mm leg U-staple (crown along Z, legs down -Y)
export function createWideStapleMesh(material, scale = 1) {
  const crownW = 0.22 * scale;
  const legH = 0.28 * scale;
  const wireT = 0.015 * scale;
  const g = new THREE.Group();

  const crown = new THREE.Mesh(new THREE.BoxGeometry(wireT, wireT, crownW + wireT), material);
  crown.position.y = 0;
  g.add(crown);

  const legL = new THREE.Mesh(new THREE.BoxGeometry(wireT, legH, wireT), material);
  legL.position.set(0, -legH * 0.5, crownW * 0.5);
  g.add(legL);

  const legR = new THREE.Mesh(new THREE.BoxGeometry(wireT, legH, wireT), material);
  legR.position.set(0, -legH * 0.5, -crownW * 0.5);
  g.add(legR);

  return g;
}

// Extruded plate with an inverted-U semicircular OD16mm PB-pipe cradling arch at the bottom
function createArchedNosePlate(widthZ, heightY, thicknessX, archRadius, archCenterY, material) {
  const hw = widthZ * 0.5;
  const shape = new THREE.Shape();
  // Start bottom-left outside arch
  shape.moveTo(-hw, 0);
  shape.lineTo(-archRadius, 0);
  shape.lineTo(-archRadius, archCenterY);
  // Semicircular arch over OD16mm PB pipe
  shape.absarc(0, archCenterY, archRadius, Math.PI, 0, true);
  shape.lineTo(archRadius, 0);
  shape.lineTo(hw, 0);
  // Tapered upper flanks
  shape.lineTo(hw, heightY * 0.72);
  shape.lineTo(hw * 0.76, heightY);
  shape.lineTo(-hw * 0.76, heightY);
  shape.lineTo(-hw, heightY * 0.72);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thicknessX,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.010,
    bevelSegments: 3
  });
  // Rotate so shape width runs along Z, height along Y, extrusion thickness along X
  geo.rotateY(Math.PI / 2);
  geo.translate(-thicknessX * 0.5, 0, 0);
  return new THREE.Mesh(geo, material);
}

// Extruded rounded rectangle shape helper
function createRoundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const hw = w * 0.5;
  const hh = h * 0.5;
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

export function buildJS2228(materials) {
  const root = new THREE.Group();
  root.name = 'JITOOL_JS2228';

  const parts = {};
  const explodeMap = [];
  const cutawayShellMeshes = [];
  const exteriorMeshes = [];

  const registerPart = (key, group, explodeVec) => {
    parts[key] = group;
    root.add(group);
    explodeMap.push({
      key,
      group,
      basePos: group.position.clone(),
      explodeVec: new THREE.Vector3(...explodeVec)
    });
  };

  // Master reference axes
  const CYL_X = -1.02;
  const MAG_ANGLE = 0.205; // ~11.7 deg upward slope matching exploded diagram

  // =========================================================================
  // 1. TOP HEAD CAP (#1, #2, #3) — Iconic JITOOL Crimson Red Cast Cap
  // =========================================================================
  const capGroup = new THREE.Group();
  {
    // Black rubber gasket (#3)
    const gasketShape = createRoundedRectShape(0.84, 0.78, 0.22);
    const gasketGeo = new THREE.ExtrudeGeometry(gasketShape, {
      depth: 0.025,
      bevelEnabled: false
    });
    gasketGeo.rotateX(Math.PI / 2);
    const gasket = new THREE.Mesh(gasketGeo, materials.gasketBlack);
    gasket.position.set(CYL_X, 2.365, 0);
    capGroup.add(gasket);

    // Lower cast red flange skirt (#2)
    const skirtShape = createRoundedRectShape(0.86, 0.80, 0.24);
    const skirtGeo = new THREE.ExtrudeGeometry(skirtShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 4
    });
    skirtGeo.rotateX(-Math.PI / 2);
    const skirt = new THREE.Mesh(skirtGeo, materials.jitoolRedCap);
    skirt.position.set(CYL_X, 2.37, 0);
    capGroup.add(skirt);

    // Upper sculpted domed red crown (#2)
    const crownShape = createRoundedRectShape(0.72, 0.66, 0.24);
    const crownGeo = new THREE.ExtrudeGeometry(crownShape, {
      depth: 0.20,
      bevelEnabled: true,
      bevelThickness: 0.075,
      bevelSize: 0.065,
      bevelSegments: 5
    });
    crownGeo.rotateX(-Math.PI / 2);
    const crown = new THREE.Mesh(crownGeo, materials.jitoolRedCap);
    crown.position.set(CYL_X, 2.50, 0);
    capGroup.add(crown);

    // Sculpted side reinforcing ribs on the red cap (matches diagram #2)
    for (const sx of [-1, 1]) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.42), materials.jitoolRedCap);
      rib.position.set(CYL_X + sx * 0.39, 2.56, 0);
      rib.rotation.z = sx * 0.22;
      capGroup.add(rib);
    }

    // Top circular matte-black 360° directional exhaust deflector dome
    const exhRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.28, 0.09, 32),
      materials.matteBlack
    );
    exhRing.position.set(CYL_X, 2.80, 0);
    capGroup.add(exhRing);

    const exhCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.20, 0.24, 0.055, 32),
      materials.matteBlack
    );
    exhCap.position.set(CYL_X, 2.86, 0);
    capGroup.add(exhCap);

    // Exhaust louvers + chrome center bolt
    for (let i = 0; i < 4; i++) {
      const louver = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.018, 0.03),
        materials.machinedSteel
      );
      louver.position.set(CYL_X + 0.15, 2.80 + (i - 1.5) * 0.016, 0);
      capGroup.add(louver);
    }
    const topBolt = createSocketBolt(0.048, 0.03, 0, materials.chromeSteel);
    topBolt.position.set(CYL_X, 2.885, 0);
    capGroup.add(topBolt);

    // 4 Corner cast bolt bosses + M5x25L socket bolts (#1)
    const cornerOffsets = [
      [-0.31, -0.28],
      [-0.31,  0.28],
      [ 0.31, -0.28],
      [ 0.31,  0.28]
    ];
    cornerOffsets.forEach(([ox, oz]) => {
      const boss = new THREE.Mesh(
        new THREE.CylinderGeometry(0.075, 0.088, 0.22, 18),
        materials.jitoolRedCap
      );
      boss.position.set(CYL_X + ox, 2.49, oz);
      capGroup.add(boss);

      const bolt = createSocketBolt(0.042, 0.052, 0.10, materials.chromeSteel);
      bolt.position.set(CYL_X + ox, 2.60, oz);
      capGroup.add(bolt);
    });

    // Subtle animated air exhaust puff clouds above the cap
    const puffGroup = new THREE.Group();
    puffGroup.position.set(CYL_X, 2.92, 0);
    for (let i = 0; i < 5; i++) {
      const s = new THREE.Mesh(
        new THREE.SphereGeometry(0.09 + i * 0.025, 14, 12),
        materials.airPuff
      );
      s.position.set((i - 2) * 0.08, i * 0.05, (i % 2 === 0 ? 1 : -1) * 0.05);
      puffGroup.add(s);
    }
    capGroup.userData.exhaustPuff = puffGroup;
    capGroup.add(puffGroup);
  }
  tagSubtree(capGroup, 'cap');
  exteriorMeshes.push(capGroup);
  registerPart('cap', capGroup, [0, 1.38, 0]);

  // =========================================================================
  // 2. HEAD VALVE & SPRING ASSEMBLY (#4~#9) — Inside Top Cap
  // =========================================================================
  const headValveGroup = new THREE.Group();
  {
    // #4 Exhaust seal
    const seal4 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.15, 0.04, 24),
      materials.gasketBlack
    );
    seal4.position.set(CYL_X, 2.64, 0);
    headValveGroup.add(seal4);

    // #5 Head valve guide + #6 AP48 O-ring
    const guide5 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.24, 0.08, 28),
      materials.machinedAluminum
    );
    guide5.position.set(CYL_X, 2.57, 0);
    headValveGroup.add(guide5);

    const oring6a = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.018, 12, 28),
      materials.gasketBlack
    );
    oring6a.rotation.x = Math.PI / 2;
    oring6a.position.set(CYL_X, 2.57, 0);
    headValveGroup.add(oring6a);

    // #7 Helical head valve spring
    const spring7 = createHelicalSpring(0.14, 0.16, 4, 0.014, materials.chromeSteel);
    spring7.position.set(CYL_X, 2.40, 0);
    headValveGroup.add(spring7);

    // #9 Main Head Valve plunger + #6/#8 O-rings
    const hvPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.24, 0.0),
      new THREE.Vector2(0.24, 0.07),
      new THREE.Vector2(0.18, 0.10),
      new THREE.Vector2(0.18, 0.16),
      new THREE.Vector2(0.12, 0.19),
      new THREE.Vector2(0.0, 0.19)
    ];
    const hvMesh = new THREE.Mesh(new THREE.LatheGeometry(hvPts, 28), materials.machinedAluminum);
    hvMesh.position.set(CYL_X, 2.28, 0);
    headValveGroup.add(hvMesh);

    const oring6b = new THREE.Mesh(
      new THREE.TorusGeometry(0.245, 0.018, 12, 28),
      materials.gasketBlack
    );
    oring6b.rotation.x = Math.PI / 2;
    oring6b.position.set(CYL_X, 2.315, 0);
    headValveGroup.add(oring6b);
  }
  tagSubtree(headValveGroup, 'headValve');
  registerPart('headValve', headValveGroup, [0, 0.94, 0]);

  // =========================================================================
  // 3. CYLINDER & CYLINDER GUIDE (#10, #11, #15, #16, #17)
  // =========================================================================
  const cylinderGroup = new THREE.Group();
  {
    // #10 Top cylinder seal
    const seal10 = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.032, 14, 28),
      materials.gasketBlack
    );
    seal10.rotation.x = Math.PI / 2;
    seal10.position.set(CYL_X, 2.27, 0);
    cylinderGroup.add(seal10);

    // #11 Precision stepped machined aluminum cylinder sleeve (hollow look with inner dark bore)
    const cylProfile = [
      new THREE.Vector2(0.22, 0.0),
      new THREE.Vector2(0.265, 0.0),
      new THREE.Vector2(0.265, 0.18),
      new THREE.Vector2(0.245, 0.20),
      new THREE.Vector2(0.245, 0.56),
      new THREE.Vector2(0.285, 0.60),
      new THREE.Vector2(0.285, 0.72),
      new THREE.Vector2(0.265, 0.74),
      new THREE.Vector2(0.265, 0.88),
      new THREE.Vector2(0.22, 0.88)
    ];
    const cylSleeve = new THREE.Mesh(
      new THREE.LatheGeometry(cylProfile, 32),
      materials.machinedAluminum
    );
    cylSleeve.position.set(CYL_X, 1.36, 0);
    cylinderGroup.add(cylSleeve);

    // Exhaust port rings around cylinder
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const hole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.04, 12),
        materials.matteBlack
      );
      hole.rotation.z = Math.PI / 2;
      hole.rotation.y = ang;
      hole.position.set(CYL_X + Math.cos(ang) * 0.25, 1.72, Math.sin(ang) * 0.25);
      cylinderGroup.add(hole);
    }

    // #15 Cylinder O-ring
    const oring15 = new THREE.Mesh(
      new THREE.TorusGeometry(0.275, 0.016, 12, 28),
      materials.gasketBlack
    );
    oring15.rotation.x = Math.PI / 2;
    oring15.position.set(CYL_X, 2.04, 0);
    cylinderGroup.add(oring15);

    // #16 Lower cylinder guide collar + #17 O-ring
    const guide16 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.31, 0.11, 32),
      materials.machinedSteel
    );
    guide16.position.set(CYL_X, 1.38, 0);
    cylinderGroup.add(guide16);

    const oring17 = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.018, 12, 32),
      materials.gasketBlack
    );
    oring17.rotation.x = Math.PI / 2;
    oring17.position.set(CYL_X, 1.38, 0);
    cylinderGroup.add(oring17);
  }
  tagSubtree(cylinderGroup, 'cylinder');
  registerPart('cylinder', cylinderGroup, [0, 0.44, 0]);

  // =========================================================================
  // 4. PISTON & 22mm WIDE DRIVER BLADE (#12, #13, #14)
  // =========================================================================
  const pistonGroup = new THREE.Group();
  const pistonMotionGroup = new THREE.Group();
  pistonGroup.add(pistonMotionGroup);
  {
    // #14 Machined aluminum piston head
    const pHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.215, 0.215, 0.14, 28),
      materials.machinedAluminum
    );
    pHead.position.set(CYL_X, 2.08, 0);
    pistonMotionGroup.add(pHead);

    // #13 Piston O-ring
    const pOring = new THREE.Mesh(
      new THREE.TorusGeometry(0.218, 0.020, 12, 28),
      materials.gasketBlack
    );
    pOring.rotation.x = Math.PI / 2;
    pOring.position.set(CYL_X, 2.09, 0);
    pistonMotionGroup.add(pOring);

    // #14 Wide 22mm Flat Hardened Chrome Driver Blade (width 0.225 along Z, thin along X)
    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.024, 1.16, 0.225),
      materials.chromeSteel
    );
    blade.position.set(CYL_X, 1.45, 0);
    pistonMotionGroup.add(blade);

    // Blade neck boss
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.06, 0.08, 18),
      materials.machinedSteel
    );
    neck.position.set(CYL_X, 1.98, 0);
    pistonMotionGroup.add(neck);
  }
  tagSubtree(pistonGroup, 'piston');
  registerPart('piston', pistonGroup, [0, 0.72, 0]);

  // =========================================================================
  // 5. URETHANE SHOCK BUMPER & SUPPLY SEAL (#18, #19)
  // =========================================================================
  const bumperGroup = new THREE.Group();
  {
    // #18 Supply hole seal
    const seal18 = new THREE.Mesh(
      new THREE.TorusGeometry(0.21, 0.024, 12, 24),
      materials.gasketBlack
    );
    seal18.rotation.x = Math.PI / 2;
    seal18.position.set(CYL_X, 1.29, 0);
    bumperGroup.add(seal18);

    // #19 Amber urethane tapered bumper cone
    const bPts = [
      new THREE.Vector2(0.06, 0.0),
      new THREE.Vector2(0.18, 0.0),
      new THREE.Vector2(0.21, 0.06),
      new THREE.Vector2(0.20, 0.16),
      new THREE.Vector2(0.16, 0.23),
      new THREE.Vector2(0.08, 0.23)
    ];
    const bumperMesh = new THREE.Mesh(
      new THREE.LatheGeometry(bPts, 28),
      materials.urethaneBumper
    );
    bumperMesh.position.set(CYL_X, 1.05, 0);
    bumperGroup.add(bumperMesh);
  }
  tagSubtree(bumperGroup, 'bumper');
  registerPart('bumper', bumperGroup, [-0.22, -0.14, 0]);

  // =========================================================================
  // 6. MAIN CAST-ALUMINUM BODY (#20) — Split Front/Rear for Clean Cutaway!
  // =========================================================================
  const bodyGroup = new THREE.Group();
  {
    // --- Rear solid half (-Z) of vertical cylinder housing ---
    // Note: rotateX(-PI/2) maps 2D +Y to -Z and 2D -Y to +Z!
    const rearCylShape = new THREE.Shape();
    rearCylShape.moveTo(-0.42, 0);
    rearCylShape.lineTo(0.42, 0);
    rearCylShape.lineTo(0.42, 0.22);
    rearCylShape.quadraticCurveTo(0.42, 0.39, 0.22, 0.39);
    rearCylShape.lineTo(-0.22, 0.39);
    rearCylShape.quadraticCurveTo(-0.42, 0.39, -0.42, 0.22);
    rearCylShape.closePath();

    const rearCylGeo = new THREE.ExtrudeGeometry(rearCylShape, {
      depth: 1.26,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3
    });
    rearCylGeo.rotateX(-Math.PI / 2);
    const rearCyl = new THREE.Mesh(rearCylGeo, materials.castAluminum);
    rearCyl.position.set(CYL_X, 1.08, 0);
    bodyGroup.add(rearCyl);

    // --- Front cutaway half (+Z, facing default camera!) of vertical cylinder housing ---
    const frontCylShape = new THREE.Shape();
    frontCylShape.moveTo(-0.42, 0);
    frontCylShape.lineTo(0.42, 0);
    frontCylShape.lineTo(0.42, -0.22);
    frontCylShape.quadraticCurveTo(0.42, -0.39, 0.22, -0.39);
    frontCylShape.lineTo(-0.22, -0.39);
    frontCylShape.quadraticCurveTo(-0.42, -0.39, -0.42, -0.22);
    frontCylShape.closePath();

    const frontCylGeo = new THREE.ExtrudeGeometry(frontCylShape, {
      depth: 1.26,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 3
    });
    frontCylGeo.rotateX(-Math.PI / 2);
    const frontCyl = new THREE.Mesh(frontCylGeo, materials.castAluminumCutaway);
    frontCyl.position.set(CYL_X, 1.08, 0);
    bodyGroup.add(frontCyl);
    cutawayShellMeshes.push(frontCyl);

    // Vertical cast strengthening ribs & JITOOL recessed side badges on BOTH +Z and -Z sides
    for (const side of [-1, 1]) {
      const targetMat = side > 0 ? materials.castAluminumCutaway : materials.castAluminum;
      const sideGroup = new THREE.Group();

      // Twin cast vertical ribs framing the JITOOL logo (matches #20 diagram!)
      for (const rx of [-0.18, 0.18]) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.96, 0.04), targetMat);
        rib.position.set(CYL_X + rx, 1.72, side * 0.405);
        sideGroup.add(rib);
      }

      // Lower horizontal intake/cooling ribs (matches diagram #20)
      for (let i = 0; i < 3; i++) {
        const slot = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.025, 0.035),
          materials.matteBlack
        );
        slot.position.set(CYL_X, 1.24 + i * 0.055, side * 0.405);
        sideGroup.add(slot);
      }

      // Vertical JITOOL nameplate badge
      const badge = new THREE.Mesh(
        new THREE.PlaneGeometry(0.22, 0.68),
        materials.verticalLogoDecal
      );
      badge.position.set(CYL_X, 1.78, side * 0.422);
      if (side < 0) badge.rotation.y = Math.PI;
      sideGroup.add(badge);

      bodyGroup.add(sideGroup);
      if (side > 0) {
        sideGroup.traverse((c) => {
          if (c.isMesh) cutawayShellMeshes.push(c);
        });
      }
    }

    // Lower cast nose-mount flange under cylinder body
    const lowerFlange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.28, 0.16, 24),
      materials.castAluminum
    );
    lowerFlange.position.set(CYL_X, 1.04, 0);
    bodyGroup.add(lowerFlange);

    // --- Angled Air-Reservoir Handle Neck & Frame (#20) ---
    const handleFrame = new THREE.Group();
    handleFrame.position.set(-0.62, 1.84, 0);
    handleFrame.rotation.z = 0.105; // ~6 deg sleek upward rake

    // Main hollow-cast aluminum handle core (tapers gracefully wider toward rear end-cap)
    const handlePts = [
      new THREE.Vector2(0.18, 0.0),
      new THREE.Vector2(0.19, 0.55),
      new THREE.Vector2(0.21, 1.15),
      new THREE.Vector2(0.245, 1.38),
      new THREE.Vector2(0.255, 1.70),
      new THREE.Vector2(0.0, 1.70)
    ];
    const handleTube = new THREE.Mesh(
      new THREE.LatheGeometry(handlePts, 28),
      materials.castAluminum
    );
    handleTube.rotation.z = -Math.PI / 2;
    handleTube.scale.set(1.0, 1.0, 0.78); // oval ergonomic cross-section
    handleFrame.add(handleTube);

    // Upper sculpted gusset bridge between cylinder and handle
    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.34, 0.34),
      materials.castAluminum
    );
    bridge.position.set(-0.08, 0.06, 0);
    handleFrame.add(bridge);

    bodyGroup.add(handleFrame);

    // Trigger Valve Boss housing underneath the cylinder/handle junction
    const trigBoss = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.36, 0.28),
      materials.castAluminumCutaway
    );
    trigBoss.position.set(-0.56, 1.62, 0);
    bodyGroup.add(trigBoss);
    cutawayShellMeshes.push(trigBoss);
  }
  tagSubtree(bodyGroup, 'body');
  exteriorMeshes.push(bodyGroup);
  registerPart('body', bodyGroup, [0, 0, 0]);

  // =========================================================================
  // 7. ERGONOMIC BLACK RUBBER GRIP (#21)
  // =========================================================================
  const gripGroup = new THREE.Group();
  {
    const gripHolder = new THREE.Group();
    gripHolder.position.set(-0.28, 1.88, 0);
    gripHolder.rotation.z = 0.105;

    // Sculpted palm-swell elastomer sleeve
    const gPts = [
      new THREE.Vector2(0.202, 0.00),
      new THREE.Vector2(0.218, 0.12),
      new THREE.Vector2(0.232, 0.44),
      new THREE.Vector2(0.228, 0.78),
      new THREE.Vector2(0.246, 0.98),
      new THREE.Vector2(0.235, 1.08)
    ];
    const gripSleeve = new THREE.Mesh(
      new THREE.LatheGeometry(gPts, 32),
      materials.rubberGrip
    );
    gripSleeve.rotation.z = -Math.PI / 2;
    gripSleeve.scale.set(1.0, 1.0, 0.80);
    gripHolder.add(gripSleeve);

    // Subtle crimson trim ring at front & back of rubber grip for premium finish
    for (const gx of [0.02, 1.06]) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.205, 0.012, 10, 28),
        materials.jitoolRedAccent
      );
      ring.rotation.y = Math.PI / 2;
      ring.scale.set(0.80, 1.0, 1.0);
      ring.position.x = gx;
      gripHolder.add(ring);
    }

    gripGroup.add(gripHolder);
  }
  tagSubtree(gripGroup, 'grip');
  exteriorMeshes.push(gripGroup);
  registerPart('grip', gripGroup, [0.12, 0.44, 0]);

  // =========================================================================
  // 8. REAR END CAP & MAGAZINE BRACKET (#22~#25, #28~#30)
  // =========================================================================
  const endCapGroup = new THREE.Group();
  {
    // #23 Rear end-cap rubber gasket
    const endGasket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.255, 0.255, 0.025, 28),
      materials.gasketBlack
    );
    endGasket.rotation.z = Math.PI / 2 + 0.105;
    endGasket.scale.set(1.0, 1.0, 0.78);
    endGasket.position.set(1.07, 2.02, 0);
    endCapGroup.add(endGasket);

    // #24 Main oval cast-aluminum rear end cap plate
    const endPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.265, 0.25, 0.14, 28),
      materials.castAluminum
    );
    endPlate.rotation.z = Math.PI / 2 + 0.105;
    endPlate.scale.set(1.0, 1.0, 0.78);
    endPlate.position.set(1.15, 2.03, 0);
    endCapGroup.add(endPlate);

    // #25 Three M5x20L rear cap mounting bolts
    const capBoltOffsets = [
      [0.14, 0.0],
      [-0.10, 0.12],
      [-0.10, -0.12]
    ];
    capBoltOffsets.forEach(([by, bz]) => {
      const b = createSocketBolt(0.026, 0.036, 0, materials.chromeSteel);
      b.rotation.z = -Math.PI / 2;
      b.position.set(1.22, 2.03 + by, bz);
      endCapGroup.add(b);
    });

    // #24 Integrated downward curved bracket leg connecting handle to rear of magazine!
    const armShape = new THREE.Shape();
    armShape.moveTo(1.04, 1.84);
    armShape.lineTo(1.26, 1.86);
    armShape.lineTo(1.36, 1.24);
    armShape.lineTo(1.06, 1.18);
    armShape.lineTo(1.02, 1.48);
    armShape.closePath();

    const armGeo = new THREE.ExtrudeGeometry(armShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.015,
      bevelSegments: 3
    });
    armGeo.translate(0, 0, -0.12);
    const armMesh = new THREE.Mesh(armGeo, materials.castAluminum);
    endCapGroup.add(armMesh);

    // Side lightening pocket recess on bracket arm
    const pocket = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.24, 0.27),
      materials.matteBlack
    );
    pocket.position.set(1.18, 1.50, 0);
    pocket.rotation.z = -0.12;
    endCapGroup.add(pocket);

    // #28 Holder, #29 Bushing, #1 Bolt at bottom of bracket
    const holder28 = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.16, 0.26),
      materials.matteBlack
    );
    holder28.position.set(1.24, 1.24, 0);
    endCapGroup.add(holder28);

    const mountBolt = createSocketBolt(0.030, 0.04, 0, materials.chromeSteel);
    mountBolt.rotation.z = -Math.PI / 2;
    mountBolt.position.set(1.34, 1.24, 0);
    endCapGroup.add(mountBolt);
  }
  tagSubtree(endCapGroup, 'endCap');
  exteriorMeshes.push(endCapGroup);
  registerPart('endCap', endCapGroup, [0.76, 0.16, 0]);

  // =========================================================================
  // 9. AIR PLUG & RUBBER DUST CAP (#26, #27)
  // =========================================================================
  const airPlugGroup = new THREE.Group();
  {
    const plugHolder = new THREE.Group();
    plugHolder.position.set(1.23, 2.04, 0);
    plugHolder.rotation.z = 0.105;

    // Brass hex nut collar
    const hexNut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.088, 0.09, 6),
      materials.brass
    );
    hexNut.rotation.z = -Math.PI / 2;
    hexNut.position.x = 0.05;
    plugHolder.add(hexNut);

    // #27 1/4" Quick-connect chrome air nipple profile
    const plugPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.068, 0.0),
      new THREE.Vector2(0.068, 0.06),
      new THREE.Vector2(0.050, 0.08),
      new THREE.Vector2(0.050, 0.14),
      new THREE.Vector2(0.072, 0.16),
      new THREE.Vector2(0.072, 0.21),
      new THREE.Vector2(0.055, 0.27),
      new THREE.Vector2(0.036, 0.27),
      new THREE.Vector2(0.036, 0.20)
    ];
    const nipple = new THREE.Mesh(
      new THREE.LatheGeometry(plugPts, 24),
      materials.chromeSteel
    );
    nipple.rotation.z = -Math.PI / 2;
    nipple.position.x = 0.095;
    plugHolder.add(nipple);

    // #26 Tethered black rubber dust plug cap hanging cleanly underneath
    const tetherRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.082, 0.014, 10, 20),
      materials.gasketBlack
    );
    tetherRing.rotation.y = Math.PI / 2;
    tetherRing.position.x = 0.095;
    plugHolder.add(tetherRing);

    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.018, 0.032),
      materials.gasketBlack
    );
    strap.position.set(0.16, -0.11, 0);
    strap.rotation.z = -0.58;
    plugHolder.add(strap);

    const dustCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.060, 0.068, 0.12, 16),
      materials.gasketBlack
    );
    dustCap.position.set(0.24, -0.17, 0);
    dustCap.rotation.z = 0.35;
    plugHolder.add(dustCap);

    airPlugGroup.add(plugHolder);
  }
  tagSubtree(airPlugGroup, 'airPlug');
  exteriorMeshes.push(airPlugGroup);
  registerPart('airPlug', airPlugGroup, [1.18, 0.24, 0]);

  // =========================================================================
  // 10. DOUBLE TRIGGER & SAFETY BAR (#31~#41)
  // =========================================================================
  const triggerGroup = new THREE.Group();
  const triggerPivot = new THREE.Group();
  triggerPivot.position.set(-0.62, 1.56, 0);
  triggerGroup.add(triggerPivot);
  {
    // #37 Curved ergonomic matte-black outer trigger
    const tShape = new THREE.Shape();
    tShape.moveTo(0, 0);
    tShape.lineTo(0.28, -0.05);
    tShape.quadraticCurveTo(0.22, -0.18, 0.12, -0.26);
    tShape.lineTo(0.05, -0.23);
    tShape.quadraticCurveTo(0.11, -0.14, 0.04, -0.07);
    tShape.lineTo(-0.04, -0.05);
    tShape.closePath();

    const tGeo = new THREE.ExtrudeGeometry(tShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.010,
      bevelSegments: 3
    });
    tGeo.translate(0, 0, -0.07);
    const outerTrigger = new THREE.Mesh(tGeo, materials.matteBlack);
    triggerPivot.add(outerTrigger);

    // #38 Inner secondary trigger lever (brushed steel)
    const innerTrigger = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.045, 0.06),
      materials.chromeSteel
    );
    innerTrigger.position.set(0.11, -0.04, 0);
    innerTrigger.rotation.z = -0.18;
    triggerPivot.add(innerTrigger);

    // #39 Trigger return spring
    const trigSpring = createHelicalSpring(0.025, 0.12, 4, 0.006, materials.chromeSteel);
    trigSpring.position.set(0.12, -0.02, 0);
    triggerPivot.add(trigSpring);

    // #41 Trigger pivot pin
    const pin41 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.30, 12),
      materials.chromeSteel
    );
    pin41.rotation.x = Math.PI / 2;
    triggerPivot.add(pin41);

    // #31 Safety bar + #36 Crimson safety lock switch cap
    const sBar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 0.34, 12),
      materials.chromeSteel
    );
    sBar.rotation.x = Math.PI / 2;
    sBar.position.set(-0.56, 1.72, 0);
    triggerGroup.add(sBar);

    const sCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.052, 0.05, 16),
      materials.jitoolRedAccent
    );
    sCap.rotation.x = Math.PI / 2;
    sCap.position.set(-0.56, 1.72, 0.17);
    triggerGroup.add(sCap);
  }
  tagSubtree(triggerGroup, 'trigger');
  exteriorMeshes.push(triggerGroup);
  registerPart('trigger', triggerGroup, [0.22, -0.34, 0.24]);

  // =========================================================================
  // 11. PNEUMATIC TRIGGER PILOT VALVE CARTRIDGE (#74~#88) — Inside Trigger Boss
  // =========================================================================
  const triggerValveGroup = new THREE.Group();
  {
    const vx = -0.52;
    const vy = 1.66;

    // #78 CNC Brass Valve Housing
    const vHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.088, 0.20, 22),
      materials.brass
    );
    vHousing.position.set(vx, vy + 0.02, 0);
    triggerValveGroup.add(vHousing);

    // #76 Upper spacer + #75/#77/#79 O-rings
    const spacer76 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.072, 0.05, 20),
      materials.machinedAluminum
    );
    spacer76.position.set(vx, vy + 0.145, 0);
    triggerValveGroup.add(spacer76);

    [vy + 0.14, vy + 0.07, vy - 0.02].forEach((oy, idx) => {
      const oring = new THREE.Mesh(
        new THREE.TorusGeometry(idx === 0 ? 0.074 : 0.094, 0.011, 10, 22),
        materials.gasketBlack
      );
      oring.rotation.x = Math.PI / 2;
      oring.position.set(vx, oy, 0);
      triggerValveGroup.add(oring);
    });

    // #81 Pilot valve + #85 Brass valve stem protruding downward to touch trigger
    const stem85 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 0.22, 14),
      materials.chromeSteel
    );
    stem85.position.set(vx, vy - 0.12, 0);
    triggerValveGroup.add(stem85);

    // #87 Lower hex valve cap
    const vCap87 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.068, 0.065, 6),
      materials.brass
    );
    vCap87.position.set(vx, vy - 0.10, 0);
    triggerValveGroup.add(vCap87);
  }
  tagSubtree(triggerValveGroup, 'triggerValve');
  registerPart('triggerValve', triggerValveGroup, [0.36, -0.46, 0.50]);

  // =========================================================================
  // 12. PB-PIPE ARCHED DRIVER GUIDE NOSE (#43, #51, #56, #57, #58, #59)
  // =========================================================================
  const noseGroup = new THREE.Group();
  {
    // #56 Front Driver Guide Plate with genuine OD16mm semicircular PB-pipe arch cutout!
    const driverGuide56 = createArchedNosePlate(0.38, 0.78, 0.09, 0.102, 0.11, materials.machinedSteel);
    driverGuide56.position.set(CYL_X - 0.05, 0.24, 0);
    noseGroup.add(driverGuide56);

    // #58 Rear Bottom Guide Plate with matching OD16mm semicircular PB-pipe arch cutout!
    const bottomGuide58 = createArchedNosePlate(0.38, 0.76, 0.10, 0.102, 0.11, materials.machinedSteel);
    bottomGuide58.position.set(CYL_X + 0.09, 0.24, 0);
    noseGroup.add(bottomGuide58);

    // Center crimson-anodized arch alignment mark on the front nose tip (helps operator center PB pipe!)
    const centerMark = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.08, 0.025),
      materials.jitoolRedAccent
    );
    centerMark.position.set(CYL_X - 0.10, 0.50, 0);
    noseGroup.add(centerMark);

    // Upper neck adapter block joining nose to cylinder bottom flange (#43 nozzle & #51 guide plate)
    const neckBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.30, 0.16, 0.34),
      materials.machinedSteel
    );
    neckBlock.position.set(CYL_X + 0.02, 0.96, 0);
    noseGroup.add(neckBlock);

    // #57 Mounting socket bolts on nose sides
    for (const sz of [-0.14, 0.14]) {
      for (const by of [0.84, 0.62]) {
        const b = createSocketBolt(0.024, 0.03, 0, materials.chromeSteel);
        b.rotation.z = Math.PI / 2;
        b.position.set(CYL_X - 0.11, by, sz);
        noseGroup.add(b);
      }
    }
  }
  tagSubtree(noseGroup, 'nose');
  exteriorMeshes.push(noseGroup);
  registerPart('nose', noseGroup, [-0.18, -0.62, 0]);

  // =========================================================================
  // 13. FRONT GUIDE COVER (#52, #53, #54, #55)
  // =========================================================================
  const noseCoverGroup = new THREE.Group();
  {
    const coverShape = createRoundedRectShape(0.30, 0.50, 0.05);
    const coverGeo = new THREE.ExtrudeGeometry(coverShape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.015,
      bevelSegments: 3
    });
    coverGeo.rotateY(Math.PI / 2);
    const coverMesh = new THREE.Mesh(coverGeo, materials.matteBlack);
    coverMesh.position.set(CYL_X - 0.21, 0.72, 0);
    noseCoverGroup.add(coverMesh);

    // Twin #55 M6x30L front locking bolts + #53 chrome bushings
    for (const by of [0.86, 0.58]) {
      const bolt = createSocketBolt(0.032, 0.045, 0, materials.chromeSteel);
      bolt.rotation.z = Math.PI / 2;
      bolt.position.set(CYL_X - 0.22, by, 0);
      noseCoverGroup.add(bolt);
    }
  }
  tagSubtree(noseCoverGroup, 'noseCover');
  exteriorMeshes.push(noseCoverGroup);
  registerPart('noseCover', noseCoverGroup, [-0.68, -0.58, 0]);

  // =========================================================================
  // 14. DEPTH ADJUSTMENT DIAL & HOUSING (#42, #44, #45, #46, #50)
  // =========================================================================
  const depthDialGroup = new THREE.Group();
  {
    // #42 Safety housing bracket behind nose
    const housing42 = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.34, 0.24),
      materials.castAluminum
    );
    housing42.position.set(-0.74, 1.16, 0);
    depthDialGroup.add(housing42);

    // #46 Knurled Depth-of-Drive Adjustment Dial Wheel (sleek black + red center accent!)
    const dialWheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.095, 0.14, 24),
      materials.matteBlack
    );
    dialWheel.position.set(-0.74, 0.90, 0.14);
    depthDialGroup.add(dialWheel);

    // Knurled ridges around the depth dial
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const ridge = new THREE.Mesh(
        new THREE.BoxGeometry(0.014, 0.12, 0.014),
        materials.chromeSteel
      );
      ridge.position.set(
        -0.74 + Math.cos(ang) * 0.094,
        0.90,
        0.14 + Math.sin(ang) * 0.094
      );
      ridge.rotation.y = -ang;
      depthDialGroup.add(ridge);
    }

    const dialRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.094, 0.012, 8, 24),
      materials.jitoolRedAccent
    );
    dialRing.rotation.x = Math.PI / 2;
    dialRing.position.set(-0.74, 0.96, 0.14);
    depthDialGroup.add(dialRing);

    // #45 Connector rod + #44 spring
    const connRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.28, 12),
      materials.chromeSteel
    );
    connRod.position.set(-0.74, 1.12, 0.14);
    depthDialGroup.add(connRod);

    // #50 Sculpted side safety cover
    const sideCov50 = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.14, 0.08),
      materials.matteBlack
    );
    sideCov50.position.set(-0.82, 0.92, 0.22);
    depthDialGroup.add(sideCov50);
  }
  tagSubtree(depthDialGroup, 'depthDial');
  exteriorMeshes.push(depthDialGroup);
  registerPart('depthDial', depthDialGroup, [-0.14, -0.26, 0.44]);

  // =========================================================================
  // 15. CONTACT SAFETY FOOT & ARM (#47, #48, #49, #89)
  // =========================================================================
  const contactFootGroup = new THREE.Group();
  const contactMotionGroup = new THREE.Group();
  contactFootGroup.add(contactMotionGroup);
  {
    // #49 Vertical machined contact safety foot alongside the arched nose
    const footBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.055, 0.56, 0.045),
      materials.chromeSteel
    );
    footBar.position.set(-0.88, 0.50, 0.21);
    contactMotionGroup.add(footBar);

    // Non-slip contact tip resting at floor level (y = 0.22)
    const tip = new THREE.Mesh(
      new THREE.BoxGeometry(0.11, 0.045, 0.09),
      materials.matteBlack
    );
    tip.position.set(-0.90, 0.24, 0.20);
    contactMotionGroup.add(tip);

    // #47 Cranked contact arm linking foot to depth dial
    const arm47 = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.045, 0.045),
      materials.chromeSteel
    );
    arm47.position.set(-0.81, 0.78, 0.18);
    contactMotionGroup.add(arm47);

    // #89 Contact foot compression spring
    const spring89 = createHelicalSpring(0.022, 0.13, 5, 0.005, materials.chromeSteel);
    spring89.position.set(-0.88, 0.78, 0.21);
    contactMotionGroup.add(spring89);
  }
  tagSubtree(contactFootGroup, 'contactFoot');
  exteriorMeshes.push(contactFootGroup);
  registerPart('contactFoot', contactFootGroup, [-0.08, -0.52, 0.34]);

  // =========================================================================
  // 16. WIDE-CROWN MAGAZINE RAIL & STAPLE STRIP (#61, #62, #65~#67)
  // =========================================================================
  const magazineGroup = new THREE.Group();
  const magFrame = new THREE.Group();
  magFrame.position.set(-0.84, 0.68, 0);
  magFrame.rotation.z = MAG_ANGLE;
  magazineGroup.add(magFrame);
  {
    const MAG_LEN = 2.18;

    // #61 Extruded wide-channel dark anodized aluminum magazine body
    // Bottom channel floor
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(MAG_LEN, 0.055, 0.30),
      materials.magDarkAnodized
    );
    floor.position.set(MAG_LEN * 0.5, -0.15, 0);
    magFrame.add(floor);

    // Inner core staple saddle rail (wide 22mm crown staples ride over this rail!)
    const innerRail = new THREE.Mesh(
      new THREE.BoxGeometry(MAG_LEN - 0.08, 0.23, 0.20),
      materials.magDarkAnodized
    );
    innerRail.position.set(MAG_LEN * 0.5, -0.02, 0);
    magFrame.add(innerRail);

    // Left & Right anodized outer magazine side walls
    for (const sz of [-1, 1]) {
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(MAG_LEN, 0.28, 0.032),
        materials.magDarkAnodized
      );
      wall.position.set(MAG_LEN * 0.5, -0.02, sz * 0.145);
      magFrame.add(wall);

      // Brushed silver chamfer accent trim strip along lower edge
      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(MAG_LEN - 0.04, 0.034, 0.014),
        materials.chromeSteel
      );
      trim.position.set(MAG_LEN * 0.5, -0.135, sz * 0.162);
      magFrame.add(trim);

      // Crisp JITOOL JS2228 spec decal on BOTH sides of magazine (positioned cleanly below silver cover lip)
      const decal = new THREE.Mesh(
        new THREE.PlaneGeometry(1.52, 0.175),
        materials.magDecal
      );
      decal.position.set(MAG_LEN * 0.48, -0.042, sz * 0.163);
      if (sz < 0) decal.rotation.y = Math.PI;
      magFrame.add(decal);
    }

    // #62 Lower steel reinforcement U-bracket (#62 매거진 서포트)
    const support62 = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.05, 0.34),
      materials.machinedSteel
    );
    support62.position.set(MAG_LEN * 0.72, -0.195, 0);
    magFrame.add(support62);

    const supBolt = createSocketBolt(0.026, 0.035, 0, materials.chromeSteel);
    supBolt.rotation.x = Math.PI;
    supBolt.position.set(MAG_LEN * 0.72, -0.22, 0);
    magFrame.add(supBolt);

    // Gleaming Strip of 22mm Wide-Crown Galvanized Staples riding along the rail!
    const stapleStripGroup = new THREE.Group();
    const STAPLE_COUNT = 46;
    for (let i = 0; i < STAPLE_COUNT; i++) {
      const st = createWideStapleMesh(materials.stapleZinc, 1.0);
      st.position.set(0.06 + i * 0.034, 0.132, 0);
      stapleStripGroup.add(st);
    }
    magFrame.add(stapleStripGroup);
    magazineGroup.userData.stapleStrip = stapleStripGroup;
  }
  tagSubtree(magazineGroup, 'magazine');
  exteriorMeshes.push(magazineGroup);
  registerPart('magazine', magazineGroup, [0.24, -0.52, 0]);

  // =========================================================================
  // 17. HINGED TOP MAGAZINE COVER WITH 4 VIEW SLOTS (#90, #91, #92)
  // =========================================================================
  const magCoverGroup = new THREE.Group();
  const magCoverBase = new THREE.Group();
  magCoverBase.position.set(-0.84, 0.68, 0);
  magCoverBase.rotation.z = MAG_ANGLE;
  magCoverGroup.add(magCoverBase);

  // Hinge pivot along the rear-side (-Z) top edge so it swings cleanly open!
  const magCoverPivot = new THREE.Group();
  magCoverPivot.position.set(0, 0.14, -0.15);
  magCoverBase.add(magCoverPivot);
  {
    const COV_LEN = 2.02;

    // Top brushed silver cover plate
    const topLid = new THREE.Mesh(
      new THREE.BoxGeometry(COV_LEN, 0.036, 0.31),
      materials.magCoverSilver
    );
    topLid.position.set(COV_LEN * 0.5 + 0.04, 0.032, 0.15);
    magCoverPivot.add(topLid);

    // Front (+Z) sculpted skirt featuring the 4 iconic diagonal/oval staple viewing windows!
    const skirtShape = new THREE.Shape();
    skirtShape.moveTo(0.04, -0.095);
    skirtShape.lineTo(COV_LEN + 0.04, -0.095);
    skirtShape.lineTo(COV_LEN + 0.04, 0.045);
    skirtShape.lineTo(0.04, 0.045);
    skirtShape.closePath();

    // Carve 4 sleek oval inspection windows (matches #91 in exploded.png!)
    for (let i = 0; i < 4; i++) {
      const wx = 0.36 + i * 0.15;
      const hole = new THREE.Path();
      hole.absellipse(wx, -0.024, 0.030, 0.048, 0, Math.PI * 2, false, -0.26);
      skirtShape.holes.push(hole);
    }

    const skirtGeo = new THREE.ExtrudeGeometry(skirtShape, {
      depth: 0.022,
      bevelEnabled: false
    });
    const frontSkirt = new THREE.Mesh(skirtGeo, materials.magCoverSilver);
    frontSkirt.position.set(0, 0, 0.295);
    magCoverPivot.add(frontSkirt);

    // Back (-Z) hinged flange + #90 hinge pins
    const backSkirt = new THREE.Mesh(
      new THREE.BoxGeometry(COV_LEN, 0.15, 0.022),
      materials.magCoverSilver
    );
    backSkirt.position.set(COV_LEN * 0.5 + 0.04, -0.035, 0.0);
    magCoverPivot.add(backSkirt);

    for (const px of [0.16, COV_LEN - 0.12]) {
      const hingePin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.018, 0.14, 10),
        materials.chromeSteel
      );
      hingePin.rotation.z = Math.PI / 2;
      hingePin.position.set(px, 0.0, -0.01);
      magCoverPivot.add(hingePin);
    }
  }
  tagSubtree(magCoverGroup, 'magCover');
  exteriorMeshes.push(magCoverGroup);
  registerPart('magCover', magCoverGroup, [0.28, -0.12, 0.34]);

  // =========================================================================
  // 18. STAPLE PUSHER & COILED SPRING (#63, #64)
  // =========================================================================
  const pusherGroup = new THREE.Group();
  const pusherBase = new THREE.Group();
  pusherBase.position.set(-0.84, 0.68, 0);
  pusherBase.rotation.z = MAG_ANGLE;
  pusherGroup.add(pusherBase);

  const pusherSlide = new THREE.Group();
  pusherSlide.position.set(1.66, 0.05, 0);
  pusherBase.add(pusherSlide);
  {
    // #63 Crimson-and-black high-visibility pusher block
    const pBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.22, 0.26),
      materials.jitoolRedAccent
    );
    pusherSlide.add(pBlock);

    const pThumb = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.06, 0.33),
      materials.matteBlack
    );
    pThumb.position.set(0.04, -0.06, 0);
    pusherSlide.add(pThumb);

    // #64 Constant-force coiled steel ribbon spring drum
    const coilDrum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.072, 0.12, 20),
      materials.chromeSteel
    );
    coilDrum.rotation.x = Math.PI / 2;
    coilDrum.position.set(0.22, 0.02, 0);
    pusherSlide.add(coilDrum);
  }
  tagSubtree(pusherGroup, 'pusher');
  registerPart('pusher', pusherGroup, [0.54, -0.64, 0.18]);

  // =========================================================================
  // 19. QUICK-RELEASE REAR LATCH ASSEMBLY (#68~#73)
  // =========================================================================
  const latchGroup = new THREE.Group();
  const latchBase = new THREE.Group();
  latchBase.position.set(-0.84, 0.68, 0);
  latchBase.rotation.z = MAG_ANGLE;
  latchGroup.add(latchBase);
  {
    // #69 Rear latch housing frame at magazine tail
    const lFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.34, 0.28),
      materials.machinedSteel
    );
    lFrame.position.set(2.14, 0.02, 0);
    latchBase.add(lFrame);

    // #70 Latch coil spring
    const lSpring = createHelicalSpring(0.038, 0.14, 5, 0.008, materials.chromeSteel);
    lSpring.rotation.z = -Math.PI / 2;
    lSpring.position.set(2.14, 0.11, 0);
    latchBase.add(lSpring);

    // #72 Ergonomic curved quick-release thumb latch lever
    const latchPivot = new THREE.Group();
    latchPivot.position.set(2.26, 0.06, 0);
    const lShape = new THREE.Shape();
    lShape.moveTo(0, -0.10);
    lShape.lineTo(0.08, -0.10);
    lShape.quadraticCurveTo(0.16, 0.06, 0.06, 0.24);
    lShape.lineTo(-0.02, 0.22);
    lShape.quadraticCurveTo(0.05, 0.06, 0, -0.10);

    const lGeo = new THREE.ExtrudeGeometry(lShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.010,
      bevelSegments: 2
    });
    lGeo.translate(0, 0, -0.08);
    const latchLever = new THREE.Mesh(lGeo, materials.matteBlack);
    latchPivot.add(latchLever);
    latchBase.add(latchPivot);
    latchGroup.userData.latchPivot = latchPivot;
  }
  tagSubtree(latchGroup, 'latch');
  exteriorMeshes.push(latchGroup);
  registerPart('latch', latchGroup, [0.88, -0.44, 0]);

  // =========================================================================
  // 20. FIRED WIDE-CROWN STAPLE (animated projectile)
  // =========================================================================
  const firedStaple = createWideStapleMesh(materials.stapleZinc, 1.08);
  firedStaple.visible = false;
  firedStaple.position.set(CYL_X + 0.02, 0.56, 0);
  root.add(firedStaple);

  // =========================================================================
  // 21. OPTIONAL OD16mm PB HEATING PIPE & INSULATION DEMO BASE (toggleable!)
  // =========================================================================
  const pbPipeDemo = new THREE.Group();
  pbPipeDemo.visible = false;
  {
    // Clean chamfered XPS floor heating insulation panel sitting under nose feet (y = 0.02 ~ 0.23)
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.21, 1.35),
      materials.insulationBoard
    );
    board.position.set(-0.35, 0.115, 0);
    board.receiveShadow = true;
    pbPipeDemo.add(board);

    // Subtle architectural grid lines etched on insulation board
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x475569,
      transparent: true,
      opacity: 0.45
    });
    for (let gx = -1.7; gx <= 1.1; gx += 0.35) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.004, 1.34), gridMat);
      line.position.set(gx, 0.222, 0);
      pbPipeDemo.add(line);
    }

    // OD16mm Heating PB Pipe running along X directly through the JS2228 semicircular nose arch!
    const pipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 3.35, 32),
      materials.pbPipe
    );
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(-0.35, 0.305, 0);
    pipe.castShadow = true;
    pipe.receiveShadow = true;
    pbPipeDemo.add(pipe);

    // Pre-driven galvanized 22mm wide-crown staples straddling the PB pipe behind the nose!
    const fixedStaples = new THREE.Group();
    [-0.42, 0.18, 0.78].forEach((sx) => {
      const st = createWideStapleMesh(materials.stapleZinc, 1.05);
      st.position.set(sx, 0.395, 0);
      fixedStaples.add(st);
    });
    pbPipeDemo.add(fixedStaples);
    pbPipeDemo.userData.fixedStaples = fixedStaples;
  }
  root.add(pbPipeDemo);

  return {
    root,
    parts,
    explodeMap,
    cutawayShellMeshes,
    exteriorMeshes,
    animRefs: {
      pistonMotionGroup,
      triggerPivot,
      contactMotionGroup,
      magCoverPivot,
      pusherSlide,
      latchPivot: latchGroup.userData.latchPivot,
      exhaustPuff: capGroup.userData.exhaustPuff,
      stapleStrip: magazineGroup.userData.stapleStrip,
      firedStaple,
      pbPipeDemo
    }
  };
}
