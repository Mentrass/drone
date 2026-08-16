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
    </>
  );
}
