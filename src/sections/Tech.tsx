import { lazy, Suspense } from 'react';
import FadeIn from '../components/FadeIn';
import { techSpecs, deliverables } from '../data';

const DroneViewer = lazy(() => import('../components/three/DroneViewer'));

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
              <Suspense fallback={null}>
                <DroneViewer />
              </Suspense>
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
