'use client';

import { useRef } from 'react';
import { useYearReviewAutoplay, YearReviewAutoplayIcon } from './YearReviewAutoplay';
import styles from './YearReview.module.css';

type Photo = { image: string; alt: string; caption: string };

export default function YearReviewHeroCarousel({ photos }: { photos: Photo[] }) {
  const { active, setActive, paused, playing, interactionProps, move, toggle } = useYearReviewAutoplay(photos.length, 5000);
  const touch = useRef<{ x: number; y: number } | null>(null);

  return <figure className={styles.heroPhoto} data-hero-carousel data-autoplay-interval="5000" {...interactionProps} role="region" aria-roledescription="carousel" aria-label="HXIL group and social photographs from 2026"
    onKeyDown={event => {
      if(event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }}>
    <div className={styles.heroPhotoViewport} data-hero-viewport
      onTouchStart={event => { const finger = event.touches[0]; touch.current = { x: finger.clientX, y: finger.clientY }; }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={event => {
        if (!touch.current) return;
        const finger = event.changedTouches[0];
        const dx = finger.clientX - touch.current.x, dy = finger.clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx < 0 ? 1 : -1);
      }}>
      {photos.map((photo, index) => <div className={styles.heroSlide} key={photo.image} data-hero-slide={index}
        data-caption={photo.caption} role="group" aria-roledescription="slide" aria-label={(index + 1) + ' of ' + photos.length} aria-hidden={index !== active}>
        <img src={photo.image} alt={photo.alt} fetchPriority={index === 0 ? 'high' : 'auto'} loading={index === 0 ? 'eager' : 'lazy'} draggable={false}/>
      </div>)}
      <button className={styles.heroPrev} data-hero-prev type="button" aria-label="Previous group photo" onClick={() => move(-1)}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 5-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      <button className={styles.heroNext} data-hero-next type="button" aria-label="Next group photo" onClick={() => move(1)}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
    </div>
    <figcaption className={styles.heroPhotoFooter}>
      <span className={styles.heroPhotoCaption} data-hero-caption aria-live={playing ? 'off' : 'polite'}>{photos[active].caption}</span>
      <div className={styles.heroPhotoControls}>
      <div className={styles.heroPhotoDots} role="group" aria-label="Select a group photo">
        {photos.map((photo,index) => <button key={photo.image} type="button" data-hero-dot={index} aria-label={'Show ' + photo.caption}
          aria-pressed={active === index} onClick={() => setActive(index)}><span aria-hidden="true"/></button>)}
      </div>
      <button className={styles.heroAutoplay} data-hero-autoplay type="button" data-autoplay-paused={paused}
        aria-label={paused ? 'Play group photo slideshow' : 'Pause group photo slideshow'} title={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={toggle}>
        <YearReviewAutoplayIcon/>
      </button>
      </div>
    </figcaption>
  </figure>;
}
