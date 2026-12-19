'use client';

import { useEffect, useState, type HTMLAttributes } from 'react';

/** Independent, reset-on-navigation autoplay with interaction and tab-visibility pauses. */
export function useYearReviewAutoplay(length: number, interval: number) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reduced = () => { if (media.matches) setPaused(true); };
    const visibility = () => setPageHidden(document.hidden);
    reduced();
    visibility();
    media.addEventListener('change', reduced);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      media.removeEventListener('change', reduced);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  const playing = length > 1 && !paused && !hovered && !focused && !touching && !pageHidden;

  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(() => setActive(i => (i + 1) % length), interval);
    return () => window.clearTimeout(timeout);
  }, [active, interval, length, playing]);

  const interactionProps: HTMLAttributes<HTMLElement> = {
    onPointerEnter: event => { if (event.pointerType !== 'touch') setHovered(true); },
    onPointerLeave: () => setHovered(false),
    onFocus: () => setFocused(true),
    onBlur: event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); },
    onTouchStart: () => setTouching(true),
    onTouchEnd: () => setTouching(false),
    onTouchCancel: () => setTouching(false),
  };

  return {
    active, setActive, paused, playing, interactionProps,
    move: (delta: number) => setActive(i => (i + delta + length) % length),
    toggle: () => setPaused(value => !value),
  };
}

export function YearReviewAutoplayIcon() {
  return <>
    <svg data-autoplay-icon="pause" aria-hidden="true" viewBox="0 0 20 20" fill="currentColor"><rect x="5" y="4" width="3.5" height="12" rx="1"/><rect x="11.5" y="4" width="3.5" height="12" rx="1"/></svg>
    <svg data-autoplay-icon="play" aria-hidden="true" viewBox="0 0 20 20" fill="currentColor"><path d="M6 3.8a.9.9 0 0 1 1.4-.7l9 6.2a.9.9 0 0 1 0 1.5l-9 6.1a.9.9 0 0 1-1.4-.7z"/></svg>
  </>;
}
