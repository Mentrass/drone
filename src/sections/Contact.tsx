import { useState } from 'react';
import { motion } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import { MailIcon, PhoneIcon, PinIcon } from '../components/icons';

const CONTACT_EMAIL = 'hello@skyrushstudios.ca';
const PHONE_DISPLAY = '+1 (250) 466-2028';
const PHONE_TEL = '+12504662028';

const projectTypes = [
  'Local Reel — 48h starter',
  'Tourism Essentials',
  'Premium Destination',
  'Mapping & Real Estate',
  'Aerial Event Coverage',
  'Monthly Retainer',
  'Not sure yet — free sample reel',
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: projectTypes[0],
    date: '',
    message: '',
  });

  const set = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm(f => ({ ...f, [k]: e.target.value }));

  // No backend on this static site: the booking is handed to the visitor's
  // mail client, pre-filled with every field, addressed to the studio.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Booking request — ${form.projectType}${form.date ? ` · ${form.date}` : ''}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone && `Phone: ${form.phone}`,
      `Package: ${form.projectType}`,
      form.date && `Tentative date: ${form.date}`,
      '',
      form.message,
    ].filter(l => l !== undefined && l !== '').join('\n');

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputClass =
    'w-full px-4 py-3 bg-midnight border border-electric/15 rounded-xl text-cloud text-sm placeholder:text-fog/50 focus:outline-none focus:border-amber transition-colors duration-300';
  const labelClass = 'block font-mono text-xs text-fog uppercase tracking-widest mb-2';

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
              Tell us what you have in mind — or call and book directly. We reply in under 24 hours with a clear quote.
            </p>

            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-4 mb-5 font-mono text-sm text-fog hover:text-amber transition-colors duration-300 group">
              <div className="w-10 h-10 rounded-xl card-glass flex items-center justify-center text-amber flex-shrink-0">
                <MailIcon />
              </div>
              {CONTACT_EMAIL}
            </a>
            <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-4 mb-5 font-mono text-sm text-fog hover:text-amber transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl card-glass flex items-center justify-center text-amber flex-shrink-0">
                <PhoneIcon />
              </div>
              {PHONE_DISPLAY}
            </a>
            <div className="flex items-center gap-4 mb-5 font-mono text-sm text-fog">
              <div className="w-10 h-10 rounded-xl card-glass flex items-center justify-center text-amber flex-shrink-0">
                <PinIcon />
              </div>
              Cowichan Valley · Vancouver Island
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn direction="right" delay={0.1}>
            <form onSubmit={handleSubmit} className="card-glass rounded-2xl p-9 space-y-5">
              <div>
                <label className={labelClass}>Name</label>
                <input type="text" required placeholder="Your name" value={form.name} onChange={set('name')} className={inputClass} />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass}>Email</label>
                  <input type="email" required placeholder="your@email.com" value={form.email} onChange={set('email')} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Phone (optional)</label>
                  <input type="tel" placeholder="(250) 000-0000" value={form.phone} onChange={set('phone')} className={inputClass} />
                </div>
              </div>

              <div>
                <label className={labelClass}>Project type</label>
                <select value={form.projectType} onChange={set('projectType')} className={inputClass}>
                  {projectTypes.map(p => <option key={p}>{p}</option>)}
                </select>
              </div>

              <div>
                <label className={labelClass}>Tentative date</label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={form.date}
                  onChange={set('date')}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Tell us more</label>
                <textarea
                  rows={3}
                  placeholder="Location, idea, what you picture..."
                  value={form.message}
                  onChange={set('message')}
                  className={`${inputClass} resize-none`}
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
                {sent ? "Opening your mail app — booking drafted ✓" : 'Book your flight'}
              </motion.button>
              <p className="font-mono text-[0.68rem] text-fog/70 text-center leading-relaxed">
                Sends a pre-filled booking email from your mail app. Prefer to talk? Call {PHONE_DISPLAY}.
              </p>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
