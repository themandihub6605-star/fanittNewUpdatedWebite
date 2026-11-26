// File: src/App.tsx  (fanitt-website)
import { lazy, Suspense, useEffect } from 'react';
import type Lenis from 'lenis';
import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import { Nav } from '@/components/Nav';
import { CALM, ScrollProgress } from '@/components/motion';
import { Footer } from '@/components/Footer';
import Home from '@/pages/Home';
import { AuthProvider } from '@/lib/auth';
import { RouteSeo } from '@/components/usePageTitle';

const Role = lazy(() => import('@/pages/Role'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));
const FaqPage = lazy(() => import('@/pages/Faq'));
const Legal = lazy(() => import('@/pages/Legal'));
const NotFound = lazy(() => import('@/pages/NotFound'));
// Website login + buying (used by share links and by iPhone users).
const Login = lazy(() => import('@/pages/Login'));
const OpenLink = lazy(() => import('@/pages/buy/OpenLink'));
const ProPlans = lazy(() => import('@/pages/buy/ProPlans'));
const Account = lazy(() => import('@/pages/buy/Account'));
const DeleteAccount = lazy(() => import('@/pages/buy/DeleteAccount'));
// Connect a WhatsApp Business number (Meta Embedded Signup).
const WhatsAppConnect = lazy(() => import('@/pages/WhatsAppConnect'));
// Connect Instagram + Auto DM (Instagram Login).
const InstagramConnect = lazy(() => import('@/pages/InstagramConnect'));

function LegalBySlug() {
  const { slug = '' } = useParams();
  return <Legal slug={slug} />;
}

// Buttery wheel/trackpad scrolling on desktop only (phones keep native touch scroll).
let lenis: Lenis | null = null;
function SmoothScroll() {
  useEffect(() => {
    if (CALM || !window.matchMedia('(pointer: fine)').matches) return;
    // Loaded only on desktop, so phones never download it.
    let id = 0;
    let gone = false;
    import('lenis').then(({ default: L }) => {
      if (gone) return;
      lenis = new L({ lerp: 0.11, wheelMultiplier: 1, anchors: { offset: -80 } });
      const raf = (t: number) => {
        lenis?.raf(t);
        id = requestAnimationFrame(raf);
      };
      id = requestAnimationFrame(raf);
    });
    return () => {
      gone = true;
      cancelAnimationFrame(id);
      lenis?.destroy();
      lenis = null;
    };
  }, []);
  return null;
}

function ScrollTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const location = useLocation();
  return (
    // Light transform/opacity motion everywhere; heavy effects (blur, parallax) are off on phones via CALM.
    <MotionConfig reducedMotion="user">
    <AuthProvider>
      <SmoothScroll />
      <ScrollTop />
      <ScrollProgress />
      <Nav />
      <main>
        <Suspense fallback={<div className="min-h-screen" />}>
          {/* Quick fade only — no waiting for the old page to fade out first. */}
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
          <RouteSeo />
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/creators" element={<Role role="creators" />} />
            <Route path="/brands" element={<Role role="brands" />} />
            <Route path="/fans" element={<Role role="fans" />} />
            <Route path="/agencies" element={<Role role="agencies" />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/privacy" element={<Legal slug="privacy-policy" />} />
            <Route path="/terms" element={<Legal slug="terms-of-use" />} />
            <Route path="/refunds" element={<Legal slug="refund-policy" />} />
            <Route path="/legal/:slug" element={<LegalBySlug />} />
            <Route path="/login" element={<Login />} />
            <Route path="/account" element={<Account />} />
            <Route path="/delete-account" element={<DeleteAccount />} />
            <Route path="/pro" element={<ProPlans />} />
            <Route path="/connect/whatsapp" element={<WhatsAppConnect />} />
            <Route path="/connect/instagram" element={<InstagramConnect />} />
            <Route path="/open/:type/:id" element={<OpenLink />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </motion.div>
        </Suspense>
      </main>
      <Footer />
    </AuthProvider>
    </MotionConfig>
  );
}