import { useEffect, useRef } from 'react';
import FadeIn from '../components/FadeIn';
import { techSpecs, deliverables } from '../data';

function DroneCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let raf: number;
    let t = 0;

    function resize() {
      canvas!.width = canvas!.offsetWidth;
      canvas!.height = canvas!.offsetHeight;
    }

    function draw() {
      const W = canvas!.width, H = canvas!.height;
      const cx = W / 2, cy = H / 2;
      ctx.clearRect(0, 0, W, H);
      t += 0.018;

      const hover = Math.sin(t * 1.2) * 8;
      const rotY = Math.sin(t * 0.3) * 0.5 + 0.4;

      // glow background
      const bg = ctx.createRadialGradient(cx, cy + 40, 0, cx, cy + 40, W * 0.5);
      bg.addColorStop(0, 'rgba(26,58,92,0.6)');
      bg.addColorStop(1, 'transparent');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      const dy = cy + hover;
      const scaleX = Math.cos(rotY);

      // Body
      ctx.save();
      ctx.translate(cx, dy);
      const bodyW = 130, bodyH = 32, bodyD = 65;
      const bodyGrad = ctx.createLinearGradient(-bodyW / 2, -bodyH, bodyW / 2, bodyH);
      bodyGrad.addColorStop(0, '#1e2f4a');
      bodyGrad.addColorStop(1, '#0f1726');
      ctx.fillStyle = bodyGrad;
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-bodyW / 2 * scaleX, -bodyH / 2, bodyW * scaleX, bodyH, 8);
      ctx.fill();
      ctx.stroke();

      // Gimbal
      const gimbalX = 50 * scaleX;
      const gimbalGrad = ctx.createRadialGradient(gimbalX, 14, 0, gimbalX, 14, 16);
      gimbalGrad.addColorStop(0, '#F59E0B');
      gimbalGrad.addColorStop(1, '#b45309');
      ctx.fillStyle = gimbalGrad;
      ctx.shadowBlur = 12;
      ctx.shadowColor = '#F59E0B';
      ctx.beginPath();
      ctx.arc(gimbalX, 16, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Lens
      ctx.fillStyle = '#05070d';
      ctx.beginPath();
      ctx.arc(gimbalX, 16, 6, 0, Math.PI * 2);
      ctx.fill();

      // LED
      ctx.fillStyle = '#22c55e';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#22c55e';
      ctx.beginPath();
      ctx.arc(-58 * scaleX, 6, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Arms & rotors
      const armPositions = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
      const rotorSpin = (t * 25) % (Math.PI * 2);
      armPositions.forEach(([sx, sz]) => {
        const armX = sx * 100 * scaleX;
        const armY = sz * 40;
        // arm
        ctx.strokeStyle = '#0f1726';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(sx * 40 * scaleX, sz * 16);
        ctx.lineTo(armX, armY);
        ctx.stroke();
        // rotor
        ctx.save();
        ctx.translate(armX, armY);
        ctx.strokeStyle = 'rgba(56,189,248,0.6)';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        for (let b = 0; b < 2; b++) {
          const angle = rotorSpin + b * Math.PI;
          ctx.beginPath();
          ctx.moveTo(Math.cos(angle) * -32, Math.sin(angle) * -5);
          ctx.lineTo(Math.cos(angle) * 32, Math.sin(angle) * 5);
          ctx.stroke();
        }
        // hub
        ctx.fillStyle = '#1a2333';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // Shadow on "ground"
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.save();
      ctx.scale(1, 0.2);
      ctx.beginPath();
      ctx.arc(cx, (cy + 100 - hover) / 0.2, 60 * Math.abs(scaleX), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();

      // HUD text
      ctx.fillStyle = 'rgba(56,189,248,0.5)';
      ctx.font = '10px JetBrains Mono, monospace';
      ctx.fillText(`ALT ${(120 + hover * 0.5).toFixed(1)}m`, 12, H - 28);
      ctx.fillText(`HDG 047°`, 12, H - 14);

      raf = requestAnimationFrame(draw);
    }

    resize();
    draw();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" />;
}

export default function Tech() {
  return (
    <section id="tech" className="py-28 bg-midnight">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="max-w-2xl mb-16">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber mb-4 flex items-center gap-3">
            <span className="w-8 h-px bg-amber inline-block" />The gear
          </p>
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-tight">Precision technology, expert hands</h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Canvas */}
          <FadeIn direction="left">
            <div className="aspect-square rounded-2xl relative overflow-hidden border border-electric/12 bg-gradient-to-b from-horizon to-midnight">
              <span className="absolute top-4 left-4 z-10 font-mono text-[0.66rem] text-electric border border-electric/20 px-3 py-1.5 rounded-full bg-midnight/50 backdrop-blur-sm">
                ● LIVE 3D
              </span>
              <DroneCanvas />
            </div>
          </FadeIn>

          {/* Specs */}
          <FadeIn direction="right" delay={0.1}>
            <ul className="divide-y divide-electric/10">
              {techSpecs.map(s => (
                <li key={s.k} className="flex justify-between py-4 font-mono text-sm">
                  <span className="text-fog">{s.k}</span>
                  <span className="text-electric">{s.v}</span>
                </li>
              ))}
            </ul>
            <p className="text-fog mt-7 mb-4 text-sm">What we deliver, ready to use:</p>
            <div className="flex flex-wrap gap-2.5">
              {deliverables.map(d => (
                <span key={d} className="card-glass px-3.5 py-1.5 rounded-lg font-mono text-xs text-cloud">{d}</span>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
