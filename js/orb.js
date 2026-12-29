export class Orb {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.level = 0;
    this.targetLevel = 0;
    this.listening = false;
    this.speaking = false;
    this.phase = 0;
    this.draw = this.draw.bind(this);
    requestAnimationFrame(this.draw);
  }

  setListening(value) {
    this.listening = value;
  }

  setSpeaking(value) {
    this.speaking = value;
  }

  setLevel(value) {
    this.targetLevel = Math.max(0, Math.min(1, value));
  }

  draw(time) {
    const ctx = this.ctx;
    const size = this.canvas.width;
    const center = size / 2;
    this.phase += 0.018;
    this.level += (this.targetLevel - this.level) * 0.12;

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.translate(center, center);

    const activity = this.listening ? 1 : this.speaking ? 0.75 : 0.25;
    const pulse = 1 + Math.sin(this.phase * 2.4) * 0.018 * activity + this.level * 0.12;
    ctx.scale(pulse, pulse);

    const glow = ctx.createRadialGradient(-35, -45, 20, 0, 0, 210);
    glow.addColorStop(0, "rgba(235, 255, 255, .95)");
    glow.addColorStop(.12, "rgba(120, 226, 255, .92)");
    glow.addColorStop(.38, "rgba(24, 151, 235, .72)");
    glow.addColorStop(.72, "rgba(10, 72, 135, .38)");
    glow.addColorStop(1, "rgba(3, 20, 42, 0)");

    ctx.beginPath();
    ctx.arc(0, 0, 210, 0, Math.PI * 2);
    ctx.fillStyle = glow;
    ctx.fill();

    ctx.globalCompositeOperation = "screen";
    ctx.lineWidth = 2;
    for (let ring = 0; ring < 5; ring++) {
      ctx.beginPath();
      const radius = 72 + ring * 24;
      for (let i = 0; i <= 180; i++) {
        const angle = i / 180 * Math.PI * 2;
        const wave = Math.sin(angle * (4 + ring) + this.phase * (1.2 + ring * .15));
        const r = radius + wave * (5 + this.level * 20);
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(${80 + ring * 18}, ${210 + ring * 8}, 255, ${.32 - ring * .035})`;
      ctx.stroke();
    }

    ctx.restore();
    requestAnimationFrame(this.draw);
  }
}
