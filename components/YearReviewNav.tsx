'use client';

import { useEffect, useState } from 'react';
import styles from './YearReview.module.css';

const chapters = [
  { id: 'research', label: 'Research' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'people', label: 'People' },
  { id: 'impact', label: 'Impact & Leadership' },
];

export default function YearReviewNav() {
  const [active, setActive] = useState('research');
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const nav = document.querySelector<HTMLElement>('[data-review-nav]');
      const top = (nav?.getBoundingClientRect().bottom ?? 120) + 25;
      const current = chapters.filter(chapter => {
        const section = document.getElementById(chapter.id);
        return section && section.getBoundingClientRect().top <= top;
      }).at(-1);
      setActive(current?.id ?? 'research');
    };
    const requestUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, []);
  return <nav className={styles.chapterNav} data-review-nav aria-label="Year in review sections">
    <div className="wrap">{chapters.map(chapter => <a key={chapter.id} href={'#' + chapter.id} aria-current={active === chapter.id ? 'location' : undefined}>{chapter.label}</a>)}</div>
  </nav>;
}
