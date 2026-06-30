import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import FadeIn from '../components/FadeIn';
import { areaPins } from '../data';

export default function Area() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section id="area" className="py-28 bg-gradient-to-b from-midnight to-deepsky text-center">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="max-w-2xl mx-auto mb-0">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-amber inline-block" />Service area
          </p>
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-tight mb-4">
            We fly where others can't
          </h2>
          <p className="text-fog">All of Vancouver Island and the Gulf Islands. From Victoria to Port Hardy.</p>
        </FadeIn>

        <div ref={ref} className="max-w-sm mx-auto mt-14">
          <svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto drop-shadow-[0_0_30px_rgba(56,189,248,.15)]">
            <motion.path
              d="M70 30 Q120 20 150 50 Q190 70 200 120 Q230 160 215 210 Q200 270 150 320 Q110 350 80 320 Q50 280 60 230 Q40 190 55 150 Q45 100 70 30 Z"
              fill="rgba(56,189,248,0.07)"
              stroke="#38BDF8"
              strokeWidth="1.5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
            {areaPins.map((p, i) => (
              <g key={p.label}>
                <motion.circle
                  cx={p.x} cy={p.y} r="5"
                  fill="#F59E0B"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={inView ? { scale: [0, 1.3, 1], opacity: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.15, duration: 0.5 }}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
                <motion.text
                  x={p.lx} y={p.ly}
                  fill="#94A3B8"
                  fontFamily="JetBrains Mono, monospace"
                  fontSize="9"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.8 + i * 0.15 }}
                >
                  {p.label}
                </motion.text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
