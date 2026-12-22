// The renderer supplies its own Three.js vector classes to avoid a second engine.
const WALK_SPEED = 2.15;
const BRISK_SPEED = 3.3;
// With the V8 raised: slower than staff closing in (1.45), and no brisk walk.
const FILMING_SPEED = 1.4;
const EYE_HEIGHT = 1.62;
const GRAVITY = 10.8;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function bindHeadBob(player, checkbox) {
  const key = 'hotel-head-bob';
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  checkbox.checked = saved === 'on' || (saved !== 'off' && !reduced);
  player.setHeadBob(checkbox.checked);
  checkbox.addEventListener('change', () => {
    player.setHeadBob(checkbox.checked);
    try { localStorage.setItem(key, checkbox.checked ? 'on' : 'off'); } catch {}
  });
}

export class PlayerController {
  constructor(camera, canvas, world, onLockChange, touch, {Vector2, Vector3, radius}) {
    this.camera = camera;
    this.canvas = canvas;
    this.world = world;
    this.onLockChange = onLockChange;
    this.touch = touch;
    this.radius = radius;
    this.stick = new Vector2();
    this.brisk = false;
    this.stride = .68;
    this.still = 0;
    this.foot = 1;
    this.bobAmp = 0;
    this.dip = 0;
    this.roll = 0;
    this.headBob = true;
    this.position = new Vector3(0, EYE_HEIGHT, 0);
    this.yaw = this.pitch = 0;
    this.keys = new Set();
    this.verticalSpeed = 0;
    this.grounded = true;
    this.seat = null;
    this.locked = false;
    this.lookSpeed = .65;
    this.dx = this.dy = 0;
    this.up = new Vector3(0, 1, 0);
    this.forward = new Vector3();
    this.right = new Vector3();
    this.move = new Vector3();

    canvas.addEventListener('pointerdown', e => {
      if (!this.touch && this.locked && document.pointerLockElement !== canvas && e.button === 0) {
        this.lastPointer = {x:e.clientX, y:e.clientY};
        canvas.setPointerCapture(e.pointerId);
      }
    });
    canvas.addEventListener('lostpointercapture', () => { this.lastPointer = null; });
    this.handleKeyDown = e => {
      if (!this.locked) return;
      if (e.code === 'Escape' && !document.pointerLockElement) this.handleLock();
      else if (e.code === 'Space') {
        e.preventDefault();
        if (!e.repeat) this.jumpOrStand();
      } else {
        if (e.code.startsWith('Arrow') || ['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight'].includes(e.code)) e.preventDefault();
        this.keys.add(e.code);
      }
    };
    this.handleKeyUp = e => this.keys.delete(e.code);
    this.handleMouseMove = e => {
      if (!this.locked) return;
      let x = e.movementX || 0, y = e.movementY || 0;
      if (document.pointerLockElement !== canvas) {
        if (!(e.buttons & 1) || !this.lastPointer) return;
        x = e.clientX - this.lastPointer.x;
        y = e.clientY - this.lastPointer.y;
        this.lastPointer = {x:e.clientX, y:e.clientY};
      }
      this.dx += clamp(x, -100, 100);
      this.dy += clamp(y, -100, 100);
    };
    this.handleBlur = () => {
      this.keys.clear();
      this.dx = this.dy = 0;
      this.lastPointer = null;
      this.clearBob();
    };
    this.handleLock = () => {
      this.handleBlur();
      this.locked = document.pointerLockElement === this.canvas;
      this.onLockChange?.(this.locked);
    };
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('blur', this.handleBlur);
    if (!touch) {
      document.addEventListener('mousemove', this.handleMouseMove);
      document.addEventListener('pointerlockchange', this.handleLock);
    }
    this.syncCamera();
  }

  jumpOrStand() {
    if (this.world.ride || !this.locked || this.napping) return;
    if (this.seat) return this.standUp();
    if (this.grounded) {
      this.grounded = false;
      this.verticalSpeed = 3.45;
    }
  }

  update(dt) {
    if (!this.locked || this.napping) {
      this.clearBob();
      return;
    }
    const horizontal = Number(this.keys.has('ArrowLeft')) - Number(this.keys.has('ArrowRight'));
    const vertical = Number(this.keys.has('ArrowUp')) - Number(this.keys.has('ArrowDown'));
    const look = 1 - Math.exp(-dt / .017);
    const dx = this.dx * look, dy = this.dy * look;
    this.dx -= dx;
    this.dy -= dy;
    this.yaw += (horizontal * dt * 1.45 - dx * .0022) * this.lookSpeed;
    this.pitch = clamp(this.pitch + (vertical * dt * 1.3 - dy * .0022) * this.lookSpeed, -1.52, 1.52);
    const forward = this.stick.y + Number(this.keys.has('KeyW')) - Number(this.keys.has('KeyS'));
    const right = this.stick.x + Number(this.keys.has('KeyD')) - Number(this.keys.has('KeyA'));
    const wasGrounded = this.grounded;
    const {x, z} = this.position;
    const filming = Boolean(this.filming);
    const brisk = !filming && (this.brisk || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight'));
    if (!this.world.ride && !this.seat && (forward || right)) {
      this.forward.set(0, 0, -1).applyAxisAngle(this.up, this.yaw);
      this.right.set(1, 0, 0).applyAxisAngle(this.up, this.yaw);
      this.move.copy(this.forward).multiplyScalar(forward).addScaledVector(this.right, right);
      if (this.touch) this.move.clampLength(0, 1);
      else this.move.normalize();
      const distance = (filming ? FILMING_SPEED : brisk ? BRISK_SPEED : WALK_SPEED) * dt;
      this.moveAndCollide(this.move.x * distance, this.move.z * distance);
    }
    if (this.seat) this.position.lerp(this.seat.target, 1 - Math.exp(-dt * 12));
    else this.updateHeight(dt);

    const f = Math.hypot(this.position.x - x, this.position.z - z);
    const speed = dt > 0 ? f / dt : 0;
    const target = this.headBob && this.grounded && !this.seat && !this.world.ride
      ? Math.min(1, speed / WALK_SPEED) : 0;
    this.bobAmp += (target - this.bobAmp) * (1 - Math.exp(-12 * dt));
    this.dip *= Math.exp(-8 * dt);

    // The sound and camera share one distance accumulator, including its remainder.
    if (!this.seat && this.grounded && !wasGrounded) {
      this.onFootfall?.(brisk, true);
      this.stride = this.still = 0;
    } else if (!this.seat && this.grounded && f > 1e-5) {
      this.still = 0;
      this.stride += f / (brisk ? 1.04 : .86);
      if (this.stride >= 1) {
        this.stride %= 1;
        this.foot = -this.foot;
        this.onFootfall?.(brisk, false);
      }
    } else {
      // Keep the last rendered phase while the sound resets for the next walk.
      if (this.still === 0) this.restPhase = this.stride;
      if ((this.still += dt) > .26) this.stride = .68;
    }
    this.syncCamera(dt);
  }

  sitDown(target) {
    if (!this.seat && this.grounded) {
      this.seat = {origin:this.position.clone(), target:target.clone()};
      this.verticalSpeed = 0;
      this.clearBob();
    }
  }

  standUp() {
    if (!this.seat) return;
    this.position.copy(this.seat.origin);
    this.seat = null;
    this.resetHeight();
    this.syncCamera();
  }

  updateHeight(dt) {
    const {x, z} = this.position;
    const floor = this.world.floorAt(x, z) + EYE_HEIGHT;
    if (this.grounded) {
      this.position.y = floor;
      return;
    }
    this.position.y += this.verticalSpeed * dt - .5 * GRAVITY * dt * dt;
    this.verticalSpeed -= GRAVITY * dt;
    const ceiling = this.world.ceilingAt(x, z) - .18;
    if (this.position.y >= ceiling) {
      this.position.y = ceiling;
      this.verticalSpeed = Math.min(this.verticalSpeed, 0);
    }
    if (this.position.y <= floor) {
      if (this.headBob) this.dip = Math.min(.08, Math.abs(this.verticalSpeed) * .024);
      this.resetHeight();
    }
  }

  resetHeight() {
    this.grounded = true;
    this.verticalSpeed = 0;
    this.position.y = this.world.floorAt(this.position.x, this.position.z) + EYE_HEIGHT;
  }

  moveAndCollide(x, z) {
    if (this.world.ride) return;
    const steps = Math.max(1, Math.ceil(Math.hypot(x, z) / (this.radius * .45)));
    const dx = x / steps, dz = z / steps;
    for (let i = 0; i < steps; i++) {
      this.position.x += dx;
      this.resolveCollisions();
      this.position.z += dz;
      this.resolveCollisions();
    }
  }

  resolveCollisions() {
    const radius = this.radius;
    for (const box of this.world.collidersNear(this.position.x, this.position.z, radius + .2)) {
      const {x, z} = this.position;
      const dx = x - clamp(x, box.minX, box.maxX), dz = z - clamp(z, box.minZ, box.maxZ);
      const squared = dx * dx + dz * dz;
      if (squared >= radius * radius) continue;
      if (squared > 1e-8) {
        const distance = Math.sqrt(squared), depth = radius - distance;
        this.position.x += dx / distance * depth;
        this.position.z += dz / distance * depth;
      } else {
        const left = Math.abs(x - box.minX), right = Math.abs(box.maxX - x);
        const near = Math.abs(z - box.minZ), far = Math.abs(box.maxZ - z);
        const nearest = Math.min(left, right, near, far);
        if (nearest === left) this.position.x = box.minX - radius;
        else if (nearest === right) this.position.x = box.maxX + radius;
        else if (nearest === near) this.position.z = box.minZ - radius;
        else this.position.z = box.maxZ + radius;
      }
    }
  }

  setHeadBob(enabled) {
    this.headBob = enabled;
    if (!enabled) this.clearBob();
  }

  clearBob() {
    this.bobAmp = this.dip = this.roll = 0;
    this.syncCamera();
  }

  syncCamera(dt = 0) {
    if (!this.headBob || this.seat || this.world.ride || this.napping || !this.locked) {
      this.bobAmp = this.dip = this.roll = 0;
    }
    const phase = this.still > .26 ? this.restPhase : this.stride;
    const bob = -Math.cos(2 * Math.PI * phase) * .02 * this.bobAmp;
    const sway = Math.sin(Math.PI * phase) * this.foot * .012 * this.bobAmp;
    this.roll += (sway * .25 - this.roll) * (1 - Math.exp(-8 * dt));
    const {x, y, z} = this.position;
    this.camera.position.set(x + Math.cos(this.yaw) * sway, y + bob - this.dip, z - Math.sin(this.yaw) * sway);
    this.camera.rotation.set(this.pitch, this.yaw, this.roll, 'YXZ');
  }

  // Staff visibility, pinning and sting checks use the unshifted player view.
  get watchCamera() {
    const view = this._watchCamera ??= this.camera.clone(false);
    view.position.copy(this.position);
    view.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    view.projectionMatrix.copy(this.camera.projectionMatrix);
    view.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse);
    return view;
  }
}
