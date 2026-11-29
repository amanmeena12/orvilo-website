import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { playCameraWhoosh, spatialState } from './hooks/useSpatialMotion';
import { useTheme } from './hooks/useTheme';
import { BootSequence } from './components/BootSequence';
import { CommandPalette } from './components/CommandPalette';
import { Cursor } from './components/Cursor';
import { DiveTransition } from './components/DiveTransition';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HudFrame } from './components/HudFrame';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage, TermsPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';

const SpatialCanvas = lazy(() => import('./components/SpatialCanvas'));

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { reduceMotion, soundEnabled } = useTheme();
  const mainRef = useRef<HTMLElement>(null);

  const [showBoot, setShowBoot] = useState(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem('orvilo_booted') !== '1';
  });
  const [diveActive, setDiveActive] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Cmd/Ctrl + K Command Palette shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lenis (lerp 0.075) + ScrollTrigger + real-time spatial camera telemetry
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      spatialState.mouseXNorm = (e.clientX / window.innerWidth) * 2 - 1;
      spatialState.mouseYNorm = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const syncNativeScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      spatialState.scrollY = window.scrollY;
      spatialState.scrollProgress = Math.min(1, Math.max(0, window.scrollY / max));
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', syncNativeScroll, { passive: true });
    syncNativeScroll();

    if (reduceMotion) {
      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('scroll', syncNativeScroll);
      };
    }

    const lenis = new Lenis({ lerp: 0.075, smoothWheel: true });
    lenis.on('scroll', (e: { velocity: number; scroll: number; progress: number }) => {
      spatialState.velocity = e.velocity;
      spatialState.scrollY = e.scroll;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      spatialState.scrollProgress = Math.min(1, Math.max(0, e.scroll / max));
      ScrollTrigger.update();
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', syncNativeScroll);
    };
  }, [reduceMotion]);

  // Signal lost wireframe mode strictly on 404 route
  useEffect(() => {
    const knownPaths = [
      '/',
      '/about',
      '/products',
      '/products/vibeshield-ai',
      '/products/krishimitra',
      '/products/vidyazen',
      '/products/ai-interviewer',
      '/services',
      '/contact',
      '/privacy',
      '/terms',
    ];
    spatialState.signalLostMode = !knownPaths.includes(location.pathname);

    if (!location.hash) {
      window.scrollTo(0, 0);
      spatialState.scrollY = 0;
      spatialState.scrollProgress = 0;
    } else {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
    ScrollTrigger.refresh();
    mainRef.current?.focus({ preventScroll: true });
  }, [location.pathname, location.hash]);

  // Camera "Dive" route transition (0.7s total)
  const handleSpatialNavigate = useCallback(
    (path: string) => {
      if (reduceMotion) {
        navigate(path);
        return;
      }
      playCameraWhoosh(soundEnabled);
      spatialState.transitionImpulse = 1;
      setDiveActive(true);
      window.setTimeout(() => {
        navigate(path);
        window.setTimeout(() => setDiveActive(false), 90);
      }, 340);
    },
    [navigate, reduceMotion, soundEnabled]
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Suspense fallback={null}>
        <SpatialCanvas />
      </Suspense>

      {showBoot && <BootSequence onComplete={() => setShowBoot(false)} />}
      <DiveTransition active={diveActive} />
      <HudFrame />
      <Cursor />

      <Header onNavigate={handleSpatialNavigate} onOpenPalette={() => setPaletteOpen(true)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={handleSpatialNavigate}
      />

      <main id="main-content" ref={mainRef} tabIndex={-1} style={{ outline: 'none' }}>
        <Routes>
          <Route path="/" element={<HomePage onNavigate={handleSpatialNavigate} />} />
          <Route path="/about" element={<AboutPage onNavigate={handleSpatialNavigate} />} />
          <Route path="/products" element={<ProductsPage onNavigate={handleSpatialNavigate} />} />
          <Route path="/products/:slug" element={<ProductDetailPage onNavigate={handleSpatialNavigate} />} />
          <Route path="/services" element={<ServicesPage onNavigate={handleSpatialNavigate} />} />
          <Route path="/contact" element={<ContactPage onNavigate={handleSpatialNavigate} />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage onNavigate={handleSpatialNavigate} />} />
        </Routes>
      </main>

      <Footer onNavigate={handleSpatialNavigate} />
    </>
  );
}

export default App;
