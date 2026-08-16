import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#work', label: 'Work' },
  { href: '#stories', label: 'Clients' },
  { href: '#packages', label: 'Pricing' },
  { href: '#tech', label: 'Gear' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'py-3 bg-midnight/80 backdrop-blur-xl border-b border-electric/10' : 'py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 font-display font-bold text-xl">
          <span className="w-3.5 h-3.5 rounded-full bg-amber shadow-[0_0_16px_#F59E0B]" />
          Sky<span className="text-amber">Rush</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-fog text-sm hover:text-cloud transition-colors relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-amber transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="#contact"
            className="text-amber border border-amber rounded-full px-5 py-2 text-sm font-medium hover:bg-amber hover:text-midnight transition-all duration-300 hover:shadow-[0_0_24px_rgba(245,158,11,.4)]"
          >
            Get a quote
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-cloud text-2xl leading-none"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 w-4/5 max-w-xs bg-midnight/97 backdrop-blur-xl border-l border-electric/10 flex flex-col justify-center gap-9 px-10 z-50 md:hidden"
          >
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={close} className="text-cloud text-xl font-display font-semibold hover:text-amber transition-colors">
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={close} className="text-amber border border-amber rounded-full px-5 py-3 text-center font-medium hover:bg-amber hover:text-midnight transition-all duration-300">
              Get a quote
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
