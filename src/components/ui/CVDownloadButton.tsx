import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download } from 'lucide-react';
import cvFileFR from '@/assets/CV_Mohammed_El_Fouissi_FR.pdf';
import cvFileEN from '@/assets/CV_Mohammed_El_Fouissi_EN.pdf';

interface CVDownloadButtonProps {
  variant?: 'horizontal' | 'vertical';
  size?: 'sm' | 'md';
}

export default function CVDownloadButton({ variant = 'horizontal', size = 'md' }: CVDownloadButtonProps) {
  const { i18n } = useTranslation();
  const defaultCvLang: 'FR' | 'EN' = i18n.language.startsWith('en') ? 'EN' : 'FR';
  const [cvLang, setCvLang] = useState<'FR' | 'EN'>(defaultCvLang);

  useEffect(() => {
    setCvLang(i18n.language.startsWith('en') ? 'EN' : 'FR');
  }, [i18n.language]);
  const cvFile = cvLang === 'FR' ? cvFileFR : cvFileEN;
  const cvFileName = cvLang === 'FR' ? 'CV_Mohammed_El_Fouissi_FR.pdf' : 'CV_Mohammed_El_Fouissi_EN.pdf';

  const padX = size === 'sm' ? 'px-3' : 'px-6';
  const padY = size === 'sm' ? 'py-2' : 'py-3';
  const fontSize = size === 'sm' ? 'text-sm' : 'text-base';
  const iconSize = size === 'sm' ? 14 : 16;

  const downloadLabel = i18n.language === 'fr' ? 'Télécharger le CV' : 'Download CV';

  if (variant === 'vertical') {
    return (
      <div className="flex flex-col items-center gap-3 w-full">
        <a
          href={cvFile}
          download={cvFileName}
          className={`btn-secondary w-full ${padX} ${padY} ${fontSize} justify-center inline-flex items-center gap-2`}
          aria-label={`${downloadLabel} (${cvLang})`}
        >
          <Download size={iconSize} />
          {downloadLabel} ({cvLang})
        </a>
        <div
          className="inline-flex items-center rounded-xl p-1"
          style={{
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
          }}
          role="group"
          aria-label={
            i18n.language === 'fr' ? 'Choisir la langue du CV' : 'Choose CV language'
          }
        >
          <button
            type="button"
            onClick={() => setCvLang('FR')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
              cvLang === 'FR' ? '' : 'opacity-50 hover:opacity-80'
            }`}
            style={{
              backgroundColor: cvLang === 'FR' ? 'var(--color-primary)' : 'transparent',
              color: cvLang === 'FR' ? 'var(--color-background)' : 'var(--color-text-secondary)',
            }}
            aria-pressed={cvLang === 'FR'}
          >
            🇫🇷 Français
          </button>
          <button
            type="button"
            onClick={() => setCvLang('EN')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
              cvLang === 'EN' ? '' : 'opacity-50 hover:opacity-80'
            }`}
            style={{
              backgroundColor: cvLang === 'EN' ? 'var(--color-primary)' : 'transparent',
              color: cvLang === 'EN' ? 'var(--color-background)' : 'var(--color-text-secondary)',
            }}
            aria-pressed={cvLang === 'EN'}
          >
            🇬🇧 English
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <a
        href={cvFile}
        download={cvFileName}
        className={`btn-secondary ${padX} ${padY} ${fontSize} inline-flex items-center gap-2`}
        aria-label={`${downloadLabel} (${cvLang})`}
      >
        <Download size={iconSize} />
        {downloadLabel} ({cvLang})
      </a>
      <div
        className="inline-flex items-center rounded-xl p-1"
        style={{
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
        }}
        role="group"
        aria-label={
          i18n.language === 'fr' ? 'Choisir la langue du CV' : 'Choose CV language'
        }
      >
        <button
          type="button"
          onClick={() => setCvLang('FR')}
          className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
            cvLang === 'FR' ? '' : 'opacity-50 hover:opacity-80'
          }`}
          style={{
            backgroundColor: cvLang === 'FR' ? 'var(--color-primary)' : 'transparent',
            color: cvLang === 'FR' ? 'var(--color-background)' : 'var(--color-text-secondary)',
          }}
          aria-pressed={cvLang === 'FR'}
        >
          🇫🇷 FR
        </button>
        <button
          type="button"
          onClick={() => setCvLang('EN')}
          className={`px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
            cvLang === 'EN' ? '' : 'opacity-50 hover:opacity-80'
          }`}
          style={{
            backgroundColor: cvLang === 'EN' ? 'var(--color-primary)' : 'transparent',
            color: cvLang === 'EN' ? 'var(--color-background)' : 'var(--color-text-secondary)',
          }}
          aria-pressed={cvLang === 'EN'}
        >
          🇬🇧 EN
        </button>
      </div>
    </div>
  );
}