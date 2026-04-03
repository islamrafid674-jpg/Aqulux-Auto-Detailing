import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { StickyCTA } from './components/StickyCTA';

// Pages
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { PaintCorrection } from './pages/PaintCorrection';
import { CeramicCoating } from './pages/CeramicCoating';
import { Gallery } from './pages/Gallery';
import { About } from './pages/About';
import { Booking } from './pages/Booking';
import { Policies } from './pages/Policies';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-white selection:bg-primary/30 selection:text-white relative">
      <div className="fixed inset-0 bg-noise pointer-events-none z-50 mix-blend-overlay opacity-50" />
      <ScrollToTop />
      <Navbar />
      
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/paint-correction" element={<PaintCorrection />} />
          <Route path="/services/ceramic-coating" element={<CeramicCoating />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/book" element={<Booking />} />
          <Route path="/policies" element={<Policies />} />
        </Routes>
      </main>

      <Footer />
      <StickyCTA />
    </div>
  );
}
