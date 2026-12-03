import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { toStringArray } from '@/utils/i18n';

const PROJECT_KEYS = [
  'agricultural_assistant',
  'predictive_maintenance',
  'text_to_sql',
  'ppe_detection',
  'car_price',
  'license_plate',
  'commercial_dashboard',
] as const;

const PROJECT_COLORS: Record<string, string> = {
  agricultural_assistant: '#4CAF50',
  predictive_maintenance: '#2196F3',
  text_to_sql: '#9C27B0',
  ppe_detection: '#FF9800',
  car_price: '#F44336',
  license_plate: '#00BCD4',
  commercial_dashboard: '#FF5722',
};

export default function ProjectsSection() {
  const { t, i18n } = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const projectPath = (key: string) =>
    `/${i18n.language}/projects/${key.replace(/_/g, '-')}`;

  return (
    <SectionWrapper id="projects">
      <SectionHeader
        title={t('projects.title')}
        subtitle={t('projects.subtitle')}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECT_KEYS.map((key, index) => (
          <Link
            key={key}
            to={projectPath(key)}
            state={{ from: 'projects' }}
            className="card group block overflow-hidden"
          >
            <motion.article
              className="h-full"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Top accent bar */}
              <div
                className="h-1 w-full"
                style={{ backgroundColor: PROJECT_COLORS[key] }}
                aria-hidden="true"
              />

              <div className="p-6">
                {/* Number and category */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="mono text-xs font-semibold"
                    style={{ color: 'var(--color-text-secondary)' }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: 'var(--color-primary-muted)',
                      color: 'var(--color-primary)',
                    }}
                  >
                    {t(`projects.items.${key}.category`)}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="text-lg font-semibold mb-3 group-hover:text-[var(--color-primary)] transition-colors duration-200"
                  style={{ color: 'var(--color-text)' }}
                >
                  {t(`projects.items.${key}.title`)}
                </h3>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {t(`projects.items.${key}.short_description`)}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {toStringArray(t(`projects.items.${key}.technologies_list`, { returnObjects: true })).map(
                    (tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-0.5 rounded-md mono"
                        style={{
                          backgroundColor: 'var(--color-background)',
                          color: 'var(--color-text-secondary)',
                          border: '1px solid var(--color-border)',
                        }}
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>

                {/* View details */}
                <span
                  className="inline-flex items-center gap-1.5 text-sm font-medium transition-all duration-200 group-hover:gap-2.5"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {t('projects.view_details')}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            </motion.article>
          </Link>
        ))}
      </div>
    </SectionWrapper>
  );
}
