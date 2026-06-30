import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { stats } from '../data';

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [val, setVal] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const dur = 1600;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(ease * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display font-bold text-[clamp(2.2rem,5vw,3.4rem)] text-amber leading-none">
        {val}{suffix}
      </div>
      <div className="font-mono text-xs text-fog uppercase tracking-widest mt-3" />
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-20 bg-deepsky">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <Counter target={s.target} suffix={s.suffix} />
              <p className="font-mono text-xs text-fog uppercase tracking-widest mt-3">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
