import { useTranslation } from 'react-i18next';

export default function LoadingSpinner() {
  const { t } = useTranslation();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ backgroundColor: 'var(--color-background)' }}
      role="status"
      aria-label={t('common.loading')}
    >
      <div className="flex flex-col items-center gap-6">
        {/* Animated logo mark */}
        <div className="relative w-12 h-12">
          <div
            className="absolute inset-0 rounded-xl animate-pulse"
            style={{ backgroundColor: 'var(--color-primary-muted)' }}
          />
          <div
            className="absolute inset-0 rounded-xl border-2 animate-spin"
            style={{
              borderColor: 'var(--color-primary)',
              borderTopColor: 'transparent',
              borderRightColor: 'transparent',
            }}
          />
        </div>

        <div className="flex flex-col items-center gap-2">
          <span
            className="text-sm font-medium"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {t('common.loading')}
          </span>
          <div className="flex gap-1">
            <span
              className="w-1.5 h-1.5 rounded-full animate-bounce"
              style={{ backgroundColor: 'var(--color-primary)', animationDelay: '0ms' }}
            />
            <span
              className="w-1.5 h-1.5 rounded-full animate-bounce"
              style={{ backgroundColor: 'var(--color-primary)', animationDelay: '150ms' }}
            />
            <span
              className="w-1.5 h-1.5 rounded-full animate-bounce"
              style={{ backgroundColor: 'var(--color-primary)', animationDelay: '300ms' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}