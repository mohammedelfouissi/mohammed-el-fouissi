import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ErrorBoundary from './ErrorBoundary';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: 'fr' },
  }),
}));

function Thrower(): never {
  throw new Error('test render failure');
}

describe('ErrorBoundary', () => {
  it('renders a recoverable fallback instead of a blank page', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    render(
      <ErrorBoundary resetKey="/fr">
        <Thrower />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('common.error_title')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /common.reload/i })).toBeInTheDocument();

    consoleError.mockRestore();
  });
});
