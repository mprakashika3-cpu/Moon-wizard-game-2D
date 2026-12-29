import { CONFIG } from "./config.js";

/**
 * Draw the moonlit sky gradient, twinkling stars, and glowing full moon.
 */
export function drawMoonlitSky(ctx, width, height, stars, time, level = 1) {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, CONFIG.palette.skyTop);
  skyGrad.addColorStop(0.52, CONFIG.palette.skyMid);
  skyGrad.addColorStop(1, CONFIG.palette.skyHorizon);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Twinkling stars with subtle cross-glint on larger stars
  for (const star of stars) {
    const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * star.speed + star.phase));
    ctx.fillStyle = `rgba(232, 242, 255, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();

    if (star.radius > 1.75) {
      ctx.strokeStyle = `rgba(210, 235, 255, ${(alpha * 0.45).toFixed(2)})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(star.x - 4, star.y);
      ctx.lineTo(star.x + 4, star.y);
      ctx.moveTo(star.x, star.y - 4);
      ctx.lineTo(star.x, star.y + 4);
      ctx.stroke();
    }
  }

  // Full moon (giant glowing moon on final Level 4)
  const isFinal = level >= 4;
  const moonX = isFinal ? width * 0.5 : width * 0.78;
  const moonY = isFinal ? height * 0.24 : height * 0.19;
  const moonRadius = Math.min(width, height) * (isFinal ? 0.145 : 0.085);

  const outerHalo = ctx.createRadialGradient(moonX, moonY, moonRadius * 0.6, moonX, moonY, moonRadius * 4.2);
  outerHalo.addColorStop(0, CONFIG.palette.moonGlowOuter);
  outerHalo.addColorStop(1, "rgba(124, 184, 255, 0)");
  ctx.fillStyle = outerHalo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonRadius * 4.2, 0, Math.PI * 2);
  ctx.fill();

  const innerHalo = ctx.createRadialGradient(moonX, moonY, moonRadius * 0.4, moonX, moonY, moonRadius * 2.1);
  innerHalo.addColorStop(0, CONFIG.palette.moonGlowInner);
  innerHalo.addColorStop(1, "rgba(210, 232, 255, 0)");
  ctx.fillStyle = innerHalo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonRadius * 2.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = CONFIG.palette.moonCore;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
  ctx.fill();

  // Subtle lunar craters
  ctx.fillStyle = CONFIG.palette.moonCrater;
  ctx.beginPath();
  ctx.arc(moonX - moonRadius * 0.28, moonY - moonRadius * 0.18, moonRadius * 0.18, 0, Math.PI * 2);
  ctx.arc(moonX + moonRadius * 0.22, moonY + moonRadius * 0.24, moonRadius * 0.14, 0, Math.PI * 2);
  ctx.arc(moonX - moonRadius * 0.05, moonY + moonRadius * 0.35, moonRadius * 0.1, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draw a stylized layered pine tree silhouette.
 */
function drawPineTree(ctx, x, baseY, treeHeight, treeWidth, color) {
  ctx.fillStyle = color;
  const tiers = 3;
  for (let i = 0; i < tiers; i++) {
    const tierBottom = baseY - (treeHeight * i) / (tiers + 0.5);
    const tierTop = tierBottom - treeHeight * 0.48;
    const halfW = (treeWidth * (1 - i * 0.22)) / 2;

    ctx.beginPath();
    ctx.moveTo(x, tierTop);
    ctx.lineTo(x + halfW, tierBottom);
    ctx.lineTo(x - halfW, tierBottom);
    ctx.closePath();
    ctx.fill();
  }
}

/**
 * Draw layered mountains, pine forest silhouettes, mist, and fireflies.
 */
export function drawLandscape(ctx, width, height, fireflies, time) {
  const horizonY = height * CONFIG.world.groundRatio;

  // 1. Far mountain range with subtle moonlit rim
  ctx.fillStyle = CONFIG.palette.mountainFar;
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, horizonY - 70);
  ctx.lineTo(width * 0.14, horizonY - 145);
  ctx.lineTo(width * 0.28, horizonY - 95);
  ctx.lineTo(width * 0.44, horizonY - 175);
  ctx.lineTo(width * 0.62, horizonY - 105);
  ctx.lineTo(width * 0.78, horizonY - 160);
  ctx.lineTo(width * 0.92, horizonY - 110);
  ctx.lineTo(width, horizonY - 135);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = CONFIG.palette.mountainRim;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, horizonY - 70);
  ctx.lineTo(width * 0.14, horizonY - 145);
  ctx.lineTo(width * 0.28, horizonY - 95);
  ctx.lineTo(width * 0.44, horizonY - 175);
  ctx.lineTo(width * 0.62, horizonY - 105);
  ctx.lineTo(width * 0.78, horizonY - 160);
  ctx.lineTo(width * 0.92, horizonY - 110);
  ctx.lineTo(width, horizonY - 135);
  ctx.stroke();

  // 2. Midground ridge + distant pine silhouettes
  ctx.fillStyle = CONFIG.palette.hillMid;
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, horizonY - 30);
  ctx.quadraticCurveTo(width * 0.25, horizonY - 78, width * 0.55, horizonY - 22);
  ctx.quadraticCurveTo(width * 0.8, horizonY + 18, width, horizonY - 42);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  const midTreeCount = Math.max(10, Math.floor(width / 95));
  for (let i = 0; i <= midTreeCount; i++) {
    const tx = (i / midTreeCount) * width;
    const ty = horizonY - 24 + Math.sin(i * 1.7) * 14;
    const th = 42 + (i % 3) * 14;
    drawPineTree(ctx, tx, ty, th, th * 0.55, CONFIG.palette.treeMid);
  }

  // 3. Foreground hill + framing forest (keeps center arena clear)
  ctx.fillStyle = CONFIG.palette.hillFront;
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, horizonY + 12);
  ctx.quadraticCurveTo(width * 0.35, horizonY - 18, width * 0.7, horizonY + 22);
  ctx.quadraticCurveTo(width * 0.88, horizonY + 36, width, horizonY + 4);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  const edgeTrees = [
    { x: width * 0.03, y: horizonY + 28, h: 105 },
    { x: width * 0.09, y: horizonY + 36, h: 82 },
    { x: width * 0.91, y: horizonY + 34, h: 86 },
    { x: width * 0.97, y: horizonY + 24, h: 112 },
  ];
  for (const tree of edgeTrees) {
    drawPineTree(ctx, tree.x, tree.y, tree.h, tree.h * 0.52, CONFIG.palette.treeFront);
  }

  // 4. Soft moonlit ground mist
  const mistGrad = ctx.createLinearGradient(0, horizonY - 45, 0, height);
  mistGrad.addColorStop(0, "rgba(124, 232, 255, 0)");
  mistGrad.addColorStop(1, CONFIG.palette.mist);
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, horizonY - 45, width, height - horizonY + 45);

  // 5. Drifting fireflies
  for (const fly of fireflies) {
    const glow = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * 3 + fly.phase));
    ctx.fillStyle = `rgba(140, 245, 255, ${glow.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(fly.x, fly.y, fly.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Draw a moonlit gothic castle, floating islands, and fantasy decorations.
 */
export function drawCastleEnvironment(ctx, width, height, time = 0, level = 1) {
  const horizonY = height * CONFIG.world.groundRatio;
  const isFinal = level >= 4;

  // 1. Distant Moonlit Castle Silhouette
  const castleX = isFinal ? width * 0.5 : width * 0.62;
  const castleY = horizonY - 22;
  ctx.fillStyle = isFinal ? "#0e1842" : "#0b1330";

  // Main keep & battlements
  ctx.fillRect(castleX - 55, castleY - 95, 110, 95);
  // Left & right towers
  ctx.fillRect(castleX - 78, castleY - 125, 28, 125);
  ctx.fillRect(castleX + 50, castleY - 118, 28, 118);

  // Pointed spires
  ctx.beginPath();
  ctx.moveTo(castleX - 82, castleY - 125);
  ctx.lineTo(castleX - 64, castleY - 170);
  ctx.lineTo(castleX - 46, castleY - 125);
  ctx.moveTo(castleX + 46, castleY - 118);
  ctx.lineTo(castleX + 64, castleY - 160);
  ctx.lineTo(castleX + 82, castleY - 118);
  ctx.moveTo(castleX - 22, castleY - 95);
  ctx.lineTo(castleX, castleY - 148);
  ctx.lineTo(castleX + 22, castleY - 95);
  ctx.fill();

  // Glowing castle windows
  ctx.fillStyle = "rgba(124, 232, 255, 0.7)";
  const windows = [
    [castleX - 64, castleY - 95],
    [castleX + 64, castleY - 90],
    [castleX - 18, castleY - 62],
    [castleX + 18, castleY - 62],
  ];
  for (const [wx, wy] of windows) {
    ctx.beginPath();
    ctx.arc(wx, wy, 3.2, Math.PI, 0);
    ctx.lineTo(wx + 3.2, wy + 7);
    ctx.lineTo(wx - 3.2, wy + 7);
    ctx.closePath();
    ctx.fill();
  }

  // 2. Floating Islands with hanging crystals
  const islands = [
    { x: width * 0.14, y: height * 0.28, w: 96, phase: 0 },
    { x: width * 0.86, y: height * 0.34, w: 82, phase: 2.1 },
  ];
  for (const isl of islands) {
    const floatY = isl.y + Math.sin(time * 1.4 + isl.phase) * 5;
    ctx.save();
    ctx.translate(isl.x, floatY);

    // Underside lunar glow
    ctx.fillStyle = "rgba(124, 232, 255, 0.14)";
    ctx.beginPath();
    ctx.ellipse(0, 12, isl.w * 0.55, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rocky underside
    ctx.fillStyle = "#10193d";
    ctx.beginPath();
    ctx.moveTo(-isl.w * 0.5, 0);
    ctx.lineTo(isl.w * 0.5, 0);
    ctx.lineTo(isl.w * 0.18, 28);
    ctx.lineTo(-isl.w * 0.12, 34);
    ctx.closePath();
    ctx.fill();

    // Top turf
    ctx.fillStyle = "#1c2d63";
    ctx.beginPath();
    ctx.ellipse(0, 0, isl.w * 0.52, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Small glowing crystal on island
    ctx.fillStyle = "#7ce8ff";
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(5, -4);
    ctx.lineTo(-5, -4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 3. Enhanced Crystal Forest: glowing multi-faceted crystal clusters & floating runes
  const crystalClusters = [
    { x: width * 0.06, scale: 1.0, color: "#7ce8ff", phase: 0 },
    { x: width * 0.22, scale: 0.75, color: "#b388ff", phase: 1.4 },
    { x: width * 0.79, scale: 0.8, color: "#b388ff", phase: 2.6 },
    { x: width * 0.94, scale: 1.05, color: "#7ce8ff", phase: 0.9 },
  ];

  for (const cluster of crystalClusters) {
    const pulse = 0.75 + 0.25 * Math.sin(time * 2.8 + cluster.phase);
    const baseY = horizonY + 8;

    ctx.save();
    ctx.translate(cluster.x, baseY);
    ctx.scale(cluster.scale, cluster.scale);

    // Soft ambient crystal glow
    const glow = ctx.createRadialGradient(0, -12, 2, 0, -12, 34 * pulse);
    glow.addColorStop(0, cluster.color === "#7ce8ff" ? "rgba(124, 232, 255, 0.32)" : "rgba(179, 136, 255, 0.32)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -12, 34 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Main center crystal shard
    ctx.shadowColor = cluster.color;
    ctx.shadowBlur = 12 * pulse;
    ctx.fillStyle = cluster.color;
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.lineTo(7, -6);
    ctx.lineTo(4, 4);
    ctx.lineTo(-4, 4);
    ctx.lineTo(-7, -6);
    ctx.closePath();
    ctx.fill();

    // Side crystal shards
    ctx.globalAlpha = 0.82;
    ctx.beginPath();
    ctx.moveTo(-11, -17);
    ctx.lineTo(-4, -2);
    ctx.lineTo(-8, 4);
    ctx.lineTo(-14, 2);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(12, -19);
    ctx.lineTo(15, 2);
    ctx.lineTo(7, 4);
    ctx.lineTo(5, -4);
    ctx.closePath();
    ctx.fill();

    // Floating arcane spore above cluster
    const sporeY = -38 + Math.sin(time * 2.2 + cluster.phase) * 5;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(Math.cos(time * 1.5 + cluster.phase) * 5, sporeY, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

/**
 * Draw floating moonlit platforms, including hidden platforms revealed by Moonlight.
 */
export function drawPlatforms(ctx, platforms, time = 0) {
  for (const plat of platforms) {
    if (plat.hidden && plat.revealAlpha <= 0.02) continue;
    if (plat.disappearing && plat.platState === "gone") continue;

    ctx.save();
    const isWarning = plat.disappearing && plat.platState === "warning";
    const shakeX = isWarning ? Math.sin(time * 48) * 2.5 : 0;
    const warningAlpha = isWarning ? 0.45 + 0.55 * Math.abs(Math.sin(time * 16)) : 1;

    ctx.globalAlpha = (plat.hidden ? plat.revealAlpha : 1) * warningAlpha;

    const shimmer = plat.hidden ? 16 + 6 * Math.sin(time * 5) : 12;
    ctx.shadowColor = isWarning
      ? "rgba(255, 184, 108, 0.85)"
      : plat.hidden
        ? "rgba(179, 136, 255, 0.75)"
        : "rgba(124, 232, 255, 0.35)";
    ctx.shadowBlur = shimmer;

    ctx.fillStyle = isWarning
      ? "rgba(92, 46, 36, 0.9)"
      : plat.hidden
        ? "rgba(44, 34, 92, 0.88)"
        : CONFIG.palette.platformBody;
    ctx.beginPath();
    ctx.roundRect(plat.x + shakeX, plat.y, plat.width, plat.height, 7);
    ctx.fill();

    ctx.strokeStyle = isWarning ? "#ffb86c" : plat.hidden ? "#d8b4ff" : CONFIG.palette.platformTop;
    ctx.lineWidth = plat.hidden || isWarning ? 2.4 : 2;
    ctx.beginPath();
    ctx.moveTo(plat.x + shakeX + 6, plat.y + 1);
    ctx.lineTo(plat.x + shakeX + plat.width - 6, plat.y + 1);
    ctx.stroke();
    ctx.restore();
  }
}

/**
 * Draw the expanding Moonlight activation pulse ring.
 */
export function drawMoonlightPulse(ctx, pulse) {
  if (!pulse || pulse.alpha <= 0.01) return;

  ctx.save();
  ctx.globalAlpha = pulse.alpha;
  ctx.strokeStyle = "#9ef0ff";
  ctx.shadowColor = "#7ce8ff";
  ctx.shadowBlur = 22;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * Draw magical projectiles fired by the Guardian Boss.
 */
export function drawBossBolts(ctx, bossBolts) {
  for (const bolt of bossBolts) {
    ctx.save();
    ctx.shadowColor = "#ff4d79";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#ff85a6";
    ctx.beginPath();
    ctx.arc(bolt.x, bolt.y, bolt.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Draw collectible lunar crystals with floating bob and pulse animation.
 */
export function drawCrystals(ctx, crystals, time = 0) {
  for (const crystal of crystals) {
    if (crystal.collected) continue;

    const bobY = crystal.y + Math.sin(time * 3.5 + crystal.phase) * 5;
    const pulse = 1 + 0.12 * Math.sin(time * 5 + crystal.phase);

    ctx.save();
    ctx.translate(crystal.x, bobY);
    ctx.scale(pulse, pulse);

    ctx.shadowColor = "#7ce8ff";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#a8f3ff";

    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(8, 0);
    ctx.lineTo(0, 12);
    ctx.lineTo(-8, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(3.5, 0);
    ctx.lineTo(0, 6);
    ctx.lineTo(-3.5, 0);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }
}

/**
 * Draw moonlit checkpoint lanterns.
 */
export function drawCheckpoints(ctx, checkpoints, time = 0) {
  for (const cp of checkpoints) {
    ctx.save();
    ctx.translate(cp.x, cp.y);

    const active = cp.activated;
    const pulse = active ? 1 + 0.14 * Math.sin(time * 5) : 1;

    ctx.shadowColor = active ? "#7ce8ff" : "rgba(158, 179, 214, 0.35)";
    ctx.shadowBlur = active ? 18 * pulse : 8;

    // Lantern pillar
    ctx.fillStyle = "#1c2a54";
    ctx.fillRect(-3, -6, 6, 22);

    // Glowing crystal top
    ctx.fillStyle = active ? "#9ef0ff" : "#5e729c";
    ctx.beginPath();
    ctx.arc(0, -10, 7 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

/**
 * Draw the swirling Level 1 Moonlight Exit Portal.
 */
export function drawExitPortal(ctx, portal, time = 0) {
  if (!portal) return;

  ctx.save();
  ctx.translate(portal.x, portal.y);

  const pulse = 1 + 0.08 * Math.sin(time * 4);
  const outerGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, portal.radius * 1.9 * pulse);
  outerGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
  outerGrad.addColorStop(0.45, "rgba(124, 232, 255, 0.7)");
  outerGrad.addColorStop(1, "rgba(124, 232, 255, 0)");

  ctx.fillStyle = outerGrad;
  ctx.beginPath();
  ctx.arc(0, 0, portal.radius * 1.9 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // Rotating rune ring
  ctx.rotate(time * 1.6);
  ctx.strokeStyle = "#e8f8ff";
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.arc(0, 0, portal.radius * 0.9, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draw magical projectiles fired by the Guardian Boss.
 */
export function drawBossBolts(ctx, bossBolts) {
  for (const bolt of bossBolts) {
    ctx.save();
    ctx.shadowColor = "#ff4d79";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#ff85a6";
    ctx.beginPath();
    ctx.arc(bolt.x, bolt.y, bolt.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Draw the Level 4 Shadow Moon Guardian Boss with animations and health bar.
 */
export function drawBoss(ctx, boss, time = 0) {
  if (!boss || boss.defeated) return;

  ctx.save();
  if (boss.dying) {
    const progress = Math.max(0, boss.deathTimer / 1.2);
    const shakeX = Math.sin(time * 60) * 6 * progress;
    ctx.translate(boss.x + shakeX, boss.y);
    ctx.scale(progress, progress);
    ctx.globalAlpha = progress;
  } else {
    ctx.translate(boss.x, boss.y);
  }

  const pulse = 1 + 0.08 * Math.sin(time * 4);
  const aura = ctx.createRadialGradient(0, 0, 8, 0, 0, boss.radius * 2.1 * pulse);
  aura.addColorStop(0, boss.hurtFlash > 0 ? "rgba(255, 255, 255, 0.7)" : "rgba(179, 136, 255, 0.45)");
  aura.addColorStop(1, "rgba(74, 31, 140, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, boss.radius * 2.1 * pulse, 0, Math.PI * 2);
  ctx.fill();

  // Boss body
  ctx.fillStyle = boss.hurtFlash > 0 ? "#ffffff" : "#2b124c";
  ctx.beginPath();
  ctx.arc(0, 0, boss.radius, 0, Math.PI * 2);
  ctx.fill();

  // Spectral horns
  ctx.fillStyle = "#b388ff";
  ctx.beginPath();
  ctx.moveTo(-22, -16);
  ctx.lineTo(-34, -40);
  ctx.lineTo(-10, -26);
  ctx.moveTo(22, -16);
  ctx.lineTo(34, -40);
  ctx.lineTo(10, -26);
  ctx.fill();

  // Glowing eyes
  ctx.fillStyle = "#ff4d79";
  ctx.beginPath();
  ctx.arc(-11, -4, 4.5, 0, Math.PI * 2);
  ctx.arc(11, -4, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Attack warning ring
  if (boss.warnTimer > 0) {
    const warnPulse = 1 + 0.25 * Math.sin(time * 28);
    ctx.strokeStyle = "rgba(255, 77, 121, 0.9)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, (boss.radius + 14) * warnPulse, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Boss health bar
  const barW = 76;
  const barH = 7;
  const ratio = Math.max(0, boss.health / boss.maxHealth);
  ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
  ctx.fillRect(-barW / 2, -boss.radius - 22, barW, barH);
  ctx.fillStyle = "#ff4d79";
  ctx.fillRect(-barW / 2, -boss.radius - 22, barW * ratio, barH);

  ctx.restore();
}

/**
 * Draw magical projectiles fired by the Guardian Boss.
 */
export function drawBossBolts(ctx, bossBolts) {
  for (const bolt of bossBolts) {
    ctx.save();
    ctx.shadowColor = "#ff4d79";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#ff85a6";
    ctx.beginPath();
    ctx.arc(bolt.x, bolt.y, bolt.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Draw moving magical obstacle orbs, rotating traps, and energy barriers.
 */
export function drawObstacles(ctx, obstacles, time = 0) {
  for (const obs of obstacles) {
    ctx.save();

    if (obs.type === "barrier") {
      const pulse = 0.75 + 0.25 * Math.sin(time * 8);
      ctx.shadowColor = "#ff4d79";
      ctx.shadowBlur = 18 * pulse;
      ctx.fillStyle = "rgba(255, 77, 121, 0.85)";
      ctx.beginPath();
      ctx.roundRect(obs.x - obs.width / 2, obs.y - obs.height / 2, obs.width, obs.height, 6);
      ctx.fill();

      ctx.fillStyle = "#ffe6ee";
      ctx.fillRect(obs.x - 2, obs.y - obs.height / 2 + 4, 4, obs.height - 8);
      ctx.restore();
      continue;
    }

    if (obs.type === "trap") {
      ctx.translate(obs.x, obs.y);
      ctx.rotate(obs.angle);
      ctx.shadowColor = "#ff6b8b";
      ctx.shadowBlur = 16;

      // 4-pointed rotating arcane blades
      ctx.fillStyle = "#ff4d79";
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(0, -obs.radius);
        ctx.lineTo(5, -4);
        ctx.lineTo(-5, -4);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = "#ffe0eb";
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      continue;
    }

    ctx.translate(obs.x, obs.y);

    ctx.shadowColor = "#ff4d79";
    ctx.shadowBlur = 16;

    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, obs.radius);
    grad.addColorStop(0, "#ffe0eb");
    grad.addColorStop(0.55, "#ff4d79");
    grad.addColorStop(1, "#5c1130");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, obs.radius, 0, Math.PI * 2);
    ctx.fill();

    // Spinning arcane ring
    ctx.rotate(time * 3.5);
    ctx.strokeStyle = "rgba(255, 180, 200, 0.85)";
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, obs.radius + 4, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }
}

/**
 * Draw the Moon Wizard with a magical robe, pointed hat, glowing staff, and idle animation.
 */
export function drawWizard(ctx, wizard, time = 0) {
  if (wizard.invulnTimer > 0 && Math.floor(time * 14) % 2 === 0) {
    return;
  }
  const bob = Math.sin(wizard.bobPhase) * 3.5;
  const sway = Math.sin(wizard.bobPhase * 0.5) * 1.5;
  const crystalPulse = 1 + 0.18 * Math.sin(time * 4.5);
  const x = wizard.x;
  const y = wizard.y + bob;

  ctx.save();
  ctx.translate(x, y);

  // Ground shadow (stays anchored while wizard bobs)
  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.beginPath();
  ctx.ellipse(0, wizard.radius + 9 - bob, wizard.radius * 0.95, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Back-rim lunar aura for clear visibility against dark forest
  const auraRadius = wizard.radius * 2.1;
  const auraGrad = ctx.createRadialGradient(0, 0, wizard.radius * 0.3, 0, 0, auraRadius);
  if (wizard.hurtFlash > 0) {
    auraGrad.addColorStop(0, "rgba(255, 107, 139, 0.45)");
    auraGrad.addColorStop(1, "rgba(255, 107, 139, 0)");
  } else {
    auraGrad.addColorStop(0, "rgba(124, 232, 255, 0.34)");
    auraGrad.addColorStop(1, "rgba(124, 232, 255, 0)");
  }
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(0, 0, auraRadius, 0, Math.PI * 2);
  ctx.fill();

  // Flowing magical robe
  ctx.fillStyle = wizard.hurtFlash > 0 ? "#ff6b8b" : CONFIG.palette.wizardRobe;
  ctx.beginPath();
  ctx.moveTo(-15 - sway, 18);
  ctx.quadraticCurveTo(0, 21, 15 + sway, 18);
  ctx.lineTo(9, -7);
  ctx.lineTo(-9, -7);
  ctx.closePath();
  ctx.fill();

  // Robe glowing trim
  ctx.strokeStyle = CONFIG.palette.wizardTrim;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-14 - sway, 17);
  ctx.quadraticCurveTo(0, 20, 14 + sway, 17);
  ctx.stroke();

  // Crescent moon emblem on robe
  ctx.fillStyle = "#e8f6ff";
  ctx.beginPath();
  ctx.arc(0, 6, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = wizard.hurtFlash > 0 ? "#ff6b8b" : CONFIG.palette.wizardRobe;
  ctx.beginPath();
  ctx.arc(1.8, 5.2, 3.3, 0, Math.PI * 2);
  ctx.fill();

  // Wizard head
  ctx.fillStyle = "#f0dfd0";
  ctx.beginPath();
  ctx.arc(0, -10, 7.5, 0, Math.PI * 2);
  ctx.fill();

  // Glowing eyes
  ctx.fillStyle = CONFIG.palette.wizardTrim;
  ctx.beginPath();
  ctx.arc(-2.5, -10, 1.2, 0, Math.PI * 2);
  ctx.arc(2.5, -10, 1.2, 0, Math.PI * 2);
  ctx.fill();

  // Pointed wizard hat with curved tip
  ctx.fillStyle = CONFIG.palette.wizardHat;
  ctx.beginPath();
  ctx.moveTo(-16, -13);
  ctx.quadraticCurveTo(0, -11, 16, -13);
  ctx.lineTo(10, -17);
  ctx.quadraticCurveTo(4, -32, -3 + sway * 0.6, -37);
  ctx.quadraticCurveTo(-8, -26, -10, -17);
  ctx.closePath();
  ctx.fill();

  // Hat band
  ctx.strokeStyle = CONFIG.palette.wizardTrim;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-10, -16);
  ctx.quadraticCurveTo(0, -14, 10, -16);
  ctx.stroke();

  // Staff aimed toward pointer
  const staffLen = wizard.radius + 11;
  const staffX = Math.cos(wizard.aimAngle) * staffLen;
  const staffY = Math.sin(wizard.aimAngle) * staffLen;
  const handX = Math.cos(wizard.aimAngle) * 7;
  const handY = Math.sin(wizard.aimAngle) * 7 + 2;

  ctx.strokeStyle = "#9c7a65";
  ctx.lineWidth = 3.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(handX, handY);
  ctx.lineTo(staffX, staffY);
  ctx.stroke();

  // Glowing staff crystal orb
  ctx.save();
  ctx.shadowColor = CONFIG.palette.boltGlow;
  ctx.shadowBlur = 16 * crystalPulse;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(staffX, staffY, 4.8 * crystalPulse, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

/**
 * Draw magical projectiles fired by the Guardian Boss.
 */
export function drawBossBolts(ctx, bossBolts) {
  for (const bolt of bossBolts) {
    ctx.save();
    ctx.shadowColor = "#ff4d79";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#ff85a6";
    ctx.beginPath();
    ctx.arc(bolt.x, bolt.y, bolt.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Draw active lunar bolts with glowing comet trails.
 */
export function drawBolts(ctx, bolts) {
  for (const bolt of bolts) {
    ctx.save();

    // Comet trail
    if (bolt.trail && bolt.trail.length > 1) {
      for (let i = 0; i < bolt.trail.length; i++) {
        const pt = bolt.trail[i];
        const ratio = (i + 1) / bolt.trail.length;
        ctx.globalAlpha = ratio * 0.45;
        ctx.fillStyle = CONFIG.palette.boltGlow;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, bolt.radius * ratio * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = 1;
    ctx.shadowColor = CONFIG.palette.boltGlow;
    ctx.shadowBlur = 16;
    ctx.fillStyle = CONFIG.palette.boltCore;
    ctx.beginPath();
    ctx.arc(bolt.x, bolt.y, bolt.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Draw floating boss damage numbers.
 */
export function drawDamageTexts(ctx, damageTexts) {
  for (const dmg of damageTexts) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, dmg.life / 0.7);
    ctx.font = "bold 16px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#9ef0ff";
    ctx.shadowColor = "#7ce8ff";
    ctx.shadowBlur = 8;
    ctx.fillText(dmg.text, dmg.x, dmg.y);
    ctx.restore();
  }
}

/**
 * Draw shadow wisp enemies.
 */
export function drawWisps(ctx, wisps, time) {
  for (const wisp of wisps) {
    const pulse = 1 + 0.12 * Math.sin(time * 5 + wisp.wobblePhase);
    ctx.save();
    ctx.shadowColor = CONFIG.palette.wispCore;
    ctx.shadowBlur = 16;

    const grad = ctx.createRadialGradient(wisp.x, wisp.y, 2, wisp.x, wisp.y, wisp.radius * pulse);
    grad.addColorStop(0, "#f3e5ff");
    grad.addColorStop(0.5, CONFIG.palette.wispCore);
    grad.addColorStop(1, CONFIG.palette.wispEdge);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(wisp.x, wisp.y, wisp.radius * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Draw spell impact and ambient particles.
 */
export function drawParticles(ctx, particles) {
  for (const p of particles) {
    const alpha = Math.max(0, p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}
