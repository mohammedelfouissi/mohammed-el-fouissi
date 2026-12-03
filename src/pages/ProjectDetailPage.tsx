import { useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, GitBranch, Shield, CheckCircle2, AlertTriangle, Lightbulb } from 'lucide-react';
import NotFoundPage from '@/pages/NotFoundPage';
import { toStringArray } from '@/utils/i18n';
import {
  buildCanonical,
  DEFAULT_OG_IMAGE,
  getAlternateOgLocale,
  getOgLocale,
  isSupportedLanguage,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
} from '@/utils/seo';

const VALID_PROJECTS = [
  'agricultural-assistant',
  'predictive-maintenance',
  'text-to-sql',
  'ppe-detection',
  'car-price',
  'license-plate',
  'commercial-dashboard',
] as const;

export default function ProjectDetailPage() {
  const { slug, lang } = useParams<{ slug: string; lang: string }>();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const isValidProject =
    Boolean(slug) && VALID_PROJECTS.includes(slug as (typeof VALID_PROJECTS)[number]);

  // Scroll to top when a valid project page mounts.
  useEffect(() => {
    if (isValidProject) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [isValidProject]);

  if (!isValidProject || !slug) {
    return <NotFoundPage />;
  }

  const translationKey = slug.replace(/-/g, '_');
  const title = t(`projects.items.${translationKey}.title`);
  const category = t(`projects.items.${translationKey}.category`);
  const overview = t(`projects.items.${translationKey}.overview`);
  const problem = t(`projects.items.${translationKey}.problem`);
  const objectives = t(`projects.items.${translationKey}.objectives`);
  const architectureDetails = toStringArray(
    t(`projects.items.${translationKey}.architecture_details`, { returnObjects: true })
  );
  const technologiesList = toStringArray(
    t(`projects.items.${translationKey}.technologies_list`, { returnObjects: true })
  );
  const challengesText = t(`projects.items.${translationKey}.challenges_text`);
  const limitationsText = t(`projects.items.${translationKey}.limitations_text`);
  const improvementsText = t(`projects.items.${translationKey}.improvements_text`);
  const securityNote =
    slug === 'text-to-sql' && i18n.exists(`projects.items.${translationKey}.security_note`)
      ? t(`projects.items.${translationKey}.security_note`)
      : null;
  const language = isSupportedLanguage(i18n.language) ? i18n.language : 'fr';
  const projectPath = `/projects/${slug}`;
  const projectUrl = buildCanonical(language, projectPath);

  // Navigate back to the projects section, handling both same-page and direct visits.
  const handleBack = () => {
    const targetLang = lang || i18n.language;
    if ((location.state as { from?: string } | null)?.from === 'projects') {
      navigate(-1);
    } else {
      navigate(`/${targetLang}`, { state: { scrollTo: 'projects' } });
    }
  };

  return (
    <>
      <Helmet>
        <title>{title} — Mohammed El Fouissi</title>
        <meta name="description" content={overview} />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="Mohammed El Fouissi" />
        <meta property="og:title" content={`${title} — Mohammed El Fouissi`} />
        <meta property="og:description" content={overview} />
        <meta property="og:url" content={projectUrl} />
        <meta property="og:locale" content={getOgLocale(language)} />
        <meta property="og:locale:alternate" content={getAlternateOgLocale(language)} />
        <meta property="og:image" content={DEFAULT_OG_IMAGE} />
        <meta property="og:image:width" content={OG_IMAGE_WIDTH} />
        <meta property="og:image:height" content={OG_IMAGE_HEIGHT} />
        <meta property="og:image:alt" content={title} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${title} — Mohammed El Fouissi`} />
        <meta name="twitter:description" content={overview} />
        <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
      </Helmet>

      <article className="py-12 md:py-20">
        <div className="container-main max-w-4xl">
          {/* Back button */}
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-sm font-medium mb-8 transition-colors duration-200 hover:text-[var(--color-primary)]"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {t('projects.back_to_projects')}
          </button>

          {/* Header */}
          <div className="mb-12">
            <span className="badge mb-4">
              {category}
            </span>
            <h1
              className="text-display-sm md:text-display font-bold tracking-tight mb-4"
              style={{ color: 'var(--color-text)' }}
            >
              {title}
            </h1>
            <p
              className="text-lg leading-relaxed"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {overview}
            </p>
          </div>

          {/* Technologies used */}
          <div className="card p-6 mb-8">
            <h2
              className="text-sm font-semibold uppercase tracking-wider mb-3"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t('projects.technologies')}
            </h2>
            <div className="flex flex-wrap gap-2">
              {technologiesList.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-medium rounded-lg mono"
                  style={{
                    backgroundColor: 'var(--color-background)',
                    color: 'var(--color-primary)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Problem & Objectives */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={18} style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
                <h2 className="text-base font-semibold" style={{ color: 'var(--color-text)' }}>
                  {t('projects.problem')}
                </h2>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {problem}
              </p>
            </div>

            <div className="card p-6">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 size={18} style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
                <h2 className="text-base font-semibold" style={{ color: 'var(--color-text)' }}>
                  {t('projects.objectives')}
                </h2>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {objectives}
              </p>
            </div>
          </div>

          {/* Technical Architecture */}
          <div className="card p-6 md:p-8 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <GitBranch size={18} style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
              <h2 className="text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('projects.architecture')}
              </h2>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {architectureDetails.map((detail, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2.5 p-3 rounded-lg text-sm"
                  style={{
                    backgroundColor: 'var(--color-background)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: 'var(--color-primary)' }}
                    aria-hidden="true"
                  />
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          {/* Security note for Text-to-SQL */}
          {securityNote && (
            <div
              className="card p-6 mb-8 border-l-4"
              style={{ borderLeftColor: '#ef4444' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Shield size={18} className="text-red-500" aria-hidden="true" />
                <h2 className="text-base font-semibold" style={{ color: 'var(--color-text)' }}>
                  {i18n.language === 'fr'
                    ? 'Architecture de sécurité & contrôles'
                    : 'Security Architecture & Controls'}
                </h2>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {securityNote}
              </p>
            </div>
          )}

          {/* Challenges, Limitations, Improvements */}
          <div className="space-y-6">
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb size={16} style={{ color: 'var(--color-primary)' }} aria-hidden="true" />
                <h2 className="text-base font-semibold" style={{ color: 'var(--color-text)' }}>
                  {t('projects.challenges')}
                </h2>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {challengesText}
              </p>
            </div>

            <div className="card p-6">
              <h2 className="text-base font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                {t('projects.limitations')}
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {limitationsText}
              </p>
            </div>

            <div className="card p-6">
              <h2 className="text-base font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                {t('projects.improvements')}
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                {improvementsText}
              </p>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
