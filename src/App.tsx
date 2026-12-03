import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import Layout from '@/components/layout/Layout';
import HomePage from '@/pages/HomePage';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import ErrorBoundary from '@/components/ErrorBoundary';
import {
  buildCanonical,
  DEFAULT_OG_IMAGE,
  getAlternateLinks,
  getAlternateOgLocale,
  getOgLocale,
  isSupportedLanguage,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  stripLanguagePrefix,
} from '@/utils/seo';

const ProjectDetailPage = lazy(() => import('@/pages/ProjectDetailPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

function App() {
  const { i18n, t } = useTranslation();
  const location = useLocation();

  // Sync language from URL path
  useEffect(() => {
    const pathLang = location.pathname.split('/')[1];
    if ((pathLang === 'fr' || pathLang === 'en') && pathLang !== i18n.language) {
      i18n.changeLanguage(pathLang);
    }
  }, [location.pathname, i18n]);

  // Update document lang attribute
  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const language = isSupportedLanguage(i18n.language) ? i18n.language : 'fr';
  const pathWithoutLanguage = stripLanguagePrefix(location.pathname);
  const isHome = pathWithoutLanguage === '/';
  const canonical = buildCanonical(language, pathWithoutLanguage);
  const alternateLinks = getAlternateLinks(pathWithoutLanguage);
  const homeTitle = t('seo.home.title');
  const homeDescription = t('seo.home.description');

  return (
    <>
      <Helmet>
        <html lang={language} />
        <link rel="canonical" href={canonical} />
        {alternateLinks.map((alternate) => (
          <link
            key={alternate.hreflang}
            rel="alternate"
            hrefLang={alternate.hreflang}
            href={alternate.href}
          />
        ))}

        {isHome && (
          <>
            <title>{homeTitle}</title>
            <meta name="description" content={homeDescription} />
            <meta name="robots" content="index, follow" />
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="Mohammed El Fouissi" />
            <meta property="og:title" content={homeTitle} />
            <meta property="og:description" content={homeDescription} />
            <meta property="og:url" content={canonical} />
            <meta property="og:locale" content={getOgLocale(language)} />
            <meta property="og:locale:alternate" content={getAlternateOgLocale(language)} />
            <meta property="og:image" content={DEFAULT_OG_IMAGE} />
            <meta property="og:image:width" content={OG_IMAGE_WIDTH} />
            <meta property="og:image:height" content={OG_IMAGE_HEIGHT} />
            <meta
              property="og:image:alt"
              content={t('hero.name') + ' — ' + t('hero.role')}
            />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={homeTitle} />
            <meta name="twitter:description" content={homeDescription} />
            <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
          </>
        )}
      </Helmet>

      <ErrorBoundary resetKey={location.pathname}>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            {/* Redirect root to default language */}
            <Route path="/" element={<Navigate to={`/${language}`} replace />} />

            {/* Language-prefixed routes */}
            <Route path="/:lang" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="projects/:slug" element={<ProjectDetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </>
  );
}

export default App;
