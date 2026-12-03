import { useTranslation } from 'react-i18next';
import { Briefcase, Calendar } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import { toStringArray } from '@/utils/i18n';

const POSITIONS = ['ighanimen', 'mdez'] as const;

export default function ExperienceSection() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="experience">
      <SectionHeader
        title={t('experience.title')}
        subtitle={t('experience.subtitle')}
      />

      <div className="relative">
        {/* Timeline line */}
        <div
          className="absolute left-4 md:left-8 top-0 bottom-0 w-px"
          style={{ backgroundColor: 'var(--color-border)' }}
        />

        <div className="space-y-8">
          {POSITIONS.map((key, index) => (
            <div key={key} className="relative pl-12 md:pl-20">
              {/* Timeline dot */}
              <div
                className="absolute left-2.5 md:left-[26px] top-6 w-3 h-3 rounded-full border-2"
                style={{
                  borderColor: 'var(--color-primary)',
                  backgroundColor: index === 0 ? 'var(--color-primary)' : 'var(--color-background)',
                }}
              />

              <div className="card p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                  <div>
                    <h3
                      className="text-lg font-semibold"
                      style={{ color: 'var(--color-text)' }}
                    >
                      {t(`experience.positions.${key}.title`)}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Briefcase size={14} style={{ color: 'var(--color-primary)' }} />
                      <span
                        className="text-sm font-medium"
                        style={{ color: 'var(--color-primary)' }}
                      >
                        {t(`experience.positions.${key}.company`)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} style={{ color: 'var(--color-text-secondary)' }} />
                    <span
                      className="mono text-xs"
                      style={{ color: 'var(--color-text-secondary)' }}
                    >
                      {t(`experience.positions.${key}.period`)}
                    </span>
                  </div>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-2 mb-4">
                  {toStringArray(t(`experience.positions.${key}.responsibilities`, { returnObjects: true })).map(
                    (responsibility, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm"
                        style={{ color: 'var(--color-text-secondary)' }}
                      >
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: 'var(--color-primary)' }}
                        />
                        {responsibility}
                      </li>
                    )
                  )}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {toStringArray(t(`experience.positions.${key}.technologies`, { returnObjects: true })).map(
                    (tech) => (
                      <span
                        key={tech}
                        className="badge text-xs"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
