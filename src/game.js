import { playSound } from "./audio.js";
import { CONFIG } from "./config.js";
import { circleCollision, resizeCanvas } from "./utils.js";
import {
  createBoss,
  createBossBolts,
  createCheckpoints,
  createCrystals,
  createExitPortal,
  createFireflies,
  createMoonBolt,
  createObstacles,
  createParticles,
  createPlatforms,
  createShadowWisp,
  createStars,
  createWizard,
  respawnWizard,
  updateBoss,
  updateObstacles,
  updatePlatforms,
  updateWizard,
} from "./entities.js";
import {
  drawBolts,
  drawBoss,
  drawBossBolts,
  drawCastleEnvironment,
  drawCheckpoints,
  drawCrystals,
  drawDamageTexts,
  drawExitPortal,
  drawLandscape,
  drawMoonlightPulse,
  drawMoonlitSky,
  drawObstacles,
  drawParticles,
  drawPlatforms,
  drawWisps,
  drawWizard,
} from "./renderer.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("scoreValue");
const waveEl = document.getElementById("waveValue");
const timerEl = document.getElementById("timerValue");
const crystalEl = document.getElementById("crystalValue");
const healthBarEl = document.getElementById("healthBar");
const manaBarEl = document.getElementById("manaBar");
const overlayEl = document.getElementById("overlay");
const overlayTitleEl = document.getElementById("overlayTitle");
const overlaySubtitleEl = document.getElementById("overlaySubtitle");
const startButtonEl = document.getElementById("startButton");
const pauseButtonEl = document.getElementById("pauseButton");

const state = {
  running: false,
  paused: false,
  width: window.innerWidth,
  height: window.innerHeight,
  time: 0,
  lastFrame: 0,
  score: 0,
  crystalCount: 0,
  level: 1,
  wave: 1,
  timeLeft: 60,
  spawnTimer: 0,
  moonlightTimer: 0,
  moonlightPulse: null,
  stars: [],
  fireflies: [],
  platforms: [],
  crystals: [],
  checkpoints: [],
  activeCheckpoint: null,
  obstacles: [],
  boss: null,
  bossBolts: [],
  exitPortal: null,
  wizard: null,
  bolts: [],
  wisps: [],
  particles: [],
  damageTexts: [],
  input: {
    keys: new Set(),
    pointer: { x: window.innerWidth * 0.5, y: window.innerHeight * 0.35, down: false },
  },
};

function syncHud() {
  scoreEl.textContent = String(state.score);
  waveEl.textContent = `L${state.level} · W${state.wave}`;
  timerEl.textContent = `${Math.ceil(state.timeLeft)}s`;
  crystalEl.textContent = String(state.crystalCount);
  if (state.wizard) {
    healthBarEl.style.width = `${(state.wizard.health / state.wizard.maxHealth) * 100}%`;
    manaBarEl.style.width = `${(state.wizard.mana / state.wizard.maxMana) * 100}%`;
  }
}

function loadLevel(level) {
  state.level = level;
  state.timeLeft = 60;
  state.bolts = [];
  state.bossBolts = [];
  state.damageTexts = [];
  state.wisps = [];
  state.moonlightPulse = null;
  state.platforms = createPlatforms(state.width, state.height, level);
  state.crystals = createCrystals(state.width, state.height, level);
  state.checkpoints = createCheckpoints(state.width, state.height, level);
  state.activeCheckpoint = null;
  state.obstacles = createObstacles(state.width, state.height, level);
  state.boss = level >= 4 ? createBoss(state.width, state.height) : null;
  state.exitPortal = createExitPortal(state.width, state.height, level);
  state.wizard = createWizard(state.width, state.height);
  syncHud();
}

function resetWorld() {
  state.score = 0;
  state.crystalCount = 0;
  state.wave = 1;
  state.spawnTimer = 0.6;
  state.particles = [];
  loadLevel(1);
}

function startGame() {
  if (state.paused) {
    togglePause();
    return;
  }
  resetWorld();
  state.running = true;
  state.paused = false;
  overlayEl.classList.add("is-hidden");
}

function togglePause() {
  if (!state.running || state.paused) return;
  state.paused = !state.paused;
  if (state.paused) {
    overlayTitleEl.textContent = "Game Paused";
    overlaySubtitleEl.textContent = `Level ${state.level} · Score: ${state.score} · Crystals: ${state.crystalCount}`;
    startButtonEl.textContent = "Resume";
    overlayEl.classList.remove("is-hidden");
  } else {
    overlayEl.classList.add("is-hidden");
  }
}

function endGame() {
  state.running = false;
  overlayTitleEl.textContent = "The Moon Fades";
  overlaySubtitleEl.textContent = `Final Score: ${state.score} · Crystals: ${state.crystalCount} · Reached Level ${state.level}.`;
  startButtonEl.textContent = "Cast Again";
  overlayEl.classList.remove("is-hidden");
}

function winGame() {
  state.running = false;
  state.particles.push(...createParticles(state.exitPortal.x, state.exitPortal.y, "#7ce8ff", 28));
  overlayTitleEl.textContent = "Realm Conquered!";
  overlaySubtitleEl.textContent = `Final Score: ${state.score} · Crystals: ${state.crystalCount} · All 4 Levels Complete!`;
  startButtonEl.textContent = "Play Again";
  overlayEl.classList.remove("is-hidden");
}

function activateMoonlight() {
  const wizard = state.wizard;
  if (!state.running || !wizard || wizard.mana < CONFIG.moonlight.cost) return;

  playSound("moonlight");
  wizard.mana -= CONFIG.moonlight.cost;
  state.moonlightPulse = {
    x: wizard.x,
    y: wizard.y,
    radius: wizard.radius,
    maxRadius: CONFIG.moonlight.range,
    alpha: 0.95,
  };
  state.particles.push(...createParticles(wizard.x, wizard.y, "#9ef0ff", 16));

  // Reveal all hidden platforms within activation range
  for (const plat of state.platforms) {
    if (!plat.hidden) continue;
    const centerX = plat.x + plat.width * 0.5;
    const centerY = plat.y + plat.height * 0.5;
    const dist = Math.hypot(centerX - wizard.x, centerY - wizard.y);
    if (dist <= CONFIG.moonlight.range) {
      plat.revealTimer = CONFIG.moonlight.duration;
      state.particles.push(...createParticles(centerX, centerY, "#d8b4ff", 10));
    }
  }
}

function tryCastBolt() {
  const wizard = state.wizard;
  if (!wizard || wizard.castTimer > 0 || wizard.mana < CONFIG.wizard.castCost) {
    return;
  }
  playSound("cast");
  wizard.mana -= CONFIG.wizard.castCost;
  wizard.castTimer = CONFIG.wizard.castCooldown;
  state.bolts.push(createMoonBolt(wizard));
}

function updateEnvironment(dt) {
  for (const fly of state.fireflies) {
    fly.x += fly.vx * dt;
    fly.y += fly.vy * dt;

    if (fly.x < 0) fly.x = state.width;
    if (fly.x > state.width) fly.x = 0;
    if (fly.y < state.height * 0.4) fly.vy = Math.abs(fly.vy);
    if (fly.y > state.height * 0.96) fly.vy = -Math.abs(fly.vy);
  }
}

function update(dt) {
  state.time += dt;
  updateEnvironment(dt);

  if (!state.running || state.paused) return;

  // Timed challenge countdown
  state.timeLeft = Math.max(0, state.timeLeft - dt);
  if (state.timeLeft <= 0) {
    endGame();
    return;
  }

  // Update per-platform Moonlight reveal timers & fade
  for (const plat of state.platforms) {
    if (plat.hidden) {
      if (plat.revealTimer > 0) {
        plat.revealTimer = Math.max(0, plat.revealTimer - dt);
      }
      const targetAlpha = plat.revealTimer > 0 ? 1 : 0;
      plat.revealAlpha += (targetAlpha - plat.revealAlpha) * Math.min(1, dt * 6);
    }
  }
  if (state.moonlightPulse) {
    state.moonlightPulse.radius = Math.min(
      state.moonlightPulse.maxRadius,
      state.moonlightPulse.radius + 580 * dt
    );
    state.moonlightPulse.alpha = Math.max(0, state.moonlightPulse.alpha - dt * 1.4);
  }

  updatePlatforms(state.platforms, state.time, dt);
  updateObstacles(state.obstacles, state.time, dt);
  updateBoss(state.boss, state.time, dt);
  if (state.boss && state.boss.readyToFire) {
    state.boss.readyToFire = false;
    state.bossBolts.push(...createBossBolts(state.boss, state.wizard));
  }

  // Update guardian projectiles & check player collision
  for (let i = state.bossBolts.length - 1; i >= 0; i--) {
    const bBolt = state.bossBolts[i];
    bBolt.x += bBolt.vx * dt;
    bBolt.y += bBolt.vy * dt;
    bBolt.life -= dt;

    if (bBolt.life <= 0) {
      state.bossBolts.splice(i, 1);
      continue;
    }

    if (state.wizard.invulnTimer <= 0 && circleCollision(bBolt, state.wizard)) {
      state.bossBolts.splice(i, 1);
      state.particles.push(...createParticles(state.wizard.x, state.wizard.y, "#ff4d79", 16));
      state.wizard.health = Math.max(0, state.wizard.health - 20);
      if (state.wizard.health <= 0) {
        endGame();
        return;
      }
      respawnWizard(state.wizard, state.width, state.height, state.activeCheckpoint);
    }
  }

  updateWizard(
    state.wizard,
    state.input,
    dt,
    { width: state.width, height: state.height },
    state.platforms
  );

  // Checkpoints activation
  for (const cp of state.checkpoints) {
    if (!cp.activated && circleCollision(state.wizard, cp)) {
      cp.activated = true;
      state.activeCheckpoint = cp;
      state.particles.push(...createParticles(cp.x, cp.y, "#7ce8ff", 16));
    }
  }

  // Check collectible crystals (+100 pts)
  for (const crystal of state.crystals) {
    if (!crystal.collected && circleCollision(state.wizard, crystal)) {
      playSound("crystal");
      crystal.collected = true;
      state.crystalCount += 1;
      state.score += 100;
      state.wizard.mana = Math.min(state.wizard.maxMana, state.wizard.mana + 35);
      state.particles.push(...createParticles(crystal.x, crystal.y, "#a8f3ff", 12));
    }
  }

  // Check exit portal: on Level 4, require defeating the Guardian Boss first
  if (state.exitPortal && circleCollision(state.wizard, state.exitPortal)) {
    if (state.boss && !state.boss.defeated) {
      return;
    }
    const levelBonus = 250 * state.level + Math.ceil(state.timeLeft) * 5;
    state.score += levelBonus;
    if (state.level < 4) {
      playSound("win");
      state.particles.push(...createParticles(state.exitPortal.x, state.exitPortal.y, "#7ce8ff", 24));
      loadLevel(state.level + 1);
      return;
    }
    winGame();
    return;
  }

  // Check moving obstacle, rotating trap & energy barrier collisions
  if (state.wizard.invulnTimer <= 0) {
    for (const obs of state.obstacles) {
      let hit = false;
      if (obs.type === "barrier") {
        const halfW = obs.width * 0.5;
        const halfH = obs.height * 0.5;
        const closestX = Math.max(obs.x - halfW, Math.min(state.wizard.x, obs.x + halfW));
        const closestY = Math.max(obs.y - halfH, Math.min(state.wizard.y, obs.y + halfH));
        hit = Math.hypot(state.wizard.x - closestX, state.wizard.y - closestY) < state.wizard.radius;
      } else {
        hit = circleCollision(state.wizard, obs);
      }

      if (hit) {
        state.particles.push(...createParticles(state.wizard.x, state.wizard.y, "#ff4d79", 18));
        state.wizard.health = Math.max(0, state.wizard.health - 25);
        if (state.wizard.health <= 0) {
          endGame();
          return;
        }
        respawnWizard(state.wizard, state.width, state.height, state.activeCheckpoint);
        break;
      }
    }
  }

  if (state.input.pointer.down) {
    tryCastBolt();
  }

  // Spawn shadow wisps
  state.spawnTimer -= dt;
  if (state.spawnTimer <= 0) {
    state.wisps.push(createShadowWisp(state.width, state.height, state.wave));
    const interval = Math.max(0.42, CONFIG.wisp.spawnInterval - state.wave * 0.08);
    state.spawnTimer = interval;
  }

  // Update bolts
  for (let i = state.bolts.length - 1; i >= 0; i--) {
    const bolt = state.bolts[i];
    bolt.trail.push({ x: bolt.x, y: bolt.y });
    if (bolt.trail.length > 6) bolt.trail.shift();
    bolt.x += bolt.vx * dt;
    bolt.y += bolt.vy * dt;
    bolt.life -= dt;

    if (
      bolt.life <= 0 ||
      bolt.x < -20 ||
      bolt.x > state.width + 20 ||
      bolt.y < -20 ||
      bolt.y > state.height + 20
    ) {
      state.bolts.splice(i, 1);
      continue;
    }

    // Hit Guardian Boss
    if (state.boss && !state.boss.defeated && !state.boss.dying && circleCollision(bolt, state.boss)) {
      state.boss.health = Math.max(0, state.boss.health - 25);
      state.boss.hurtFlash = 1;
      state.damageTexts.push({ x: bolt.x, y: bolt.y - 10, text: "-25", life: 0.7 });
      state.particles.push(...createParticles(bolt.x, bolt.y, "#b388ff", 10));
      state.bolts.splice(i, 1);

      if (state.boss.health <= 0) {
        state.boss.dying = true;
        state.boss.deathTimer = 1.2;
        state.score += 500;
        state.particles.push(...createParticles(state.boss.x, state.boss.y, "#7ce8ff", 36));
      }
    }
  }

  // Update wisps and collisions
  for (let i = state.wisps.length - 1; i >= 0; i--) {
    const wisp = state.wisps[i];
    const angle = Math.atan2(state.wizard.y - wisp.y, state.wizard.x - wisp.x);
    wisp.x += Math.cos(angle) * wisp.speed * dt;
    wisp.y += Math.sin(angle) * wisp.speed * dt;

    // Hit by bolt
    let destroyed = false;
    for (let j = state.bolts.length - 1; j >= 0; j--) {
      if (circleCollision(wisp, state.bolts[j])) {
        state.particles.push(...createParticles(wisp.x, wisp.y, CONFIG.palette.boltGlow, 12));
        state.bolts.splice(j, 1);
        state.wisps.splice(i, 1);
        state.score += 25;
        state.wave = 1 + Math.floor(state.score / 300);
        destroyed = true;
        break;
      }
    }
    if (destroyed) continue;

    // Collides with wizard
    if (circleCollision(wisp, state.wizard)) {
      state.particles.push(...createParticles(wisp.x, wisp.y, "#ff6b8b", 14));
      state.wisps.splice(i, 1);
      state.wizard.health = Math.max(0, state.wizard.health - CONFIG.wisp.damage);
      state.wizard.hurtFlash = 1;

      if (state.wizard.health <= 0) {
        endGame();
        break;
      }
    }
  }

  // Update particles & floating damage texts
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    if (p.life <= 0) {
      state.particles.splice(i, 1);
    }
  }
  for (let i = state.damageTexts.length - 1; i >= 0; i--) {
    const dmg = state.damageTexts[i];
    dmg.y -= 36 * dt;
    dmg.life -= dt;
    if (dmg.life <= 0) {
      state.damageTexts.splice(i, 1);
    }
  }

  syncHud();
}

function render() {
  drawMoonlitSky(ctx, state.width, state.height, state.stars, state.time, state.level);
  drawLandscape(ctx, state.width, state.height, state.fireflies, state.time);
  drawCastleEnvironment(ctx, state.width, state.height, state.time, state.level);
  drawPlatforms(ctx, state.platforms, state.time);
  drawCheckpoints(ctx, state.checkpoints, state.time);
  drawCrystals(ctx, state.crystals, state.time);
  drawObstacles(ctx, state.obstacles, state.time);
  drawBoss(ctx, state.boss, state.time);
  drawBossBolts(ctx, state.bossBolts);
  drawDamageTexts(ctx, state.damageTexts);
  drawExitPortal(ctx, state.exitPortal, state.time);
  drawMoonlightPulse(ctx, state.moonlightPulse);
  drawParticles(ctx, state.particles);
  drawBolts(ctx, state.bolts);
  drawWisps(ctx, state.wisps, state.time);

  if (state.wizard) {
    drawWizard(ctx, state.wizard, state.time);
  }
}

function gameLoop(timestamp) {
  const dt = Math.min(0.05, (timestamp - state.lastFrame) / 1000 || 0);
  state.lastFrame = timestamp;

  update(dt);
  render();
  requestAnimationFrame(gameLoop);
}

function handleResize() {
  const size = resizeCanvas(canvas, ctx);
  state.width = size.width;
  state.height = size.height;
  state.stars = createStars(state.width, state.height);
  state.fireflies = createFireflies(state.width, state.height);
  state.platforms = createPlatforms(state.width, state.height, state.level);
  state.crystals = createCrystals(state.width, state.height, state.level);
  state.checkpoints = createCheckpoints(state.width, state.height, state.level);
  state.activeCheckpoint = null;
  state.obstacles = createObstacles(state.width, state.height, level);
  state.exitPortal = createExitPortal(state.width, state.height, state.level);
}

function bindEvents() {
  window.addEventListener("resize", handleResize);

  window.addEventListener("keydown", (e) => {
    if (e.code.startsWith("Arrow")) {
      e.preventDefault();
    }
    if (e.code === "KeyP" || e.code === "Escape") {
      togglePause();
    }
    if (e.code === "KeyE" || e.code === "ShiftLeft" || e.code === "ShiftRight") {
      activateMoonlight();
    }
    state.input.keys.add(e.code);
  });

  window.addEventListener("keyup", (e) => {
    state.input.keys.delete(e.code);
  });

  canvas.addEventListener("pointermove", (e) => {
    state.input.pointer.x = e.clientX;
    state.input.pointer.y = e.clientY;
  });

  canvas.addEventListener("pointerdown", (e) => {
    state.input.pointer.x = e.clientX;
    state.input.pointer.y = e.clientY;
    state.input.pointer.down = true;
    if (state.running) tryCastBolt();
  });

  window.addEventListener("pointerup", () => {
    state.input.pointer.down = false;
  });

  startButtonEl.addEventListener("click", startGame);
  pauseButtonEl.addEventListener("click", togglePause);
}

function initGame() {
  handleResize();
  resetWorld();
  bindEvents();
  requestAnimationFrame(gameLoop);
}

initGame();
