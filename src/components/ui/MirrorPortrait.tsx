import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent, PointerEvent } from 'react';
import portraitImage from '@/assets/image.jpeg';
import portraitWebp from '@/assets/image.webp';
import horrorImage from '@/assets/back.png';
import horrorWebp from '@/assets/back.webp';

interface MirrorPortraitProps {
  /** Accessible description of the real portrait. */
  alt: string;
  /** Accessible name for the reveal / restore action. */
  toggleLabel: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Portrait framed like a mirror. Hovering (desktop) or tapping (touch)
 * lets a second, darker reflection bleed through the glass.
 */
export default function MirrorPortrait({
  alt,
  toggleLabel,
  className = '',
  style,
}: MirrorPortraitProps) {
  const [isAwake, setIsAwake] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const rootRef = useRef<HTMLButtonElement>(null);
  const lastPointerType = useRef<string>('mouse');

  useEffect(() => {
    const element = rootRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin: '120px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    lastPointerType.current = event.pointerType || 'mouse';
  };

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.pointerType || event.pointerType === 'mouse') {
      setIsAwake(true);
    }
  };

  const handlePointerLeave = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.pointerType || event.pointerType === 'mouse') {
      setIsAwake(false);
    }
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    // Keyboard activation (Enter / Space) reports detail === 0.
    const fromKeyboard = event.detail === 0;
    if (!fromKeyboard && lastPointerType.current === 'mouse') {
      return;
    }
    setIsAwake((awake) => !awake);
  };

  const handleBlur = () => {
    setIsAwake(false);
  };

  const rootStyle = {
    ...style,
    '--mirror-horror': `image-set(url("${horrorWebp}") type("image/webp"), url("${horrorImage}") type("image/png"))`,
  } as CSSProperties;

  return (
    <button
      ref={rootRef}
      type="button"
      aria-label={toggleLabel}
      aria-pressed={isAwake}
      onPointerDown={handlePointerDown}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      onBlur={handleBlur}
      className={`mirror-portrait${isAwake ? ' is-awake' : ''}${isVisible ? '' : ' is-paused'} ${className}`.trim()}
      style={rootStyle}
    >
      <picture className="mirror-portrait__picture">
        <source srcSet={portraitWebp} type="image/webp" />
        <img
          src={portraitImage}
          alt={alt}
          className="mirror-portrait__base"
          loading="eager"
          decoding="async"
          {...({ fetchpriority: 'high' } as Record<string, string>)}
          width={640}
          height={640}
          draggable={false}
        />
      </picture>

      <span className="mirror-portrait__entity" aria-hidden="true">
        <picture className="mirror-portrait__picture">
          <source srcSet={horrorWebp} type="image/webp" />
          <img
            src={horrorImage}
            alt=""
            className="mirror-portrait__entity-img"
            loading="lazy"
            decoding="async"
            {...({ fetchpriority: 'low' } as Record<string, string>)}
            width={500}
            height={500}
            draggable={false}
          />
        </picture>
      </span>

      <span className="mirror-portrait__flicker" aria-hidden="true" />
      <span className="mirror-portrait__rgb mirror-portrait__rgb--red" aria-hidden="true" />
      <span className="mirror-portrait__rgb mirror-portrait__rgb--cyan" aria-hidden="true" />
      <span className="mirror-portrait__slice mirror-portrait__slice--upper" aria-hidden="true" />
      <span className="mirror-portrait__slice mirror-portrait__slice--lower" aria-hidden="true" />
      <span className="mirror-portrait__shadow" aria-hidden="true" />
      <span className="mirror-portrait__scanlines" aria-hidden="true" />
      <span className="mirror-portrait__sheen" aria-hidden="true" />
    </button>
  );
}
