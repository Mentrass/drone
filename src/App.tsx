import { useEffect, useState } from 'react';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Stats from './sections/Stats';
import RecordingStyles from './sections/RecordingStyles';
import Process from './sections/Process';
import Work from './sections/Work';
import Stories from './sections/Stories';
import Packages from './sections/Packages';
import Tech from './sections/Tech';
import Area from './sections/Area';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import { packages } from './data';

function BookingBanner() {
  const [pkgName, setPkgName] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('booked') !== '1') return;
    const id = params.get('package');
    setPkgName(packages.find(p => p.id === id)?.name ?? null);
    setVisible(true);
    window.history.replaceState(null, '', window.location.pathname + window.location.hash);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,32rem)] bg-horizon/95 backdrop-blur border border-amber/50 rounded-2xl px-6 py-4 shadow-[0_18px_50px_rgba(0,0,0,.5)] flex items-start gap-4">
      <span className="text-amber text-lg flex-shrink-0 mt-0.5">◆</span>
      <div className="flex-1">
        <p className="font-mono text-xs text-cloud leading-relaxed">
          <span className="text-amber font-semibold">Deposit received{pkgName ? ` — ${pkgName}` : ''}.</span>{' '}
          You're on the flight schedule. We'll reach out within 24h to plan your shoot.
        </p>
      </div>
      <button
        onClick={() => setVisible(false)}
        aria-label="Dismiss"
        className="text-fog hover:text-cloud font-mono text-sm flex-shrink-0"
      >
        ✕
      </button>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <RecordingStyles />
      <Process />
      <Work />
      <Stories />
      <Packages />
      <Tech />
      <Area />
      <Contact />
      <Footer />
      <BookingBanner />
    </>
  );
}
