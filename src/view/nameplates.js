import * as THREE from '../../vendor/three.module.js';
import { RADIUS } from '../sim/track.js';

const CANVAS_W = 512;
const CANVAS_H = 128;

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function renderTag(ctx, name, rank, isLocal) {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

  const displayName = String(name || '').trim().slice(0, 16);
  if (!displayName) return;

  const rankText = Number.isInteger(rank) && rank > 0 ? `#${rank}` : '';
  const borderCol = isLocal ? '#ffcf56' : '#74edff';
  const glowCol = isLocal ? 'rgba(255, 191, 62, 0.55)' : 'rgba(66, 224, 255, 0.55)';
  const pillBg = isLocal ? 'rgba(13, 28, 56, 0.88)' : 'rgba(7, 22, 44, 0.86)';
  const badgeBg = isLocal ? '#ffbf3e' : '#24d9ff';
  const badgeInk = '#061428';

  ctx.font = 'italic 900 40px Shift, "Segoe UI", system-ui, sans-serif';
  const nameMetrics = ctx.measureText(displayName);
  const nameW = Math.min(340, Math.ceil(nameMetrics.width));

  ctx.font = 'italic 900 32px Shift, "Segoe UI", system-ui, sans-serif';
  const rankW = rankText ? Math.ceil(ctx.measureText(rankText).width) + 26 : 0;

  const padX = 26;
  const gap = rankText ? 14 : 0;
  const boxW = Math.min(CANVAS_W - 24, padX * 2 + rankW + gap + nameW);
  const boxH = 74;
  const x = (CANVAS_W - boxW) / 2;
  const y = 16;

  // Soft outer glow + pill fill
  ctx.save();
  ctx.shadowColor = glowCol;
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 3;
  drawRoundedRect(ctx, x, y, boxW, boxH, 37);
  ctx.fillStyle = pillBg;
  ctx.fill();
  ctx.restore();

  // Metallic rim stroke
  drawRoundedRect(ctx, x, y, boxW, boxH, 37);
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = borderCol;
  ctx.stroke();

  // Subtle top sheen
  ctx.save();
  drawRoundedRect(ctx, x + 3, y + 3, boxW - 6, boxH * 0.44, 30);
  const grad = ctx.createLinearGradient(0, y, 0, y + boxH * 0.5);
  grad.addColorStop(0, 'rgba(255,255,255,0.22)');
  grad.addColorStop(1, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  // Downward pointer triangle below pill
  const cx = CANVAS_W / 2;
  const py = y + boxH;
  ctx.beginPath();
  ctx.moveTo(cx - 13, py - 2);
  ctx.lineTo(cx + 13, py - 2);
  ctx.lineTo(cx, py + 18);
  ctx.closePath();
  ctx.fillStyle = borderCol;
  ctx.fill();

  let cursorX = x + padX;
  const midY = y + boxH / 2 + 2;

  // Rank badge chip (#1, #2, ...)
  if (rankText) {
    const chipH = 44;
    const chipY = y + (boxH - chipH) / 2;
    drawRoundedRect(ctx, cursorX, chipY, rankW, chipH, 22);
    ctx.fillStyle = badgeBg;
    ctx.fill();

    ctx.font = 'italic 900 30px Shift, "Segoe UI", system-ui, sans-serif';
    ctx.fillStyle = badgeInk;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(rankText, cursorX + rankW / 2, midY);

    cursorX += rankW + gap;
  }

  // Player username
  ctx.font = 'italic 900 40px Shift, "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(4, 12, 29, 0.9)';
  ctx.strokeText(displayName, cursorX, midY, 340);
  ctx.fillStyle = isLocal ? '#fff6d1' : '#f8fdff';
  ctx.fillText(displayName, cursorX, midY, 340);
}

/**
 * Creates a floating 3D sprite nameplate attached above a marble in the Three.js scene.
 * Only redraws its canvas texture when name, rank, or local-player flag changes.
 */
export function createNameplate(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d');

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    depthTest: true
  });

  const sprite = new THREE.Sprite(material);
  sprite.visible = false;
  sprite.renderOrder = 15;
  sprite.center.set(0.5, 0.0);
  scene.add(sprite);

  let lastKey = '';

  return {
    hide() {
      sprite.visible = false;
    },
    update(ballPos, ball, visible, focusBall) {
      const name = ball?.playerName;
      if (!visible || !name) {
        sprite.visible = false;
        return;
      }

      const isLocal = Boolean(ball.isLocal);
      const rank = ball.rank || 0;
      const key = `${name}|${rank}|${isLocal ? 1 : 0}`;
      if (key !== lastKey) {
        lastKey = key;
        renderTag(ctx, name, rank, isLocal);
        texture.needsUpdate = true;
      }

      const dist = focusBall
        ? Math.hypot(
            (ball.s || 0) - (focusBall.s || 0),
            (ball.x || 0) - (focusBall.x || 0)
          )
        : 0;

      if (dist > 82) {
        sprite.visible = false;
        return;
      }

      const opacity = dist > 56 ? Math.max(0, 1 - (dist - 56) / 26) : 1;
      material.opacity = opacity;

      // Scale smoothly with distance so tags stay readable both close and far ahead
      const scaleH = Math.min(2.15, Math.max(0.76, 0.78 + dist * 0.024));
      const scaleW = scaleH * (CANVAS_W / CANVAS_H);
      sprite.scale.set(scaleW, scaleH, 1);

      // Float cleanly above the marble in 3D space
      const lift = RADIUS + 0.42 + Math.min(0.65, dist * 0.009);
      sprite.position.set(ballPos.x, ballPos.y + lift, ballPos.z);
      sprite.visible = true;
    }
  };
}
