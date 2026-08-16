import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import FadeIn from '../components/FadeIn';
import { flightZones, type FlightZone } from '../data';

function ZoneRings({ rings, inView }: { rings: number; inView: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className="w-16 h-16" aria-hidden="true">
      {[1, 2, 3].map(i => (
        <motion.circle
          key={i}
          cx="32" cy="32" r={8 + i * 8}
          fill="none"
          stroke={i <= rings ? '#F59E0B' : 'rgba(56,189,248,0.18)'}
          strokeWidth={i <= rings ? 1.6 : 1}
          strokeDasharray={i <= rings ? 'none' : '3 4'}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      ))}
      <circle cx="32" cy="32" r="3" fill="#F59E0B" />
    </svg>
  );
}

function ZoneCard({ z, index }: { z: FlightZone; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
      className="group card-glass card-glow rounded-2xl p-8 relative overflow-hidden flex flex-col hover:shadow-[0_22px_50px_rgba(0,0,0,.4)] transition-all duration-400"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 30% 20%, rgba(56,189,248,.12), transparent 55%)' }}
      />

      <div className="relative flex flex-col flex-1">
        <div className="flex items-start justify-between mb-6">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-electric">{z.tier}</p>
          <ZoneRings rings={z.rings} inView={inView} />
        </div>

        <p className="font-mono font-bold text-[clamp(2rem,3.4vw,2.7rem)] text-cloud leading-none mb-7">
          {z.range}
        </p>

        <ul className="space-y-2.5 mb-7">
          {z.places.map(place => (
            <li key={place} className="flex items-start gap-2.5 text-sm text-fog leading-relaxed">
              <span className="text-amber mt-0.5 flex-shrink-0">◆</span>
              {place}
            </li>
          ))}
        </ul>

        <p className="mt-auto pt-4 border-t border-electric/10 text-sm text-cloud/90 italic">
          {z.tagline}
        </p>
      </div>
    </motion.div>
  );
}

export default function Area() {
  return (
    <section id="area" className="py-28 bg-gradient-to-b from-midnight to-deepsky">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="max-w-2xl mb-6">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber mb-4 flex items-center gap-3">
            <span className="w-8 h-px bg-amber inline-block" />Flight zones
          </p>
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-tight mb-4">
            Based in Duncan. <span className="text-gradient-amber">Flying the whole island.</span>
          </h2>
          <p className="text-fog">
            Vancouver Island holds ~2,700 tourism businesses — 16% of BC's total. We fly for the ones whose landscape is their best salesperson.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14">
          {flightZones.map((z, i) => (
            <ZoneCard key={z.tier} z={z} index={i} />
          ))}
        </div>

        <FadeIn delay={0.15} className="mt-10">
          <div className="card-glass rounded-2xl px-7 py-5 flex items-start gap-4 max-w-3xl mx-auto">
            <span className="text-electric text-lg flex-shrink-0 mt-0.5">◈</span>
            <p className="font-mono text-xs text-fog leading-relaxed">
              <span className="text-cloud">Marine wildlife, done right.</span> We fly in full compliance with Canadian Marine Mammal Regulations and Transport Canada rules — boats, harbours and lodges filmed from shore or legal distance, never over the animals. Whale-watching operators: your footage is safe with us.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
