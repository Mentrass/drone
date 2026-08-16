import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import FadeIn from '../components/FadeIn';
import { serviceIcons } from '../components/icons';
import { services } from '../data';

function ServiceCard({ s, index }: { s: typeof services[0]; index: number }) {
  const reducedMotion = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 180, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    rx.set((py - 0.5) * -6);
    ry.set((px - 0.5) * 6);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transformPerspective: 800, rotateX, rotateY }}
      className="group card-glass card-glow rounded-2xl p-8 relative overflow-hidden hover:shadow-[0_22px_50px_rgba(0,0,0,.4)] transition-all duration-400"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 70% 30%, rgba(245,158,11,.14), transparent 55%)' }}
      />
      <span className="absolute top-6 right-7 font-mono text-xs text-fog/50">{s.num}</span>
      <div className="w-13 h-13 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-br from-amber/15 to-electric/10 border border-electric/12 text-amber group-hover:text-electric transition-colors duration-400">
        {serviceIcons[s.icon]({ className: 'w-6 h-6' })}
      </div>
      <h3 className="font-display text-xl font-semibold mb-3">{s.title}</h3>
      <p className="text-fog text-sm leading-relaxed">{s.desc}</p>
      <p className="mt-5 font-mono text-xs text-electric">{s.tag}</p>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-28 bg-gradient-to-b from-midnight to-deepsky">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="max-w-2xl mb-16">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber mb-4 flex items-center gap-3">
            <span className="w-8 h-px bg-amber inline-block" />What we do
          </p>
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-tight mb-4">
            Six ways to see your world from above
          </h2>
          <p className="text-fog">From the most intimate moment of a wedding to the 3D model of a four-hectare property. Every project is a flight of its own.</p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.num} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
