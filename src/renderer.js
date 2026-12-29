import { CONFIG } from "./config.js";

/**
 * Draw the moonlit sky gradient, stars, and glowing full moon.
 */
export function drawMoonlitSky(ctx, width, height, stars, time) {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, CONFIG.palette.skyTop);
  skyGrad.addColorStop(0.55, CONFIG.palette.skyMid);
  skyGrad.addColorStop(1, CONFIG.palette.skyHorizon);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Twinkling stars
  for (const star of stars) {
    const alpha = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(time * star.speed + star.phase));
    ctx.fillStyle = `rgba(232, 242, 255, ${alpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Full moon with soft halo
  const moonX = width * 0.78;
  const moonY = height * 0.2;
  const moonRadius = Math.min(width, height) * 0.085;

  const halo = ctx.createRadialGradient(moonX, moonY, moonRadius * 0.4, moonX, moonY, moonRadius * 3.1);
  halo.addColorStop(0, CONFIG.palette.moonGlow);
  halo.addColorStop(1, "rgba(186, 222, 255, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonRadius * 3.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = CONFIG.palette.moonCore;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonRadius, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Draw layered fantasy hills and drifting ground mist.
 */
export function drawLandscape(ctx, width, height, fireflies, time) {
  const horizonY = height * CONFIG.world.groundRatio;

  // Distant hill silhouette
  ctx.fillStyle = CONFIG.palette.hillBack;
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, horizonY - 40);
  ctx.quadraticCurveTo(width * 0.25, horizonY - 95, width * 0.55, horizonY - 30);
  ctx.quadraticCurveTo(width * 0.8, horizonY + 15, width, horizonY - 55);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Foreground hill silhouette
  ctx.fillStyle = CONFIG.palette.hillFront;
  ctx.beginPath();
  ctx.moveTo(0, height);
  ctx.lineTo(0, horizonY + 10);
  ctx.quadraticCurveTo(width * 0.35, horizonY - 25, width * 0.7, horizonY + 20);
  ctx.quadraticCurveTo(width * 0.88, horizonY + 35, width, horizonY);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Soft moonlit mist
  const mistGrad = ctx.createLinearGradient(0, horizonY - 40, 0, height);
  mistGrad.addColorStop(0, "rgba(124, 232, 255, 0)");
  mistGrad.addColorStop(1, CONFIG.palette.mist);
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, horizonY - 40, width, height - horizonY + 40);

  // Fireflies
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
