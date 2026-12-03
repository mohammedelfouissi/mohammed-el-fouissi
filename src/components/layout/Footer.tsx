import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Linkedin, ArrowUp, Globe, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  const switchLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
    const currentPath = location.pathname.replace(/^\/(fr|en)/, '');
    navigate(`/${newLang}${currentPath || ''}`, { replace: true });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const navItems = [
    'home', 'about', 'experience', 'skills',
    'projects', 'lab', 'journal', 'education', 'contact',
  ];

  const handleNavClick = (item: string, e: React.MouseEvent) => {
    e.preventDefault();
    const id = item === 'home' ? 'hero' : item;
    const target = document.getElementById(id);
    if (target) {
      // Section exists on current page — scroll to it
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    } else {
      // Section not on this page (e.g. project detail) — navigate to home with hash
      navigate(`/${i18n.language}`, { state: { scrollTo: id } });
    }
  };

  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="container-main py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">

          {/* Brand */}
          <div>
            <h3
              className="text-xl font-bold mb-2"
              style={{ color: 'var(--color-text)' }}
            >
              Mohammed El Fouissi
            </h3>
            <p
              className="text-sm mb-4"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t('footer.role')}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="mailto:elfouissimohammed@gmail.com"
                className="p-2 rounded-lg transition-colors duration-200 hover:bg-[var(--color-primary-muted)]"
                style={{ color: 'var(--color-text-secondary)' }}
                aria-label="Email — elfouissimohammed@gmail.com"
              >
                <Mail size={18} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/mohammed-el-fouissi"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg transition-colors duration-200 hover:bg-[var(--color-primary-muted)]"
                style={{ color: 'var(--color-text-secondary)' }}
                aria-label={`LinkedIn (${t('a11y.external_link')})`}
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-wider mb-4"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t('footer.navigation')}
            </h4>
            <ul className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item === 'home' ? 'hero' : item}`}
                    className="text-sm transition-colors duration-200 hover:text-[var(--color-primary)]"
                    style={{ color: 'var(--color-text-secondary)' }}
                    onClick={(e) => handleNavClick(item, e)}
                  >
                    {t(`nav.${item}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Controls */}
          <div>
            <h4
              className="text-sm font-semibold uppercase tracking-wider mb-4"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t('language.label')} &amp; {t('theme.toggle')}
            </h4>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={switchLanguage}
                className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg transition-colors duration-200 w-fit hover:bg-[var(--color-primary-muted)] hover:text-[var(--color-primary)]"
                style={{
                  color: 'var(--color-text-secondary)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <Globe size={16} aria-hidden="true" />
                {i18n.language === 'fr' ? 'English' : 'Français'}
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg transition-colors duration-200 w-fit hover:bg-[var(--color-primary-muted)] hover:text-[var(--color-primary)]"
                style={{
                  color: 'var(--color-text-secondary)',
                  border: '1px solid var(--color-border)',
                }}
              >
                {theme === 'dark'
                  ? <Sun size={16} aria-hidden="true" />
                  : <Moon size={16} aria-hidden="true" />}
                {theme === 'dark' ? t('theme.light') : t('theme.dark')}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
            © {currentYear} Mohammed El Fouissi. {t('footer.rights')}
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
              {t('footer.built_with')}
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg transition-colors duration-200 hover:bg-[var(--color-primary-muted)]"
              style={{ color: 'var(--color-text-secondary)' }}
              aria-label={t('a11y.scroll_to_top')}
            >
              <ArrowUp size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
