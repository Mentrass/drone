import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { stats, marketStats, type MarketStat } from '../data';

function Counter({ target, decimals = 0, prefix = '', suffix }: { target: number; decimals?: number; prefix?: string; suffix: string }) {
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
      setVal(ease * target);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return (
    <div ref={ref} className="font-display font-bold text-[clamp(2.2rem,5vw,3.4rem)] text-amber leading-none">
      {prefix}{decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString('en-CA')}{suffix}
    </div>
  );
}

function MarketStatCard({ s }: { s: MarketStat }) {
  return (
    <div className="text-center">
      <Counter target={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
      <p className="font-mono text-[0.68rem] text-fog uppercase tracking-widest mt-3 leading-relaxed">{s.label}</p>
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

        <div className="mt-20 pt-16 border-t border-electric/10">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-electric mb-3 text-center">
            Why now — the market around you
          </p>
          <p className="text-fog text-sm text-center max-w-xl mx-auto mb-12">
            Vancouver Island tourism keeps growing, and 92% of its businesses are small teams without in-house production. That's the gap we fill.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
            {marketStats.map(s => (
              <MarketStatCard key={s.label} s={s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
