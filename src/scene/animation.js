// Real-time interactive animation controller for JITOOL JS2228
// Handles: 3D Exploded View, Pneumatic Firing Cycle (contact foot, trigger, piston/driver blade,
// wide-crown staple launch, top exhaust puff, recoil, pusher advance), Magazine Open/Close, and PB Pipe Demo.

export class JS2228Animator {
  constructor(model, materials) {
    this.model = model;
    this.materials = materials;
    this.refs = model.animRefs;

    // Explode state
    this.targetExplode = 0;
    this.currentExplode = 0;

    // Magazine cover state
    this.magOpen = false;
    this.magOpenProgress = 0;

    // Staple count (max 100 staples)
    this.maxStaples = 100;
    this.staplesLeft = 100;

    // Firing cycle state
    this.firing = false;
    this.fireTimer = 0;
    this.fireDuration = 0.42;

    // PB Pipe demo mode
    this.pbPipeVisible = false;

    // Callback when staple count changes
    this.onStapleChange = null;
  }

  setExplode(value) {
    this.targetExplode = Math.max(0, Math.min(1, value));
  }

  toggleMagazine() {
    this.magOpen = !this.magOpen;
    return this.magOpen;
  }

  togglePbPipe() {
    this.pbPipeVisible = !this.pbPipeVisible;
    this.refs.pbPipeDemo.visible = this.pbPipeVisible;
    return this.pbPipeVisible;
  }

  reloadStaples() {
    this.staplesLeft = this.maxStaples;
    this.updateStapleStripVisual();
    if (this.onStapleChange) this.onStapleChange(this.staplesLeft);
  }

  triggerFire() {
    if (this.firing) return false;
    if (this.staplesLeft <= 0) {
      this.reloadStaples();
    }
    this.firing = true;
    this.fireTimer = 0;
    this.staplesLeft = Math.max(0, this.staplesLeft - 1);
    this.updateStapleStripVisual();
    if (this.onStapleChange) this.onStapleChange(this.staplesLeft);
    return true;
  }

  updateStapleStripVisual() {
    const strip = this.refs.stapleStrip;
    if (!strip) return;
    const totalMeshes = strip.children.length;
    const ratio = this.staplesLeft / this.maxStaples;
    const visibleCount = Math.ceil(ratio * totalMeshes);
    for (let i = 0; i < totalMeshes; i++) {
      strip.children[i].visible = i < visibleCount;
    }
  }

  update(dt) {
    // 1. Smooth Exploded View interpolation
    const expDiff = this.targetExplode - this.currentExplode;
    if (Math.abs(expDiff) > 0.0005) {
      this.currentExplode += expDiff * Math.min(1, dt * 8.5);
    } else {
      this.currentExplode = this.targetExplode;
    }

    const e = this.currentExplode;
    for (const item of this.model.explodeMap) {
      item.group.position.copy(item.basePos).addScaledVector(item.explodeVec, e);
    }

    // 2. Smooth Hinged Magazine Cover Open/Close + Rear Latch Release
    const targetMag = this.magOpen ? 1 : 0;
    this.magOpenProgress += (targetMag - this.magOpenProgress) * Math.min(1, dt * 9);
    if (this.refs.magCoverPivot) {
      // Swing hinged cover up & back by ~72 deg around -Z hinge edge
      this.refs.magCoverPivot.rotation.x = -this.magOpenProgress * 1.25;
    }
    if (this.refs.latchPivot) {
      this.refs.latchPivot.rotation.z = -this.magOpenProgress * 0.42;
    }

    // 3. Smooth Staple Pusher glide along magazine rail
    if (this.refs.pusherSlide) {
      const ratio = this.staplesLeft / this.maxStaples;
      const targetX = 0.24 + ratio * 1.42;
      this.refs.pusherSlide.position.x += (targetX - this.refs.pusherSlide.position.x) * Math.min(1, dt * 10);
    }

    // 4. Pneumatic Firing Cycle Animation
    if (this.firing) {
      this.fireTimer += dt;
      const p = Math.min(1, this.fireTimer / this.fireDuration);

      // Phase A (0 ~ 0.18): Contact foot pushes up + trigger squeezes
      // Phase B (0.18 ~ 0.34): High-speed downward driver strike + wide-crown staple launch + recoil
      // Phase C (0.34 ~ 0.65): Top exhaust puff dissipates + piston snaps back up
      // Phase D (0.65 ~ 1.0): Tool settles cleanly back to rest

      let contactLift = 0;
      let triggerPull = 0;
      let pistonDrop = 0;
      let recoilY = 0;
      let puffOpacity = 0;
      let puffScale = 0.4;

      if (p < 0.22) {
        const t = p / 0.22;
        contactLift = Math.sin(t * Math.PI * 0.5) * 0.085;
        triggerPull = Math.sin(t * Math.PI * 0.5) * 0.42;
      } else if (p < 0.38) {
        const t = (p - 0.22) / 0.16;
        contactLift = 0.085;
        triggerPull = 0.42;
        pistonDrop = Math.sin(t * Math.PI) * 0.72;
        recoilY = Math.sin(t * Math.PI) * 0.095;
        puffOpacity = t * 0.62;
        puffScale = 0.5 + t * 0.9;
      } else {
        const t = (p - 0.38) / 0.62;
        contactLift = (1 - t) * 0.085;
        triggerPull = (1 - t) * 0.42;
        pistonDrop = 0;
        recoilY = Math.max(0, (1 - t * 2.2)) * 0.04;
        puffOpacity = Math.max(0, (1 - t * 1.4)) * 0.62;
        puffScale = 1.4 + t * 1.1;
      }

      this.refs.contactMotionGroup.position.y = contactLift;
      this.refs.triggerPivot.rotation.z = -triggerPull;
      this.refs.pistonMotionGroup.position.y = -pistonDrop;
      this.model.root.position.y = recoilY;
      this.model.root.rotation.z = -recoilY * 0.45;

      // Top exhaust air puff
      this.materials.airPuff.opacity = puffOpacity;
      this.refs.exhaustPuff.scale.setScalar(puffScale);
      this.refs.exhaustPuff.position.y = 2.92 + (puffScale - 0.5) * 0.28;

      // Wide-crown 22mm staple firing trajectory
      if (p >= 0.24 && p <= 0.88) {
        const st = (p - 0.24) / 0.64;
        this.refs.firedStaple.visible = true;
        if (this.pbPipeVisible) {
          // Drive straight down onto the OD16mm PB pipe and lock cleanly at y = 0.395
          const startY = 0.62;
          const lockY = 0.395;
          const dropT = Math.min(1, st * 3.2);
          this.refs.firedStaple.position.set(-1.00, startY - (startY - lockY) * dropT, 0);
        } else {
          // Free-air firing demo: shoot straight downward cleanly below the arched nose
          this.refs.firedStaple.position.set(-1.00, 0.56 - st * 0.92, 0);
        }
      } else {
        this.refs.firedStaple.visible = false;
      }

      if (p >= 1) {
        this.firing = false;
        this.refs.contactMotionGroup.position.y = 0;
        this.refs.triggerPivot.rotation.z = 0;
        this.refs.pistonMotionGroup.position.y = 0;
        this.model.root.position.y = 0;
        this.model.root.rotation.z = 0;
        this.materials.airPuff.opacity = 0;
        this.refs.firedStaple.visible = false;
      }
    }
  }
}
