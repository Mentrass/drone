import { useRef, useState, useEffect } from 'react';
import FadeIn from '../components/FadeIn';
import { stories } from '../data';

export default function Stories() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);

  const cardWidth = () => {
    const card = trackRef.current?.querySelector('.story-card') as HTMLElement;
    return card ? card.offsetWidth + 24 : 404;
  };

  const next = () => { setAuto(false); trackRef.current?.scrollBy({ left: cardWidth(), behavior: 'smooth' }); };
  const prev = () => { setAuto(false); trackRef.current?.scrollBy({ left: -cardWidth(), behavior: 'smooth' }); };

  useEffect(() => {
    const id = setInterval(() => {
      if (!auto || paused || !trackRef.current) return;
      const t = trackRef.current;
      if (t.scrollLeft + t.clientWidth >= t.scrollWidth - 10) t.scrollTo({ left: 0, behavior: 'smooth' });
      else t.scrollBy({ left: cardWidth(), behavior: 'smooth' });
    }, 3800);
    return () => clearInterval(id);
  }, [auto, paused]);

  return (
    <section id="stories" className="py-28 bg-gradient-to-b from-deepsky to-midnight">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="flex justify-between items-end gap-5 flex-wrap mb-12">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-amber inline-block" />Client stories
            </p>
            <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-bold leading-tight">
              What people who've flown with us say
            </h2>
          </div>
          <div className="flex gap-2.5">
            <button onClick={prev} className="w-11 h-11 rounded-full border border-electric/15 text-cloud text-lg hover:border-amber hover:text-amber transition-all duration-300 flex items-center justify-center">‹</button>
            <button onClick={() => setAuto(!auto)} className="w-11 h-11 rounded-full border border-electric/15 text-cloud text-sm hover:border-amber hover:text-amber transition-all duration-300 flex items-center justify-center">
              {auto ? '❚❚' : '▶'}
            </button>
            <button onClick={next} className="w-11 h-11 rounded-full border border-electric/15 text-cloud text-lg hover:border-amber hover:text-amber transition-all duration-300 flex items-center justify-center">›</button>
          </div>
        </FadeIn>

        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {stories.map((s, i) => (
            <div key={i} className="story-card flex-none w-[380px] snap-start card-glass rounded-2xl p-8 hover:border-amber/35 transition-colors duration-400">
              <div className="font-display text-5xl text-amber/30 leading-none h-7">"</div>
              <div className="text-amber text-sm tracking-widest mb-4">★★★★★</div>
              <blockquote className="italic text-cloud text-sm leading-relaxed mb-6">"{s.quote}"</blockquote>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full flex-shrink-0 bg-gradient-to-br from-amber to-electric flex items-center justify-center font-display font-bold text-midnight text-sm">
                  {s.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm">{s.name}</p>
                  <p className="font-mono text-xs text-fog">{s.city}</p>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-electric/10 font-mono text-xs text-fog leading-6">{s.project}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
