import { useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import FadeIn from '../components/FadeIn';
import { packages, type Package } from '../data';

function BookButton({ p }: { p: Package }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [promo, setPromo] = useState('');

  const promoApplied = p.id === 'local-reel' && promo.trim().toUpperCase() === 'VANFEST';
  const deposit = promoApplied ? 25 : p.deposit;

  const handleBook = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packageId: p.id, promoCode: promo.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error ?? 'Checkout failed');
      window.location.href = data.url;
    } catch {
      setError(true);
      setLoading(false);
    }
  };

  return (
    <div className="mb-4">
      {p.id === 'local-reel' && (
        <input
          type="text"
          value={promo}
          onChange={e => setPromo(e.target.value)}
          placeholder="Promo code"
          className="w-full mb-2 font-mono text-sm rounded-xl px-4 py-2.5 bg-midnight/60 border border-electric/25 text-cloud placeholder:text-fog/50 focus:outline-none focus:border-amber/60 transition-colors"
        />
      )}
      <button
        onClick={handleBook}
        disabled={loading}
        className={`w-full font-mono text-sm font-semibold tracking-wide rounded-xl px-5 py-3 transition-all duration-300 disabled:opacity-60 disabled:cursor-wait ${
          p.popular
            ? 'bg-amber text-midnight hover:bg-cloud'
            : 'border border-electric/50 text-electric hover:bg-electric hover:text-midnight'
        }`}
      >
        {loading ? 'Redirecting to checkout…' : `Book now — $${deposit} CAD deposit`}
      </button>
      {promoApplied && (
        <p className="mt-2 font-mono text-[0.7rem] text-amber/90">
          VANFEST promo applied — event price.
        </p>
      )}
      {error && (
        <p className="mt-2 font-mono text-[0.7rem] text-amber/90">
          Payment unavailable right now — use the contact form below instead.
        </p>
      )}
    </div>
  );
}

function PackageCard({ p, index }: { p: Package; index: number }) {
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

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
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
      className={`group card-glow rounded-2xl p-8 relative overflow-hidden flex flex-col transition-all duration-400 hover:shadow-[0_22px_50px_rgba(0,0,0,.4)] ${
        p.popular
          ? 'bg-horizon/45 border-2 border-amber/70'
          : 'card-glass'
      }`}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 70% 20%, rgba(245,158,11,.14), transparent 55%)' }}
      />

      {p.popular && (
        <span className="absolute top-0 right-0 bg-amber text-midnight font-mono text-[0.62rem] font-semibold tracking-[0.18em] uppercase px-4 py-1.5 rounded-bl-xl">
          Most popular
        </span>
      )}

      <div className="relative flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-5">
          <h3 className="font-display text-xl font-semibold">{p.name}</h3>
        </div>

        <div className="mb-1">
          <span className="font-mono font-bold text-[clamp(1.7rem,2.6vw,2.1rem)] text-cloud leading-none">
            {p.price}
          </span>
          {p.priceNote && (
            <span className="font-mono text-xs text-fog ml-2">{p.priceNote}</span>
          )}
          <span className="font-mono text-[0.65rem] text-fog/70 tracking-widest uppercase ml-2">CAD</span>
        </div>

        <span className={`inline-flex self-start font-mono text-[0.66rem] tracking-[0.16em] px-3 py-1.5 rounded-full border mt-3 mb-6 ${
          p.popular ? 'border-amber/50 text-amber' : 'border-electric/25 text-electric'
        }`}>
          {p.delivery}
        </span>

        <ul className="space-y-2.5 mb-7">
          {p.contents.map(c => (
            <li key={c} className="flex items-start gap-2.5 text-sm text-fog leading-relaxed">
              <span className="text-amber mt-0.5 flex-shrink-0">◆</span>
              {c}
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <BookButton p={p} />
          <button
            onClick={scrollToContact}
            className={`font-mono text-sm transition-colors duration-300 ${
              p.popular ? 'text-amber hover:text-cloud' : 'text-electric hover:text-amber'
            }`}
          >
            Get this package →
          </button>
          <p className="mt-5 pt-4 border-t border-electric/10 font-mono text-[0.7rem] text-fog/80 leading-relaxed">
            {p.client}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Packages() {
  return (
    <section id="packages" className="py-28 bg-gradient-to-b from-deepsky to-midnight">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="max-w-2xl mb-16">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber mb-4 flex items-center gap-3">
            <span className="w-8 h-px bg-amber inline-block" />Packages &amp; pricing
          </p>
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-tight mb-4">
            Pick a package. <span className="text-gradient-amber">Know the price.</span>
          </h2>
          <p className="text-fog">
            No mystery quotes, no hourly meters running. Six ways to work with us, priced for the BC market.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {packages.map((p, i) => (
            <PackageCard key={p.name} p={p} index={i} />
          ))}
        </div>

        <FadeIn delay={0.15} className="mt-10 space-y-4">
          <div className="card-glass rounded-2xl px-7 py-5 flex items-start gap-4 max-w-3xl mx-auto border-amber/25">
            <span className="text-amber text-lg flex-shrink-0 mt-0.5">◆</span>
            <p className="font-mono text-xs text-fog leading-relaxed">
              <span className="text-cloud">Not sure where to start?</span> We'll film a free 20-second sample reel of your place before you commit. If it doesn't beat your best post of the year, you don't pay.
            </p>
          </div>
          <p className="font-mono text-xs text-fog/70 text-center leading-relaxed max-w-3xl mx-auto">
            Reference pricing for the BC market — final quote after a short call. Every package includes licensed flight planning and insurance. Winter season: storm-watching and holiday-lights content for Tofino &amp; Ucluelet lodges.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
