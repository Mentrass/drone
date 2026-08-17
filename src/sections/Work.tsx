import { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import { workItems, type WorkItem } from '../data';

type Filter = 'all' | 'event' | 'sport' | 'map' | 'tourism';
const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'event', label: 'Events' },
  { id: 'sport', label: 'Sports' },
  { id: 'map', label: 'Mapping' },
  { id: 'tourism', label: 'Tourism' },
];

function Lightbox({ item, onClose }: { item: WorkItem; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onClick={e => e.stopPropagation()}
        className="relative z-10 w-full max-w-3xl bg-deepsky border border-electric/15 rounded-2xl overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,.7)]"
      >
        {/* Stage */}
        <div className="relative aspect-video" style={{ background: item.grad }}>
          {item.youtubeId ? (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&rel=0`}
              title={item.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-amber/95 flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,.5)]">
                <span style={{ borderLeft: '20px solid #0A0E1A', borderTop: '13px solid transparent', borderBottom: '13px solid transparent', marginLeft: '4px', display: 'inline-block' }} />
              </div>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-7 flex flex-wrap gap-5 justify-between">
          <div>
            <p className="font-mono text-xs text-amber tracking-widest uppercase">{item.catLabel}</p>
            <h3 className="font-display text-2xl font-bold mt-1 mb-2">{item.title}</h3>
            <p className="text-fog text-sm max-w-sm">{item.desc}</p>
          </div>
          <div className="font-mono text-xs text-fog leading-7 text-right">
            {item.specs.map(s => (
              <div key={s.k}>{s.k} · <b className="text-electric font-medium">{s.v}</b></div>
            ))}
          </div>
        </div>

        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full border border-electric/20 bg-midnight/60 text-cloud flex items-center justify-center hover:border-amber hover:text-amber transition-all duration-300 hover:rotate-90"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Work() {  const [filter, setFilter] = useState<Filter>('all');
  const [selected, setSelected] = useState<WorkItem | null>(null);

  const visible = workItems.filter(w => filter === 'all' || w.cat === filter);

  return (
    <section id="work" className="py-28 bg-gradient-to-b from-midnight to-deepsky">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="max-w-2xl mb-10">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber mb-4 flex items-center gap-3">
            <span className="w-8 h-px bg-amber inline-block" />Portfolio
          </p>
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-tight mb-4">Our work speaks</h2>
          <p className="text-fog">Watch the footage and judge for yourself. Filter by the kind of project you're after.</p>
        </FadeIn>

        {/* Filters */}
        <FadeIn delay={0.1} className="flex gap-3 flex-wrap mb-10">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-5 py-2 rounded-full border font-mono text-xs transition-all duration-300 ${
                filter === f.id
                  ? 'bg-amber text-midnight border-amber'
                  : 'border-electric/15 text-fog hover:bg-amber hover:text-midnight hover:border-amber'
              }`}
            >
              {f.label}
            </button>
          ))}
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4">
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`relative rounded-2xl overflow-hidden cursor-pointer border border-electric/10 group
                  ${item.big ? 'col-span-2 row-span-2' : ''}
                `}
                style={{ background: item.grad }}
                onClick={() => setSelected(item)}
              >
                {item.youtubeId && (
                  <img
                    src={`https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`}
                    alt={item.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400">
                  <div className="w-14 h-14 rounded-full bg-amber/92 flex items-center justify-center scale-90 group-hover:scale-100 transition-transform duration-400">
                    <span style={{ borderLeft: '14px solid #0A0E1A', borderTop: '9px solid transparent', borderBottom: '9px solid transparent', marginLeft: '3px', display: 'inline-block' }} />
                  </div>
                </div>

                {/* Meta */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                  <p className="font-mono text-[0.7rem] text-amber uppercase tracking-widest">{item.catLabel}</p>
                  <p className="font-display font-semibold text-base mt-1">{item.title}</p>
                </div>

                {/* Hover border */}
                <div className="absolute inset-0 border border-amber/0 rounded-2xl group-hover:border-amber/40 transition-all duration-400 group-hover:shadow-[0_18px_50px_rgba(0,0,0,.5),0_0_0_1px_rgba(245,158,11,.15)]" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selected && <Lightbox item={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
