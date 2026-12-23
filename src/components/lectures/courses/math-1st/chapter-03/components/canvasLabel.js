// Shared opaque pill-badge helper for Chapter 3 HTML5 Canvas simulations
// Prevents line strokes or grid lines from visually colliding with labels.

export function drawCanvasPill(ctx, text, x, y, { fg, bg, border, align = 'left', padX = 5, padY = 2.5, maxW, maxH } = {}) {
  ctx.save();
  const m = ctx.measureText(text);
  const tw = m.width;
  const th = 12;
  const bw = tw + padX * 2;
  const bh = th + padY * 2;

  let bx = align === 'center' ? x - bw / 2 : align === 'right' ? x - bw : x - padX;
  let by = y - th + 1 - padY;

  if (typeof maxW === 'number') {
    bx = Math.max(4, Math.min(maxW - bw - 4, bx));
  }
  if (typeof maxH === 'number') {
    by = Math.max(4, Math.min(maxH - bh - 4, by));
  }

  const r = 4;
  ctx.beginPath();
  ctx.moveTo(bx + r, by);
  ctx.lineTo(bx + bw - r, by);
  ctx.quadraticCurveTo(bx + bw, by, bx + bw, by + r);
  ctx.lineTo(bx + bw, by + bh - r);
  ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw - r, by + bh);
  ctx.lineTo(bx + r, by + bh);
  ctx.quadraticCurveTo(bx, by + bh, bx, by + bh - r);
  ctx.lineTo(bx, by + r);
  ctx.quadraticCurveTo(bx, by, bx + r, by);
  ctx.closePath();

  ctx.fillStyle = bg;
  ctx.fill();
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  ctx.fillStyle = fg;
  ctx.textAlign = 'left';
  ctx.fillText(text, bx + padX, by + bh - padY - 2);
  ctx.restore();
}
