import { useTranslation } from 'react-i18next';
import { Brain, Lightbulb, Settings, BookOpen } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';

const PRINCIPLES = [
  { key: 'analytical', icon: Brain },
  { key: 'problem_solving', icon: Lightbulb },
  { key: 'discipline', icon: Settings },
  { key: 'learning', icon: BookOpen },
];

export default function AboutSection() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="about">
      <SectionHeader
        title={t('about.title')}
        subtitle={t('about.subtitle')}
      />

      {/* Philosophy quote */}
      <div
        className="mb-12 p-6 md:p-8 rounded-2xl border-l-4"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-primary)',
        }}
      >
        <blockquote
          className="text-lg md:text-xl italic leading-relaxed"
          style={{ color: 'var(--color-text)' }}
        >
          &ldquo;{t('about.philosophy')}&rdquo;
        </blockquote>
      </div>

      {/* Description */}
      <p
        className="text-base md:text-lg leading-relaxed max-w-3xl mb-12"
        style={{ color: 'var(--color-text-secondary)' }}
      >
        {t('about.description')}
      </p>

      {/* Principles grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRINCIPLES.map(({ key, icon: Icon }) => (
          <div
            key={key}
            className="card p-6 group"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-colors duration-200"
              style={{
                backgroundColor: 'var(--color-primary-muted)',
                color: 'var(--color-primary)',
              }}
            >
              <Icon size={20} />
            </div>
            <h3
              className="text-base font-semibold mb-2"
              style={{ color: 'var(--color-text)' }}
            >
              {t(`about.principles.${key}.title`)}
            </h3>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t(`about.principles.${key}.description`)}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
