import { useState } from 'react';
import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-28 bg-deepsky">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14">
          {/* Info */}
          <FadeIn direction="left">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-amber mb-5 flex items-center gap-3">
              <span className="w-8 h-px bg-amber inline-block" />Let's talk
            </p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight mb-5">
              Your next flight<br />starts here
            </h2>
            <p className="text-fog mb-8 leading-relaxed">
              Tell us what you have in mind. We reply in under 24 hours with a clear quote.
            </p>

            {[
              { icon: '✉', text: 'hello@skyrushstudios.ca' },
              { icon: '☎', text: '+1 (250) 555-RUSH' },
              { icon: '📍', text: 'Cowichan Valley · Vancouver Island' },
            ].map(r => (
              <div key={r.text} className="flex items-center gap-4 mb-5 font-mono text-sm text-fog">
                <div className="w-10 h-10 rounded-xl card-glass flex items-center justify-center text-amber flex-shrink-0">
                  {r.icon}
                </div>
                {r.text}
              </div>
            ))}

            <div className="flex gap-3.5 mt-8">
              {['◎', '♪', '▶'].map((ic, i) => (
                <a key={i} href="#" className="w-11 h-11 rounded-full border border-electric/15 flex items-center justify-center text-fog hover:border-amber hover:text-amber hover:-translate-y-1 transition-all duration-300">
                  {ic}
                </a>
              ))}
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn direction="right" delay={0.1}>
            <form onSubmit={handleSubmit} className="card-glass rounded-2xl p-9 space-y-5">
              {[
                { label: 'Name', type: 'text', placeholder: 'Your name' },
                { label: 'Email', type: 'email', placeholder: 'your@email.com' },
              ].map(f => (
                <div key={f.label}>
                  <label className="block font-mono text-xs text-fog uppercase tracking-widest mb-2">{f.label}</label>
                  <input
                    type={f.type}
                    required
                    placeholder={f.placeholder}
                    className="w-full px-4 py-3 bg-midnight border border-electric/15 rounded-xl text-cloud text-sm placeholder:text-fog/50 focus:outline-none focus:border-amber transition-colors duration-300"
                  />
                </div>
              ))}

              <div>
                <label className="block font-mono text-xs text-fog uppercase tracking-widest mb-2">Project type</label>
                <select className="w-full px-4 py-3 bg-midnight border border-electric/15 rounded-xl text-cloud text-sm focus:outline-none focus:border-amber transition-colors duration-300">
                  <option>Local Reel — 48h starter</option>
                  <option>Tourism Essentials</option>
                  <option>Premium Destination</option>
                  <option>Mapping &amp; Real Estate</option>
                  <option>Aerial Event Coverage</option>
                  <option>Monthly Retainer</option>
                  <option>Not sure yet — free sample reel</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs text-fog uppercase tracking-widest mb-2">Tentative date</label>
                <input
                  type="date"
                  className="w-full px-4 py-3 bg-midnight border border-electric/15 rounded-xl text-cloud text-sm focus:outline-none focus:border-amber transition-colors duration-300"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-fog uppercase tracking-widest mb-2">Tell us more</label>
                <textarea
                  rows={3}
                  placeholder="Location, idea, what you picture..."
                  className="w-full px-4 py-3 bg-midnight border border-electric/15 rounded-xl text-cloud text-sm placeholder:text-fog/50 focus:outline-none focus:border-amber transition-colors duration-300 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                className={`w-full py-4 rounded-full font-semibold text-sm transition-all duration-300 ${
                  sent
                    ? 'bg-green-500 text-white'
                    : 'bg-amber text-midnight hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(245,158,11,.35)]'
                }`}
              >
                {sent ? "Received! We'll be in touch ✓" : 'Request a quote'}
              </motion.button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
