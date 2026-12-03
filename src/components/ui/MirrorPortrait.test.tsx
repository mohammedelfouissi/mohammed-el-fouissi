import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MirrorPortrait from './MirrorPortrait';

const props = {
  alt: 'Portrait de Mohammed',
  toggleLabel: 'Révéler le reflet',
};

describe('MirrorPortrait', () => {
  it('exposes the portrait and the reveal state accessibly', () => {
    render(<MirrorPortrait {...props} />);

    expect(screen.getByAltText(props.alt)).toBeInTheDocument();
    const button = screen.getByRole('button', { name: props.toggleLabel });
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('reveals on mouse enter and restores on mouse leave', () => {
    render(<MirrorPortrait {...props} />);
    const button = screen.getByRole('button', { name: props.toggleLabel });

    fireEvent.pointerEnter(button, { pointerType: 'mouse' });
    expect(button).toHaveAttribute('aria-pressed', 'true');

    fireEvent.pointerLeave(button, { pointerType: 'mouse' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('toggles on keyboard activation and resets on blur', () => {
    render(<MirrorPortrait {...props} />);
    const button = screen.getByRole('button', { name: props.toggleLabel });

    fireEvent.click(button, { detail: 0 });
    expect(button).toHaveAttribute('aria-pressed', 'true');

    fireEvent.blur(button);
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });
});
