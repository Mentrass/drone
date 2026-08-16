import { useEffect, useRef, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import Magnetic from '../components/Magnetic';

const HeroDroneScene = lazy(() => import('../components/three/HeroDroneScene'));

function StarCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let raf: number;
    const stars: { x: number; y: number; r: number; speed: number; o: number }[] = [];

    function init() {
      const W = canvas!.offsetWidth;
      const H = canvas!.offsetHeight;
      canvas!.width = W;
      canvas!.height = H;
      stars.length = 0;
      for (let i = 0; i < 220; i++) {
        stars.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.5 + 0.3, speed: Math.random() * 0.15 + 0.03, o: Math.random() * 0.7 + 0.2 });
      }
    }

    function draw() {
      const W = canvas!.width;
      const H = canvas!.height;
      ctx.clearRect(0, 0, W, H);
      stars.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(160,200,240,${s.o})`;
        ctx.fill();
        s.y -= s.speed;
        if (s.y < 0) { s.y = H; s.x = Math.random() * W; }
      });
      // amber glow at bottom
      const g = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, W * 0.7);
      g.addColorStop(0, 'rgba(245,158,11,0.18)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      raf = requestAnimationFrame(draw);
    }

    init();
    draw();
    const ro = new ResizeObserver(init);
    ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" />;
}

const sentence = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const word = {
  hidden: { y: '110%', opacity: 0 },
  visible: { y: '0%', opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  return (
    <header className="relative h-screen min-h-[640px] flex items-center justify-center text-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E1A] via-[#0D1F3C] to-[#0A0E1A]" />
      <StarCanvas />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.08) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, #000, transparent 75%)',
        }}
      />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(245,158,11,.18), transparent 65%)' }} />

      {/* 3D drone layer (lazy-loaded, transparent background) */}
      <div className="absolute inset-0 pointer-events-none">
        <Suspense fallback={null}>
          <HeroDroneScene />
        </Suspense>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 max-w-[940px]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="inline-flex items-center gap-2.5 font-mono text-electric text-xs tracking-[0.25em] uppercase mb-7"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_10px_#22c55e] animate-blink" />
          Cowichan Valley · Vancouver Island · BC
        </motion.div>

        <h1 className="font-display font-bold text-[clamp(2.6rem,7.4vw,5.8rem)] leading-[1.02] mb-7 overflow-hidden">
          {[
            ['The sky isn\'t'],
            ['the limit. It\'s the'],
            [<span key="c" className="text-gradient-amber">canvas.</span>],
          ].map((line, i) => (
            <div key={i} className="overflow-hidden pb-1">
              <motion.span
                className="block"
                variants={word}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                {line}
              </motion.span>
            </div>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="text-fog text-[clamp(1rem,2vw,1.2rem)] max-w-xl mx-auto mb-10"
        >
          Cinematic aerial video, photogrammetry and precision mapping. We elevate wineries, lodges, and real estate across the island.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <Magnetic>
            <button
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-amber text-midnight font-semibold px-8 py-4 rounded-full hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(245,158,11,.35)] transition-all duration-300"
            >
              See our work
            </button>
          </Magnetic>
          <Magnetic>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-transparent text-cloud border border-white/20 font-semibold px-8 py-4 rounded-full hover:border-electric hover:text-electric transition-all duration-300"
            >
              Request a quote
            </button>
          </Magnetic>
        </motion.div>
      </div>

      {/* Ticker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-0 left-0 right-0 border-t border-electric/10 bg-midnight/40 backdrop-blur-sm overflow-hidden"
      >
        <div className="animate-tick flex gap-12 whitespace-nowrap py-3 w-max font-mono text-[0.72rem] tracking-widest text-fog">
          {[0, 1].map(i => (
            <span key={i} className="flex items-center gap-12">
              TRANSPORT CANADA CERTIFIED <b className="text-amber">◆</b> 50MP · 1" SENSOR <b className="text-amber">◆</b> 4K / 120FPS <b className="text-amber">◆</b> ACTIVETRACK 360° <b className="text-amber">◆</b> 48H EXPRESS DELIVERY <b className="text-amber">◆</b> TOFINO TO PORT HARDY <b className="text-amber">◆</b>&nbsp;
            </span>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-14 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] text-fog"
      >
        <div className="w-6 h-10 border border-fog/50 rounded-2xl relative">
          <span className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1 h-1.5 rounded-full bg-amber animate-bounce" />
        </div>
        SCROLL
      </motion.div>
    </header>
  );
}
