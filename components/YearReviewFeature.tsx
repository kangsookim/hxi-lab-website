import Link from 'next/link';
import { YEAR_REVIEW_URL, fiveYearTotal, latestTotal } from '@/data/yearReview2026';
import styles from './YearReview.module.css';

export default function YearReviewFeature() {
  return <section className={styles.homeFeature} aria-label="Five-year anniversary review">
    <div className="wrap">
      <Link href={YEAR_REVIEW_URL} className={styles.featureLink}>
        <div className={styles.featureImage}><img src="/assets/gallery/2026/20261009_03.webp" alt="HXIL researchers together at IEEE ISMAR 2026" loading="lazy" /></div>
        <div className={styles.featureCopy}>
          <span className="eyebrow">2022–2026 · Five years of HXIL</span>
          <h2>2026 Year in Review</h2>
          <p>From {fiveYearTotal} research outputs over five years to {latestTotal} this year: celebrate our research, people, and collective achievements.</p>
          <span className={styles.featureCTA}>Explore the interactive review <span aria-hidden="true">→</span></span>
        </div>
      </Link>
    </div>
  </section>;
}
