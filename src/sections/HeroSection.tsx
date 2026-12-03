import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowDown, Mail, MapPin, Sparkles } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import NeuralNetworkViz from '@/components/diagrams/NeuralNetworkViz';
import CVDownloadButton from '@/components/ui/CVDownloadButton';
import MirrorPortrait from '@/components/ui/MirrorPortrait';

export default function HeroSection() {
  const { t, i18n } = useTranslation();
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.15 },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? {} : { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background visualization */}
      <div className="absolute inset-0 z-0">
        <NeuralNetworkViz />
      </div>

      <div className="container-main relative z-10 pt-8 pb-16 md:pt-12 md:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 lg:gap-16">

          {/* ── Text content ── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl lg:max-w-xl"
          >
            {/* Status badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="badge">
                <Sparkles size={12} className="mr-1.5" />
                {t('hero.status')}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-display-sm sm:text-display md:text-display-lg font-bold tracking-tight mb-6"
              style={{ color: 'var(--color-text)' }}
            >
              {t('hero.headline').split('\n').map((line, i, lines) => (
                <span key={i}>
                  {i === 0 && line}
                  {i === 1 && (
                    <span style={{ color: 'var(--color-primary)' }}>{line}</span>
                  )}
                  {i < lines.length - 1 && <br />}
                </span>
              ))}
            </motion.h1>

            {/* Name and role */}
            <motion.div variants={itemVariants} className="mb-6">
              <p className="text-xl md:text-2xl font-semibold mb-1" style={{ color: 'var(--color-text)' }}>
                {t('hero.name')}
              </p>
              <p className="mono text-sm" style={{ color: 'var(--color-primary)' }}>
                {t('hero.role')}
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg max-w-2xl mb-4 leading-relaxed"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {t('hero.description')}
            </motion.p>

            {/* Location */}
            <motion.div variants={itemVariants} className="flex items-center gap-2 mb-8">
              <MapPin size={16} style={{ color: 'var(--color-text-secondary)' }} />
              <span className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
                {t('hero.location')}
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                  });
                }}
                className="btn-primary"
              >
                {t('hero.cta.projects')}
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                  });
                }}
                className="btn-secondary"
              >
                <Mail size={16} />
                {t('hero.cta.contact')}
              </a>

              {/* CV download with integrated language picker */}
              <CVDownloadButton variant="horizontal" size="md" />
            </motion.div>
          </motion.div>

          {/* ── Portrait — Carré avec grille de points ── */}
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
            className="flex-shrink-0 flex justify-center pb-5 lg:justify-end lg:self-start lg:mt-10 lg:pb-0"
          >
            <div className="relative">
              {/* Grille de points décorative — décalée en bas à droite */}
              <div
                className="absolute -bottom-4 -right-4 w-full h-full z-0"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, var(--color-primary) 1.5px, transparent 1.5px)',
                  backgroundSize: '14px 14px',
                  opacity: 0.35,
                }}
              />

              {/* Cadre photo — miroir cinématographique */}
              <MirrorPortrait
                alt={
                  i18n.language === 'fr'
                    ? 'Portrait de Mohammed El Fouissi, étudiant en Intelligence Artificielle'
                    : 'Portrait of Mohammed El Fouissi, Artificial Intelligence student'
                }
                toggleLabel={
                  i18n.language === 'fr'
                    ? 'Révéler ou masquer le reflet caché du portrait'
                    : 'Reveal or hide the portrait’s hidden reflection'
                }
                className="relative z-10 w-64 h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden"
                style={{
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-lg)',
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#about')?.scrollIntoView({
              behavior: prefersReducedMotion ? 'auto' : 'smooth',
            });
          }}
          className="flex flex-col items-center gap-2"
          style={{ color: 'var(--color-text-secondary)' }}
          aria-label={t('common.scroll_down')}
        >
          <span className="text-xs mono">{t('common.scroll_down')}</span>
          <ArrowDown size={16} />
        </a>
      </motion.div>
    </section>
  );
}