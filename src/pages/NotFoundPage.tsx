import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Home } from 'lucide-react';

export default function NotFoundPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>{t('common.not_found')} — Mohammed El Fouissi</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <p
            className="mono text-6xl font-bold mb-4"
            style={{ color: 'var(--color-primary)' }}
          >
            404
          </p>
          <h1
            className="text-2xl font-bold mb-2"
            style={{ color: 'var(--color-text)' }}
          >
            {t('common.not_found')}
          </h1>
          <p
            className="text-sm mb-8"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {t('common.not_found_description')}
          </p>
          <button
            type="button"
            onClick={() => navigate(`/${i18n.language}`, { replace: true })}
            className="btn-primary"
          >
            <Home size={16} />
            {t('common.go_home')}
          </button>
        </div>
      </div>
    </>
  );
}
