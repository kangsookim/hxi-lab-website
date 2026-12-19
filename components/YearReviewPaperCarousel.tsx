'use client';

import { useRef } from 'react';
import { useYearReviewAutoplay, YearReviewAutoplayIcon } from './YearReviewAutoplay';
import styles from './YearReview.module.css';

type Paper = { title: string; label: string; doi: string; image: string };

export default function YearReviewPaperCarousel({ papers, title }: { papers: Paper[]; title: string }) {
  const { active, setActive, paused, playing, interactionProps, move, toggle } = useYearReviewAutoplay(papers.length, 7000);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const lastSwipe = useRef(0);

  return <div className={styles.paperCarousel} data-paper-carousel data-autoplay-interval="7000" {...interactionProps} role="region" aria-roledescription="carousel" aria-label={title + ' related publications'}
    onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }}>
    <div className={styles.carouselViewport} data-paper-viewport
      onTouchStart={event => { const finger = event.touches[0]; touch.current = { x: finger.clientX, y: finger.clientY }; }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={event => {
        if (!touch.current) return;
        const finger = event.changedTouches[0];
        const dx = finger.clientX - touch.current.x, dy = finger.clientY - touch.current.y;
        touch.current = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          lastSwipe.current = Date.now();
          move(dx < 0 ? 1 : -1);
        }
      }}
      onClickCapture={event => {
        if (Date.now() - lastSwipe.current < 500 && event.target instanceof Element && event.target.closest('a')) { event.preventDefault(); event.stopPropagation(); }
      }}>
      {papers.map((paper, index) => <figure key={paper.doi} className={styles.carouselSlide} data-paper-slide={index}
        role="group" aria-roledescription="slide" aria-label={(index + 1) + ' of ' + papers.length} aria-hidden={active !== index}>
        <a className={styles.carouselImageLink} href={paper.doi} target="_blank" rel="noopener noreferrer"
          aria-label={'Read ' + paper.title} tabIndex={active === index ? undefined : -1}>
          <img src={paper.image} alt={'Research figure from ' + paper.title} loading="lazy" draggable={false}/>
          <div className={styles.carouselCaption}>
            <span>{paper.label}</span>
            <strong>{paper.title} <span aria-hidden="true">↗</span></strong>
          </div>
        </a>
      </figure>)}
      <button className={styles.carouselPrev} data-paper-prev type="button" aria-label="Previous publication" onClick={() => move(-1)}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 5-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      <button className={styles.carouselNext} data-paper-next type="button" aria-label="Next publication" onClick={() => move(1)}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
    </div>
    <div className={styles.carouselFooter}>
      <button className={styles.paperAutoplay} data-paper-autoplay type="button" data-autoplay-paused={paused}
        aria-label={paused ? 'Play publication slideshow' : 'Pause publication slideshow'} title={paused ? 'Play slideshow' : 'Pause slideshow'} onClick={toggle}>
        <YearReviewAutoplayIcon/>
      </button>
      <div className={styles.carouselDots} role="group" aria-label="Select a publication">
        {papers.map((paper, index) => <button type="button" key={paper.doi} data-paper-dot={index}
          aria-label={'Show publication ' + (index + 1) + ': ' + paper.title} aria-pressed={active === index}
          onClick={() => setActive(index)}><span aria-hidden="true"/></button>)}
      </div>
      <span className={styles.carouselCount} data-paper-count aria-live={playing ? 'off' : 'polite'}>{active + 1} / {papers.length}</span>
    </div>
  </div>;
}
