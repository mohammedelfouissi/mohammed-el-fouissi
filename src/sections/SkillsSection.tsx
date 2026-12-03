import { useTranslation } from 'react-i18next';
import { Code, Database, Brain, Cpu, Eye, Sparkles, Rocket } from 'lucide-react';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import { toStringArray } from '@/utils/i18n';

const CATEGORIES = [
  { key: 'programming', icon: Code },
  { key: 'data_science', icon: Database },
  { key: 'machine_learning', icon: Brain },
  { key: 'deep_learning', icon: Cpu },
  { key: 'computer_vision', icon: Eye },
  { key: 'generative_ai', icon: Sparkles },
  { key: 'devops', icon: Rocket },
] as const;

export default function SkillsSection() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="skills">
      <SectionHeader
        title={t('skills.title')}
        subtitle={t('skills.subtitle')}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map(({ key, icon: Icon }) => (
          <div key={key} className="card p-6">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--color-primary-muted)',
                  color: 'var(--color-primary)',
                }}
              >
                <Icon size={18} />
              </div>
              <h3
                className="text-base font-semibold"
                style={{ color: 'var(--color-text)' }}
              >
                {t(`skills.categories.${key}.title`)}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {toStringArray(t(`skills.categories.${key}.skills`, { returnObjects: true })).map(
                (skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-200"
                    style={{
                      backgroundColor: 'var(--color-background)',
                      color: 'var(--color-text-secondary)',
                      border: '1px solid var(--color-border)',
                    }}
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
