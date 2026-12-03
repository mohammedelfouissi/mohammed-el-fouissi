import { useEffect, useRef } from 'react';
import { Outlet, useParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/layout/Footer';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function Layout() {
  const { lang } = useParams<{ lang: string }>();
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const progressBarRef = useRef<HTMLDivElement>(null);
  const isValidLanguage = lang === 'fr' || lang === 'en';

  // Validate language parameter
  useEffect(() => {
    if (!lang) {
      navigate(`/${i18n.language}`, { replace: true });
      return;
    }
    if (!['fr', 'en'].includes(lang)) {
      navigate(`/${i18n.language}`, { replace: true });
      return;
    }
    // Sync i18n only when the URL language differs and is valid
    if (lang !== i18n.language) {
      i18n.changeLanguage(lang);
    }
  }, [lang, i18n, navigate]);

  // Track scroll progress for the progress bar without re-rendering the page tree.
  useEffect(() => {
    let frame = 0;

    const updateProgress = () => {
      frame = 0;
      const doc = document.documentElement;
      const totalHeight = doc.scrollHeight - doc.clientHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.min(100, Math.max(0, progress))}%`;
      }
    };

    const handleScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    updateProgress();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Scroll to a section requested by navigation from another route.
  useEffect(() => {
    const requestedSection = (location.state as { scrollTo?: string } | null)?.scrollTo;
    const hashSection = location.hash.replace(/^#/, '');
    const targetId = requestedSection || hashSection;
    if (!targetId) return;

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.key, location.pathname, location.hash, location.state, prefersReducedMotion]);

  if (!isValidLanguage) return null;

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      {/* Scroll progress bar */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 z-[60] h-0.5 transition-[width] duration-100"
        style={{
          width: '0%',
          backgroundColor: 'var(--color-primary)',
          boxShadow: '0 0 8px var(--color-primary)',
        }}
        aria-hidden="true"
      />

      {/* Skip-to-content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
        style={{
          backgroundColor: 'var(--color-primary)',
          color: 'var(--color-background)',
        }}
      >
        {i18n.t('a11y.skip_to_content')}
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1} className="flex-1 pt-20">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
