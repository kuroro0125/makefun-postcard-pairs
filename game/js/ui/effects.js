// Canvas effects: particle bursts for finds and floating score text.
export class Bursts {
  constructor() { this.items = []; }
  add(x, y, color = '#f2c14e') {
    const now = performance.now();
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + Math.random() * 0.25;
      const sp = 90 + Math.random() * 190;
      this.items.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60,
        born: now, life: 620 + Math.random() * 380,
        r: 3 + Math.random() * 4.5,
        color: i % 4 === 0 ? '#fffaf0' : (i % 4 === 1 ? color : (i % 4 === 2 ? '#f2c14e' : '#c8433c')),
        star: i % 5 === 0,
      });
    }
  }
  draw(ctx, t) {
    const now = t || performance.now();
    this.items = this.items.filter((p) => now - p.born < p.life);
    for (const p of this.items) {
      const age = (now - p.born) / 1000;
      const x = p.x + p.vx * age;
      const y = p.y + p.vy * age + 260 * age * age;
      const a = 1 - (now - p.born) / p.life;
      ctx.save();
      ctx.globalAlpha = Math.max(0, a);
      ctx.fillStyle = p.color;
      if (p.star) {
        ctx.translate(x, y); ctx.rotate(age * 5);
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI) / 4, rad = i % 2 ? p.r * 0.45 : p.r * 1.5;
          const px = Math.cos(ang) * rad, py = Math.sin(ang) * rad;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath(); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(x, y, p.r * (0.6 + a * 0.4), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }
}

export class Floaters {
  constructor() { this.items = []; }
  add(x, y, text, color = '#8a5d10') {
    this.items.push({ x, y, text, color, born: performance.now(), life: 1250 });
  }
  draw(ctx, t) {
    const now = t || performance.now();
    this.items = this.items.filter((p) => now - p.born < p.life);
    for (const p of this.items) {
      const u = (now - p.born) / p.life;
      const y = p.y - u * 64;
      const scale = u < 0.18 ? 0.7 + (u / 0.18) * 0.45 : 1.15 - (u - 0.18) * 0.18;
      ctx.save();
      ctx.globalAlpha = u > 0.65 ? 1 - (u - 0.65) / 0.35 : 1;
      ctx.translate(p.x, y); ctx.scale(scale, scale);
      ctx.font = '900 30px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,250,240,0.95)'; ctx.lineJoin = 'round';
      ctx.strokeText(p.text, 0, 0);
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, 0, 0);
      ctx.restore();
    }
  }
}
