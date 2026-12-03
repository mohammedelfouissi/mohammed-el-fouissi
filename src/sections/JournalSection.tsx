import { useTranslation } from 'react-i18next';
import { FileText, Clock } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';

const ARTICLE_KEYS = [
  'vae', 'data_to_ml', 'rag',
  'predictive_maintenance', 'reliable_ai', 'model_evaluation',
] as const;

export default function JournalSection() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="journal">
      <SectionHeader
        title={t('journal.title')}
        subtitle={t('journal.subtitle')}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ARTICLE_KEYS.map((key) => (
          <article
            key={key}
            className="card p-6 relative overflow-hidden"
          >
            {/* Draft badge */}
            <div
              className="flex items-center gap-1.5 mb-4"
            >
              <Clock size={12} style={{ color: 'var(--color-text-secondary)' }} />
              <span
                className="text-xs mono"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {t('journal.draft_notice')}
              </span>
            </div>

            <div className="flex items-start gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  backgroundColor: 'var(--color-primary-muted)',
                  color: 'var(--color-primary)',
                }}
              >
                <FileText size={16} />
              </div>
              <div>
                <h3
                  className="text-sm font-semibold mb-2"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t(`journal.articles.${key}.title`)}
                </h3>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {t(`journal.articles.${key}.summary`)}
                </p>
              </div>
            </div>

            {/* Overlay for draft state */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'repeating-linear-gradient(45deg, transparent, transparent 10px, var(--color-surface) 10px, var(--color-surface) 11px)',
                opacity: 0.03,
              }}
            />
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
