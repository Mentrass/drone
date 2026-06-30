import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import FadeIn from '../components/FadeIn';
import { steps } from '../data';

function Step({ s, index }: { s: typeof steps[0]; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const isRight = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isRight ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center gap-6 md:gap-0 ${isRight ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      {/* Body */}
      <div className={`flex-1 card-glass rounded-2xl p-7 ${isRight ? 'md:text-right' : 'md:text-left'}`}>
        <p className="font-mono text-xs text-amber tracking-widest mb-2">STEP {s.num}</p>
        <h3 className="font-display text-2xl font-semibold mb-2">{s.title}</h3>
        <p className="text-fog text-sm leading-relaxed">{s.desc}</p>
        <p className="mt-3 font-mono text-xs text-electric">{s.meta}</p>
      </div>

      {/* Dot */}
      <div className="flex-shrink-0 mx-0 md:mx-8">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center bg-midnight border border-electric/20 text-2xl relative transition-all duration-500 ${inView ? 'shadow-[0_0_0_8px_rgba(245,158,11,.1)]' : ''}`}>
          {s.glyph}
        </div>
      </div>

      {/* Spacer (desktop) */}
      <div className="flex-1 hidden md:block" />
    </motion.div>
  );
}

export default function Process() {
  return (
    <section id="process" className="py-28 bg-gradient-to-b from-deepsky to-midnight">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn className="max-w-2xl mx-auto text-center mb-20">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-amber inline-block" />How we work
          </p>
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-tight mb-4">
            Four steps, from idea to footage
          </h2>
          <p className="text-fog">No mystery, no surprises. You always know exactly where your project is.</p>
        </FadeIn>

        <div className="flex flex-col gap-10 relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-amber to-electric opacity-20 hidden sm:block" />
          {steps.map((s, i) => (
            <Step key={s.num} s={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
