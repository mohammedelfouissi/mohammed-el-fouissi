import { useTranslation } from 'react-i18next';
import { Beaker, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeader from '@/components/ui/SectionHeader';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const TOPIC_KEYS = [
  'deep_learning', 'vae', 'generative_ai', 'llm',
  'rag', 'mlops', 'distributed', 'optimization',
] as const;

export default function LabSection() {
  const { t } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionWrapper id="lab">
      <SectionHeader
        title={t('lab.title')}
        subtitle={t('lab.subtitle')}
      />

      {/* Disclaimer */}
      <div
        className="flex items-start gap-3 p-4 rounded-xl mb-8 text-sm"
        style={{
          backgroundColor: 'var(--color-primary-muted)',
          color: 'var(--color-text-secondary)',
          border: '1px solid var(--color-border)',
        }}
      >
        <AlertTriangle size={16} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--color-primary)' }} />
        <span>{t('lab.disclaimer')}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TOPIC_KEYS.map((key, index) => (
          <motion.div
            key={key}
            className="card p-5 group"
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
              style={{
                backgroundColor: 'var(--color-primary-muted)',
                color: 'var(--color-primary)',
              }}
            >
              <Beaker size={16} />
            </div>
            <h3
              className="text-sm font-semibold mb-1.5"
              style={{ color: 'var(--color-text)' }}
            >
              {t(`lab.topics.${key}.title`)}
            </h3>
            <p
              className="text-xs leading-relaxed"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t(`lab.topics.${key}.description`)}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
