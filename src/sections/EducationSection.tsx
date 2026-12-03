import { useTranslation } from 'react-i18next';
import { GraduationCap, Calendar } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';

const DEGREE_KEYS = ['master', 'licence', 'fullstack', 'maintenance'] as const;

// Formations à désaccentuer (formations techniques antérieures)
const SECONDARY_DEGREES = new Set(['fullstack', 'maintenance']);

export default function EducationSection() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="education">
      <SectionHeader
        title={t('education.title')}
        subtitle={t('education.subtitle')}
      />

      <div className="relative">
        {/* Timeline line */}
        <div
          className="absolute left-4 md:left-8 top-0 bottom-0 w-px"
          style={{ backgroundColor: 'var(--color-border)' }}
        />

        <div className="space-y-6">
          {DEGREE_KEYS.map((key, index) => {
            const isSecondary = SECONDARY_DEGREES.has(key);
            return (
              <div key={key} className="relative pl-12 md:pl-20">
                {/* Timeline dot */}
                <div
                  className="absolute left-2.5 md:left-[26px] top-6 w-3 h-3 rounded-full border-2"
                  style={{
                    borderColor: isSecondary ? 'var(--color-border-hover)' : 'var(--color-primary)',
                    backgroundColor: index === 0 ? 'var(--color-primary)' : 'var(--color-background)',
                  }}
                />

                <div className="card p-6">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: isSecondary ? 'var(--color-surface-hover)' : 'var(--color-primary-muted)',
                          color: isSecondary ? 'var(--color-text-secondary)' : 'var(--color-primary)',
                        }}
                      >
                        <GraduationCap size={18} />
                      </div>
                      <div>
                        <h3
                          className={`font-semibold ${isSecondary ? 'text-base' : 'text-lg'}`}
                          style={{ color: isSecondary ? 'var(--color-text-secondary)' : 'var(--color-text)' }}
                        >
                          {t(`education.degrees.${key}.title`)}
                        </h3>
                        <p
                          className="text-sm mt-0.5"
                          style={{ color: 'var(--color-text-secondary)' }}
                        >
                          {t(`education.degrees.${key}.institution`)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <Calendar size={14} style={{ color: 'var(--color-text-secondary)' }} />
                      <span
                        className="mono text-xs whitespace-nowrap"
                        style={{
                          color: index === 0 ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                        }}
                      >
                        {t(`education.degrees.${key}.period`)}
                      </span>
                    </div>
                  </div>
                  <p
                    className="text-sm ml-12"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {t(`education.degrees.${key}.description`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
