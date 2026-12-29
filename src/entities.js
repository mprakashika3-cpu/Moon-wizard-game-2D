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
 * Create floating moonlit platforms for the given level.
 */
export function createPlatforms(width, height, level = 1) {
  const groundY = height * CONFIG.world.groundRatio;

  if (level === 2) {
    return [
      {
        x: width * 0.12,
        y: groundY - 105,
        baseX: width * 0.12,
        baseY: groundY - 105,
        width: Math.min(150, width * 0.17),
        height: 14,
        hidden: false,
        revealAlpha: 1,
        moveAxis: "x",
        range: 70,
        speed: 1.8,
        phase: 0,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.36,
        y: groundY - 175,
        baseX: width * 0.36,
        baseY: groundY - 175,
        width: Math.min(140, width * 0.16),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.4,
        respawnTime: 2.2,
        moveAxis: null,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.56,
        y: groundY - 225,
        baseX: width * 0.56,
        baseY: groundY - 225,
        width: Math.min(135, width * 0.15),
        height: 14,
        hidden: false,
        revealAlpha: 1,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.2,
        respawnTime: 2.0,
        moveAxis: null,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.75,
        y: groundY - 280,
        baseX: width * 0.75,
        baseY: groundY - 280,
        width: Math.min(150, width * 0.17),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        moveAxis: "y",
        range: 30,
        speed: 1.7,
        phase: 0.8,
        dx: 0,
        dy: 0,
      },
    ];
  }

  if (level >= 4) {
    return [
      {
        x: width * 0.14,
        y: groundY - 110,
        baseX: width * 0.14,
        baseY: groundY - 110,
        width: Math.min(125, width * 0.14),
        height: 14,
        hidden: false,
        revealAlpha: 1,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.05,
        respawnTime: 2.0,
        moveAxis: "x",
        range: 55,
        speed: 2.1,
        phase: 0,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.38,
        y: groundY - 185,
        baseX: width * 0.38,
        baseY: groundY - 185,
        width: Math.min(130, width * 0.15),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.1,
        respawnTime: 2.0,
        moveAxis: "y",
        range: 34,
        speed: 2.2,
        phase: 1.0,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.64,
        y: groundY - 260,
        baseX: width * 0.64,
        baseY: groundY - 260,
        width: Math.min(130, width * 0.15),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        moveAxis: "x",
        range: 75,
        speed: 2.4,
        phase: 0.5,
        dx: 0,
        dy: 0,
      },
    ];
  }

  if (level >= 3) {
    return [
      {
        x: width * 0.18,
        y: groundY - 115,
        baseX: width * 0.18,
        baseY: groundY - 115,
        width: Math.min(135, width * 0.15),
        height: 14,
        hidden: false,
        revealAlpha: 1,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.1,
        respawnTime: 2.0,
        moveAxis: null,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.44,
        y: groundY - 200,
        baseX: width * 0.44,
        baseY: groundY - 200,
        width: Math.min(145, width * 0.16),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.2,
        respawnTime: 2.1,
        moveAxis: "x",
        range: 80,
        speed: 2.1,
        phase: 0.4,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.68,
        y: groundY - 290,
        baseX: width * 0.68,
        baseY: groundY - 290,
        width: Math.min(150, width * 0.17),
        height: 14,
        hidden: false,
        revealAlpha: 1,
        moveAxis: "y",
        range: 36,
        speed: 1.9,
        phase: 1.2,
        dx: 0,
        dy: 0,
      },
    ];
  }

  return [
    {
      x: width * 0.14,
      y: groundY - 105,
      baseX: width * 0.14,
      baseY: groundY - 105,
      width: Math.min(170, width * 0.19),
      height: 14,
      hidden: false,
      revealAlpha: 1,
      moveAxis: "x",
      range: 55,
      speed: 1.4,
      phase: 0,
      dx: 0,
      dy: 0,
    },
    {
      x: width * 0.42,
      y: groundY - 190,
      baseX: width * 0.42,
      baseY: groundY - 190,
      width: Math.min(200, width * 0.22),
      height: 14,
      hidden: true,
      revealAlpha: 0,
      revealTimer: 0,
      moveAxis: null,
      dx: 0,
      dy: 0,
    },
    {
      x: width * 0.68,
      y: groundY - 125,
      baseX: width * 0.68,
      baseY: groundY - 125,
      width: Math.min(170, width * 0.19),
      height: 14,
      hidden: false,
      revealAlpha: 1,
      moveAxis: "y",
      range: 42,
      speed: 1.6,
      phase: 1.2,
      dx: 0,
      dy: 0,
    },
    {
      x: width * 0.52,
      y: groundY - 95,
      baseX: width * 0.52,
      baseY: groundY - 95,
      width: Math.min(140, width * 0.16),
      height: 14,
      hidden: false,
      revealAlpha: 1,
      disappearing: true,
      platState: "solid",
      platTimer: 0,
      duration: 1.3,
      respawnTime: 2.2,
      moveAxis: null,
      dx: 0,
      dy: 0,
    },
    {
      x: width * 0.28,
      y: groundY - 265,
      baseX: width * 0.28,
      baseY: groundY - 265,
      width: Math.min(170, width * 0.18),
      height: 14,
      hidden: true,
      revealAlpha: 0,
      revealTimer: 0,
      moveAxis: null,
      dx: 0,
      dy: 0,
    },
  ];
}

/**
 * Smoothly update moving and disappearing platforms.
 */
export function updatePlatforms(platforms, time, dt = 0.016) {
  for (const plat of platforms) {
    const prevX = plat.x;
    const prevY = plat.y;

    if (plat.moveAxis === "x") {
      plat.x = plat.baseX + Math.sin(time * plat.speed + plat.phase) * plat.range;
    } else if (plat.moveAxis === "y") {
      plat.y = plat.baseY + Math.sin(time * plat.speed + plat.phase) * plat.range;
    }

    plat.dx = plat.x - prevX;
    plat.dy = plat.y - prevY;

    if (plat.disappearing) {
      if (plat.platState === "warning") {
        plat.platTimer -= dt;
        if (plat.platTimer <= 0) {
          plat.platState = "gone";
          plat.platTimer = plat.respawnTime;
        }
      } else if (plat.platState === "gone") {
        plat.platTimer -= dt;
        if (plat.platTimer <= 0) {
          plat.platState = "solid";
        }
      }
    }
  }
}

/**
 * Create collectible lunar crystals along the platforming path.
 */
export function createCrystals(width, height, level = 1) {
  const groundY = height * CONFIG.world.groundRatio;
  if (level === 2) {
    return [
      { x: width * 0.16, y: groundY - 140, radius: 11, phase: 0, collected: false },
      { x: width * 0.42, y: groundY - 210, radius: 11, phase: 1.1, collected: false },
      { x: width * 0.62, y: groundY - 260, radius: 11, phase: 2.2, collected: false },
    ];
  }
  if (level >= 4) {
    return [
      {
        x: width * 0.14,
        y: groundY - 110,
        baseX: width * 0.14,
        baseY: groundY - 110,
        width: Math.min(125, width * 0.14),
        height: 14,
        hidden: false,
        revealAlpha: 1,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.05,
        respawnTime: 2.0,
        moveAxis: "x",
        range: 55,
        speed: 2.1,
        phase: 0,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.38,
        y: groundY - 185,
        baseX: width * 0.38,
        baseY: groundY - 185,
        width: Math.min(130, width * 0.15),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.1,
        respawnTime: 2.0,
        moveAxis: "y",
        range: 34,
        speed: 2.2,
        phase: 1.0,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.64,
        y: groundY - 260,
        baseX: width * 0.64,
        baseY: groundY - 260,
        width: Math.min(130, width * 0.15),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        moveAxis: "x",
        range: 75,
        speed: 2.4,
        phase: 0.5,
        dx: 0,
        dy: 0,
      },
    ];
  }

  if (level >= 3) {
    return [
      { x: width * 0.24, y: groundY - 150, radius: 11, phase: 0.4, collected: false },
      { x: width * 0.5, y: groundY - 235, radius: 11, phase: 1.6, collected: false },
      { x: width * 0.74, y: groundY - 325, radius: 11, phase: 2.8, collected: false },
    ];
  }
  return [
    { x: width * 0.22, y: groundY - 140, radius: 11, phase: 0, collected: false },
    { x: width * 0.5, y: groundY - 225, radius: 11, phase: 1.3, collected: false },
    { x: width * 0.76, y: groundY - 160, radius: 11, phase: 2.4, collected: false },
  ];
}

/**
 * Create the Moonlight Exit Portal for the given level.
 */
export function createExitPortal(width, height, level = 1) {
  const groundY = height * CONFIG.world.groundRatio;
  if (level === 2) {
    return {
      x: width * 0.75 + Math.min(150, width * 0.17) * 0.5,
      y: groundY - 325,
      radius: 26,
    };
  }
  if (level >= 4) {
    return [
      {
        x: width * 0.14,
        y: groundY - 110,
        baseX: width * 0.14,
        baseY: groundY - 110,
        width: Math.min(125, width * 0.14),
        height: 14,
        hidden: false,
        revealAlpha: 1,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.05,
        respawnTime: 2.0,
        moveAxis: "x",
        range: 55,
        speed: 2.1,
        phase: 0,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.38,
        y: groundY - 185,
        baseX: width * 0.38,
        baseY: groundY - 185,
        width: Math.min(130, width * 0.15),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.1,
        respawnTime: 2.0,
        moveAxis: "y",
        range: 34,
        speed: 2.2,
        phase: 1.0,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.64,
        y: groundY - 260,
        baseX: width * 0.64,
        baseY: groundY - 260,
        width: Math.min(130, width * 0.15),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        moveAxis: "x",
        range: 75,
        speed: 2.4,
        phase: 0.5,
        dx: 0,
        dy: 0,
      },
    ];
  }

  if (level >= 3) {
    return {
      x: width * 0.68 + Math.min(150, width * 0.17) * 0.5,
      y: groundY - 340,
      radius: 26,
    };
  }
  return {
    x: width * 0.28 + Math.min(170, width * 0.18) * 0.5,
    y: groundY - 305,
    radius: 26,
  };
}

/**
 * Create the Moon Wizard player entity.
 */
export function createWizard(width, height) {
  const groundY = height * CONFIG.world.groundRatio;
  return {
    x: width * 0.5,
    y: groundY - CONFIG.wizard.radius,
    vx: 0,
    vy: 0,
    radius: CONFIG.wizard.radius,
    speed: CONFIG.wizard.speed,
    grounded: true,
    health: CONFIG.wizard.maxHealth,
    maxHealth: CONFIG.wizard.maxHealth,
    mana: CONFIG.wizard.maxMana,
    maxMana: CONFIG.wizard.maxMana,
    aimAngle: -Math.PI / 2,
    castTimer: 0,
    bobPhase: 0,
    hurtFlash: 0,
    invulnTimer: 0,
  };
}

/**
 * Create mid-level moonlit checkpoints.
 */
export function createCheckpoints(width, height, level = 1) {
  const groundY = height * CONFIG.world.groundRatio;
  if (level === 2) {
    return [{ x: width * 0.42, y: groundY - 195, radius: 18, activated: false }];
  }
  if (level >= 4) {
    return [
      {
        x: width * 0.14,
        y: groundY - 110,
        baseX: width * 0.14,
        baseY: groundY - 110,
        width: Math.min(125, width * 0.14),
        height: 14,
        hidden: false,
        revealAlpha: 1,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.05,
        respawnTime: 2.0,
        moveAxis: "x",
        range: 55,
        speed: 2.1,
        phase: 0,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.38,
        y: groundY - 185,
        baseX: width * 0.38,
        baseY: groundY - 185,
        width: Math.min(130, width * 0.15),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.1,
        respawnTime: 2.0,
        moveAxis: "y",
        range: 34,
        speed: 2.2,
        phase: 1.0,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.64,
        y: groundY - 260,
        baseX: width * 0.64,
        baseY: groundY - 260,
        width: Math.min(130, width * 0.15),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        moveAxis: "x",
        range: 75,
        speed: 2.4,
        phase: 0.5,
        dx: 0,
        dy: 0,
      },
    ];
  }

  if (level >= 3) {
    return [{ x: width * 0.48, y: groundY - 220, radius: 18, activated: false }];
  }
  return [{ x: width * 0.5, y: groundY - 210, radius: 18, activated: false }];
}

/**
 * Respawn the wizard at the active checkpoint or starting position.
 */
export function respawnWizard(wizard, width, height, checkpoint = null) {
  const groundY = height * CONFIG.world.groundRatio;
  wizard.x = checkpoint ? checkpoint.x : width * 0.5;
  wizard.y = checkpoint ? checkpoint.y - wizard.radius : groundY - wizard.radius;
  wizard.vx = 0;
  wizard.vy = 0;
  wizard.grounded = true;
  wizard.hurtFlash = 1;
  wizard.invulnTimer = 1.4;
}

/**
 * Create moving magical obstacles, rotating traps, and energy barriers.
 */
export function createObstacles(width, height, level = 1) {
  const groundY = height * CONFIG.world.groundRatio;
  const speedMult = 1 + (level - 1) * 0.18;
  const obstacles = [
    {
      type: "orb",
      x: width * 0.32,
      y: groundY - 75,
      baseX: width * 0.32,
      baseY: groundY - 75,
      radius: 14,
      axis: "x",
      range: 90,
      speed: 2.1 * speedMult,
      phase: 0,
    },
    {
      type: "trap",
      x: width * 0.56,
      y: groundY - 165,
      baseX: width * 0.56,
      baseY: groundY - 165,
      radius: 20,
      angle: 0,
      rotSpeed: 3.4 * speedMult,
      axis: "y",
      range: 45,
      speed: 2.0 * speedMult,
      phase: 1.5,
    },
    {
      type: "barrier",
      x: width * 0.44,
      y: groundY - 245,
      baseX: width * 0.44,
      baseY: groundY - 245,
      width: 12,
      height: 68,
      axis: "x",
      range: 105,
      speed: 2.4 * speedMult,
      phase: 0.7,
    },
  ];

  if (level >= 4) {
    return [
      {
        x: width * 0.14,
        y: groundY - 110,
        baseX: width * 0.14,
        baseY: groundY - 110,
        width: Math.min(125, width * 0.14),
        height: 14,
        hidden: false,
        revealAlpha: 1,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.05,
        respawnTime: 2.0,
        moveAxis: "x",
        range: 55,
        speed: 2.1,
        phase: 0,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.38,
        y: groundY - 185,
        baseX: width * 0.38,
        baseY: groundY - 185,
        width: Math.min(130, width * 0.15),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        disappearing: true,
        platState: "solid",
        platTimer: 0,
        duration: 1.1,
        respawnTime: 2.0,
        moveAxis: "y",
        range: 34,
        speed: 2.2,
        phase: 1.0,
        dx: 0,
        dy: 0,
      },
      {
        x: width * 0.64,
        y: groundY - 260,
        baseX: width * 0.64,
        baseY: groundY - 260,
        width: Math.min(130, width * 0.15),
        height: 14,
        hidden: true,
        revealAlpha: 0,
        revealTimer: 0,
        moveAxis: "x",
        range: 75,
        speed: 2.4,
        phase: 0.5,
        dx: 0,
        dy: 0,
      },
    ];
  }

  if (level >= 3) {
    obstacles.push({
      type: "trap",
      x: width * 0.72,
      y: groundY - 250,
      baseX: width * 0.72,
      baseY: groundY - 250,
      radius: 20,
      angle: 0,
      rotSpeed: -4.2,
      axis: "x",
      range: 75,
      speed: 2.6,
      phase: 2.1,
    });
  }

  return obstacles;
}

/**
 * Smoothly animate moving orbs, rotating traps, and energy barriers.
 */
export function updateObstacles(obstacles, time, dt = 0.016) {
  for (const obs of obstacles) {
    if (obs.axis === "x") {
      obs.x = obs.baseX + Math.sin(time * obs.speed + obs.phase) * obs.range;
    } else if (obs.axis === "y") {
      obs.y = obs.baseY + Math.sin(time * obs.speed + obs.phase) * obs.range;
    }
    if (obs.type === "trap") {
      obs.angle += obs.rotSpeed * dt;
    }
  }
}

/**
 * Create the Level 4 Shadow Moon Guardian Boss.
 */
export function createBoss(width, height) {
  const groundY = height * CONFIG.world.groundRatio;
  return {
    x: width * 0.5,
    y: groundY - 210,
    baseX: width * 0.5,
    baseY: groundY - 210,
    radius: 34,
    health: 300,
    maxHealth: 300,
    hurtFlash: 0,
    attackTimer: 2.2,
    warnTimer: 0,
    readyToFire: false,
    dying: false,
    deathTimer: 0,
    defeated: false,
  };
}

/**
 * Animate the Guardian Boss, attack cycle, and defeat animation.
 */
export function updateBoss(boss, time, dt) {
  if (!boss || boss.defeated) return;

  if (boss.dying) {
    boss.deathTimer -= dt;
    if (boss.deathTimer <= 0) {
      boss.dying = false;
      boss.defeated = true;
    }
    return;
  }

  boss.x = boss.baseX + Math.sin(time * 1.1) * 140;
  boss.y = boss.baseY + Math.sin(time * 2.2) * 38;
  boss.hurtFlash = Math.max(0, boss.hurtFlash - dt * 4);

  boss.attackTimer -= dt;
  boss.warnTimer = boss.attackTimer <= 0.65 && boss.attackTimer > 0 ? boss.attackTimer : 0;

  if (boss.attackTimer <= 0) {
    boss.attackTimer = 2.4;
    boss.readyToFire = true;
  }
}

/**
 * Create a 3-bolt spread of magical guardian projectiles aimed at the wizard.
 */
export function createBossBolts(boss, wizard) {
  const baseAngle = Math.atan2(wizard.y - boss.y, wizard.x - boss.x);
  const spreads = [-0.24, 0, 0.24];
  const speed = 260;

  return spreads.map((offset) => {
    const angle = baseAngle + offset;
    return {
      x: boss.x,
      y: boss.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 7,
      life: 3.2,
    };
  });
}

/**
 * Update wizard horizontal movement, jumping, gravity, and platform landing.
 */
export function updateWizard(wizard, input, dt, bounds, platforms = []) {
  let moveX = 0;

  if (input.keys.has("KeyA") || input.keys.has("ArrowLeft")) moveX -= 1;
  if (input.keys.has("KeyD") || input.keys.has("ArrowRight")) moveX += 1;

  const targetVx = moveX * wizard.speed;
  const smoothing = 1 - Math.exp(-14 * dt);
  wizard.vx += (targetVx - wizard.vx) * smoothing;

  if (moveX !== 0) {
    wizard.bobPhase += dt * 9;
  } else {
    wizard.bobPhase += dt * 2.5;
  }

  // Jump when grounded
  const jumpPressed =
    input.keys.has("Space") || input.keys.has("KeyW") || input.keys.has("ArrowUp");
  if (jumpPressed && wizard.grounded) {
    wizard.vy = CONFIG.wizard.jumpVelocity;
    wizard.grounded = false;
  }

  // Apply gravity
  wizard.vy += CONFIG.wizard.gravity * dt;

  const prevBottom = wizard.y + wizard.radius;
  wizard.x += wizard.vx * dt;
  wizard.y += wizard.vy * dt;
  const nextBottom = wizard.y + wizard.radius;

  // Horizontal bounds
  const margin = wizard.radius + 10;
  wizard.x = clamp(wizard.x, margin, bounds.width - margin);

  // Platform & ground landing detection
  wizard.grounded = false;
  if (wizard.vy >= 0) {
    for (const plat of platforms) {
      if (plat.hidden && plat.revealAlpha < 0.35) continue;
      if (plat.disappearing && plat.platState === "gone") continue;
      const withinX =
        wizard.x + wizard.radius * 0.6 > plat.x &&
        wizard.x - wizard.radius * 0.6 < plat.x + plat.width;
      if (withinX && prevBottom <= plat.y + 6 && nextBottom >= plat.y) {
        wizard.x += plat.dx || 0;
        wizard.y = plat.y - wizard.radius;
        wizard.vy = 0;
        wizard.grounded = true;
        if (plat.disappearing && plat.platState === "solid") {
          plat.platState = "warning";
          plat.platTimer = plat.duration;
        }
        break;
      }
    }
  }

  const groundY = bounds.height * CONFIG.world.groundRatio;
  if (wizard.y + wizard.radius >= groundY) {
    wizard.y = groundY - wizard.radius;
    wizard.vy = 0;
    wizard.grounded = true;
  }

  wizard.aimAngle = Math.atan2(input.pointer.y - wizard.y, input.pointer.x - wizard.x);
  wizard.mana = Math.min(wizard.maxMana, wizard.mana + CONFIG.wizard.manaRegen * dt);
  wizard.castTimer = Math.max(0, wizard.castTimer - dt);
  wizard.hurtFlash = Math.max(0, wizard.hurtFlash - dt * 3);
  wizard.invulnTimer = Math.max(0, wizard.invulnTimer - dt);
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
    trail: [],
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
