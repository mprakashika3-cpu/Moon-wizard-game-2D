import { CONFIG } from "./config.js";

/**
 * Draw the moonlit sky gradient, twinkling stars, and glowing full moon.
 */
export function drawMoonlitSky(ctx, width, height, stars, time) {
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

  // Full moon with multi-layered halo and subtle craters
  const moonX = width * 0.78;
  const moonY = height * 0.19;
  const moonRadius = Math.min(width, height) * 0.085;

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
 * Draw the Moon Wizard with robe, pointed hat, and glowing staff.
 */
export function drawWizard(ctx, wizard) {
  const bob = Math.sin(wizard.bobPhase) * 3;
  const x = wizard.x;
  const y = wizard.y + bob;

  ctx.save();
  ctx.translate(x, y);

  // Ground shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.beginPath();
  ctx.ellipse(0, wizard.radius + 6 - bob, wizard.radius * 0.9, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Aura
  const auraColor = wizard.hurtFlash > 0 ? "rgba(255, 107, 139, 0.35)" : "rgba(124, 232, 255, 0.22)";
  ctx.fillStyle = auraColor;
  ctx.beginPath();
  ctx.arc(0, 0, wizard.radius * 1.65, 0, Math.PI * 2);
  ctx.fill();

  // Robe
  ctx.fillStyle = wizard.hurtFlash > 0 ? "#ff6b8b" : CONFIG.palette.wizardRobe;
  ctx.beginPath();
  ctx.moveTo(-14, 16);
  ctx.lineTo(14, 16);
  ctx.lineTo(8, -8);
  ctx.lineTo(-8, -8);
  ctx.closePath();
  ctx.fill();

  // Head
  ctx.fillStyle = "#e8d8c8";
  ctx.beginPath();
  ctx.arc(0, -10, 7, 0, Math.PI * 2);
  ctx.fill();

  // Wizard hat
  ctx.fillStyle = CONFIG.palette.wizardHat;
  ctx.beginPath();
  ctx.moveTo(-14, -13);
  ctx.lineTo(14, -13);
  ctx.lineTo(0, -34);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = CONFIG.palette.wizardTrim;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-13, -13);
  ctx.lineTo(13, -13);
  ctx.stroke();

  // Staff aimed toward pointer
  const staffX = Math.cos(wizard.aimAngle) * (wizard.radius + 8);
  const staffY = Math.sin(wizard.aimAngle) * (wizard.radius + 8);
  ctx.strokeStyle = "#8d6e63";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(staffX, staffY);
  ctx.stroke();

  // Staff crystal
  ctx.fillStyle = CONFIG.palette.boltGlow;
  ctx.beginPath();
  ctx.arc(staffX, staffY, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Draw active lunar bolts.
 */
export function drawBolts(ctx, bolts) {
  for (const bolt of bolts) {
    ctx.save();
    ctx.shadowColor = CONFIG.palette.boltGlow;
    ctx.shadowBlur = 14;
    ctx.fillStyle = CONFIG.palette.boltCore;
    ctx.beginPath();
    ctx.arc(bolt.x, bolt.y, bolt.radius, 0, Math.PI * 2);
    ctx.fill();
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
