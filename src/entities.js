import { CONFIG } from "./config.js";
import { clamp, randomRange } from "./utils.js";

/**
 * Create ambient twinkling stars for the night sky.
 */
export function createStars(width, height, count = CONFIG.world.starCount) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height * 0.72,
      radius: randomRange(0.7, 2.1),
      phase: randomRange(0, Math.PI * 2),
      speed: randomRange(1.2, 3.2),
    });
  }
  return stars;
}

/**
 * Create drifting moonlit fireflies near the ground.
 */
export function createFireflies(width, height, count = CONFIG.world.fireflyCount) {
  const fireflies = [];
  for (let i = 0; i < count; i++) {
    fireflies.push({
      x: Math.random() * width,
      y: randomRange(height * 0.45, height * 0.95),
      vx: randomRange(-16, 16),
      vy: randomRange(-12, 12),
      radius: randomRange(1.5, 3.2),
      phase: randomRange(0, Math.PI * 2),
    });
  }
  return fireflies;
}

/**
 * Create the Moon Wizard player entity.
 */
export function createWizard(width, height) {
  return {
    x: width * 0.5,
    y: height * 0.65,
    vx: 0,
    vy: 0,
    radius: CONFIG.wizard.radius,
    speed: CONFIG.wizard.speed,
    health: CONFIG.wizard.maxHealth,
    maxHealth: CONFIG.wizard.maxHealth,
    mana: CONFIG.wizard.maxMana,
    maxMana: CONFIG.wizard.maxMana,
    aimAngle: -Math.PI / 2,
    castTimer: 0,
    bobPhase: 0,
    hurtFlash: 0,
  };
}

/**
 * Update wizard smooth velocity-based movement, mana regeneration, and bounds.
 */
export function updateWizard(wizard, input, dt, bounds) {
  let moveX = 0;
  let moveY = 0;

  if (input.keys.has("KeyW") || input.keys.has("ArrowUp")) moveY -= 1;
  if (input.keys.has("KeyS") || input.keys.has("ArrowDown")) moveY += 1;
  if (input.keys.has("KeyA") || input.keys.has("ArrowLeft")) moveX -= 1;
  if (input.keys.has("KeyD") || input.keys.has("ArrowRight")) moveX += 1;

  let targetVx = 0;
  let targetVy = 0;

  if (moveX !== 0 || moveY !== 0) {
    const len = Math.hypot(moveX, moveY);
    targetVx = (moveX / len) * wizard.speed;
    targetVy = (moveY / len) * wizard.speed;
    wizard.bobPhase += dt * 9;
  } else {
    wizard.bobPhase += dt * 2.5;
  }

  // Smooth acceleration and deceleration
  const smoothing = 1 - Math.exp(-14 * dt);
  wizard.vx += (targetVx - wizard.vx) * smoothing;
  wizard.vy += (targetVy - wizard.vy) * smoothing;

  wizard.x += wizard.vx * dt;
  wizard.y += wizard.vy * dt;

  const margin = wizard.radius + 10;
  wizard.x = clamp(wizard.x, margin, bounds.width - margin);
  wizard.y = clamp(wizard.y, bounds.height * 0.28, bounds.height - margin);

  wizard.aimAngle = Math.atan2(input.pointer.y - wizard.y, input.pointer.x - wizard.x);
  wizard.mana = Math.min(wizard.maxMana, wizard.mana + CONFIG.wizard.manaRegen * dt);
  wizard.castTimer = Math.max(0, wizard.castTimer - dt);
  wizard.hurtFlash = Math.max(0, wizard.hurtFlash - dt * 3);
}

/**
 * Create a lunar bolt projectile aimed from the wizard's staff.
 */
export function createMoonBolt(wizard) {
  const staffDist = wizard.radius + 10;
  const x = wizard.x + Math.cos(wizard.aimAngle) * staffDist;
  const y = wizard.y + Math.sin(wizard.aimAngle) * staffDist;

  return {
    x,
    y,
    vx: Math.cos(wizard.aimAngle) * CONFIG.bolt.speed,
    vy: Math.sin(wizard.aimAngle) * CONFIG.bolt.speed,
    radius: CONFIG.bolt.radius,
    life: CONFIG.bolt.life,
  };
}

/**
 * Spawn a shadow wisp at a random screen edge.
 */
export function createShadowWisp(width, height, wave) {
  const edge = Math.floor(Math.random() * 4);
  let x = 0;
  let y = 0;

  if (edge === 0) {
    x = Math.random() * width;
    y = -30;
  } else if (edge === 1) {
    x = width + 30;
    y = Math.random() * height;
  } else if (edge === 2) {
    x = Math.random() * width;
    y = height + 30;
  } else {
    x = -30;
    y = Math.random() * height;
  }

  return {
    x,
    y,
    radius: CONFIG.wisp.baseRadius + randomRange(-2, 4),
    speed: CONFIG.wisp.baseSpeed + wave * 9 + randomRange(-8, 12),
    wobblePhase: randomRange(0, Math.PI * 2),
  };
}

/**
 * Create a burst of glowing particles.
 */
export function createParticles(x, y, color, count = 10) {
  const particles = [];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = randomRange(40, 180);
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: randomRange(1.8, 4.2),
      life: randomRange(0.28, 0.6),
      maxLife: 0.6,
      color,
    });
  }
  return particles;
}
