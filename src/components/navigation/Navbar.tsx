import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// Split nav items: left side and right side of the centered logo
const LEFT_NAV_ITEMS = [
  { key: 'about',      href: '#about' },
  { key: 'experience', href: '#experience' },
  { key: 'skills',     href: '#skills' },
  { key: 'projects',   href: '#projects' },
];

const RIGHT_NAV_ITEMS = [
  { key: 'lab',       href: '#lab' },
  { key: 'journal',   href: '#journal' },
  { key: 'education', href: '#education' },
  { key: 'contact',   href: '#contact' },
];

const ALL_NAV_ITEMS = [
  { key: 'home', href: '#hero' },
  ...LEFT_NAV_ITEMS,
  ...RIGHT_NAV_ITEMS,
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const menuRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);

  // Track scroll for navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section via IntersectionObserver. Re-run after route changes
  // because the home sections unmount and remount when visiting a project page.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -75% 0px' }
    );

    const sections = ALL_NAV_ITEMS.map((item) =>
      document.getElementById(item.href.slice(1))
    ).filter(Boolean) as HTMLElement[];

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, [location.pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Focus trap for mobile menu
  useEffect(() => {
    if (!isOpen) return;

    const menu = menuRef.current;
    if (!menu) return;

    // Save the element that had focus before the menu opened
    previouslyFocusedElement.current = document.activeElement as HTMLElement;

    // Get all focusable elements within the menu
    const focusableSelectors = [
      'a[href]',
      'button:not([disabled])',
      'textarea:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(', ');

    const focusableElements = menu.querySelectorAll<HTMLElement>(focusableSelectors);
    const firstFocusable = focusableElements[0] as HTMLElement | undefined;
    const lastFocusable = focusableElements[focusableElements.length - 1] as HTMLElement | undefined;

    // Focus the close button, which is the first control inside the dialog.
    firstFocusable?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        return;
      }

      if (e.key !== 'Tab') return;

      if (focusableElements.length === 0) {
        e.preventDefault();
        return;
      }

      if (!menu.contains(document.activeElement)) {
        e.preventDefault();
        firstFocusable?.focus();
      } else if (e.shiftKey && document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable?.focus();
      } else if (!e.shiftKey && document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      // Restore focus to the element that had it before the menu opened
      previouslyFocusedElement.current?.focus();
      previouslyFocusedElement.current = null;
    };
  }, [isOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const switchLanguage = useCallback(() => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
    const currentPath = location.pathname.replace(/^\/(fr|en)/, '');
    navigate(`/${newLang}${currentPath || ''}`, { replace: true });
  }, [i18n, navigate, location.pathname]);

  const handleHomeClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false);
    // Navigate to home page (current language)
    const currentPath = location.pathname.replace(/^\/(fr|en)/, '');
    if (currentPath) {
      // On a sub-page (e.g. project detail) — navigate to home
      navigate(`/${i18n.language}`, { state: { scrollTo: 'hero' } });
    } else {
      // On home page — scroll to top
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  }, [i18n.language, location.pathname, navigate, prefersReducedMotion]);

  const handleNavClick = useCallback((href: string) => {
    setIsOpen(false);
    const id = href.slice(1); // remove leading #
    const el = document.getElementById(id);
    if (el) {
      // Section exists on current page — scroll to it
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else {
      // Section not on this page (e.g. project detail) — navigate home and let
      // Layout scroll once the home sections have mounted.
      navigate(`/${i18n.language}`, { state: { scrollTo: id } });
    }
  }, [prefersReducedMotion, i18n.language, navigate]);

  const isActive = (href: string) => activeSection === href.slice(1);

  const navLinkClass = (href: string) =>
    `px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 whitespace-nowrap ${
      isActive(href) ? '' : 'hover:bg-[var(--color-surface-hover)]'
    }`;

  const navLinkStyle = (href: string): React.CSSProperties => ({
    color: isActive(href) ? 'var(--color-primary)' : 'var(--color-text-secondary)',
  });

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-4'
      }`}
      style={{
        backgroundColor: scrolled ? 'var(--color-overlay)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled
          ? '1px solid var(--color-border)'
          : '1px solid transparent',
      }}
    >
      {/* ── Desktop — Split / Centered-Logo Navigation ── */}
      <nav
        className="container-main hidden lg:grid items-center"
        style={{ gridTemplateColumns: '1fr auto 1fr' }}
        aria-label={t('a11y.main_navigation')}
      >
        {/* LEFT links */}
        <div className="flex items-center justify-end gap-0.5">
          {LEFT_NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
              className={navLinkClass(item.href)}
              style={navLinkStyle(item.href)}
              aria-current={isActive(item.href) ? 'location' : undefined}
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}
        </div>

        {/* CENTER — Full name logo */}
        <a
          href="#hero"
          onClick={handleHomeClick}
          className="flex items-center justify-center mx-6 group"
          aria-label={t('nav.home')}
        >
          <span
            className="text-base font-bold tracking-widest uppercase transition-colors duration-200 group-hover:text-[var(--color-primary)] select-none whitespace-nowrap"
            style={{ color: 'var(--color-text)', letterSpacing: '0.12em' }}
          >
            Mohammed
            <span style={{ color: 'var(--color-primary)' }}> · </span>
            El Fouissi
          </span>
        </a>

        {/* RIGHT links + controls */}
        <div className="flex items-center justify-start gap-0.5">
          {RIGHT_NAV_ITEMS.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
              className={navLinkClass(item.href)}
              style={navLinkStyle(item.href)}
              aria-current={isActive(item.href) ? 'location' : undefined}
            >
              {t(`nav.${item.key}`)}
            </a>
          ))}

          {/* Divider */}
          <span
            className="w-px h-5 mx-2 flex-shrink-0"
            style={{ backgroundColor: 'var(--color-border)' }}
            aria-hidden="true"
          />

          {/* Language toggle */}
          <button
            onClick={switchLanguage}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 hover:bg-[var(--color-surface-hover)]"
            style={{ color: 'var(--color-text-secondary)' }}
            aria-label={t('a11y.language_switch')}
            title={t('a11y.language_switch')}
          >
            <Globe size={15} />
            <span className="uppercase text-xs">{i18n.language === 'fr' ? 'EN' : 'FR'}</span>
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg transition-colors duration-200 hover:bg-[var(--color-surface-hover)]"
            style={{ color: 'var(--color-text-secondary)' }}
            aria-label={t('a11y.theme_toggle')}
            title={theme === 'dark' ? t('theme.light') : t('theme.dark')}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile / Tablet navigation bar ── */}
      <nav
        className="container-main flex lg:hidden items-center justify-between"
        aria-label={t('a11y.main_navigation')}
      >
        {/* Mobile logo */}
        <a
          href="#hero"
          onClick={handleHomeClick}
          className="group"
          aria-label={t('nav.home')}
        >
          <span
            className="text-sm font-bold tracking-wider uppercase transition-colors duration-200 group-hover:text-[var(--color-primary)]"
            style={{ color: 'var(--color-text)', letterSpacing: '0.08em' }}
          >
            M<span style={{ color: 'var(--color-primary)' }}>·</span>EF
          </span>
        </a>

        {/* Mobile controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={switchLanguage}
            className="flex items-center gap-1 px-2.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 hover:bg-[var(--color-surface-hover)]"
            style={{ color: 'var(--color-text-secondary)' }}
            aria-label={t('a11y.language_switch')}
          >
            <Globe size={15} />
            <span className="uppercase text-xs">{i18n.language === 'fr' ? 'EN' : 'FR'}</span>
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg transition-colors duration-200 hover:bg-[var(--color-surface-hover)]"
            style={{ color: 'var(--color-text-secondary)' }}
            aria-label={t('a11y.theme_toggle')}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg transition-colors duration-200 hover:bg-[var(--color-surface-hover)]"
            style={{ color: 'var(--color-text)' }}
            aria-label={isOpen ? t('a11y.menu_close') : t('a11y.menu_open')}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu overlay ──
          Portaled to <body>: the header's backdrop-filter (active once scrolled)
          makes it a containing block for fixed children, which would clip the
          menu to the header height. */}
      {createPortal(
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label={t('a11y.mobile_navigation')}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 top-[56px] z-40 overflow-y-auto"
            style={{ backgroundColor: 'var(--color-background)' }}
          >
            <div className="flex justify-end px-4 pt-4">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg transition-colors duration-200 hover:bg-[var(--color-surface-hover)]"
                style={{ color: 'var(--color-text)' }}
                aria-label={t('a11y.menu_close')}
              >
                <X size={20} />
              </button>
            </div>

            {/* Full name in mobile menu header */}
            <div
              className="border-b px-6 py-4"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <span
                className="block text-center text-sm font-bold tracking-widest uppercase"
                style={{ color: 'var(--color-text)', letterSpacing: '0.12em' }}
              >
                Mohammed El Fouissi
              </span>
            </div>

            <nav className="px-4 py-4 flex flex-col gap-1" aria-label={t('a11y.mobile_navigation')}>
              {ALL_NAV_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200"
                  style={{
                    color: isActive(item.href) ? 'var(--color-primary)' : 'var(--color-text)',
                    backgroundColor: isActive(item.href)
                      ? 'var(--color-primary-muted)'
                      : 'transparent',
                  }}
                  aria-current={isActive(item.href) ? 'location' : undefined}
                >
                  {t(`nav.${item.key}`)}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </header>
  );
}
