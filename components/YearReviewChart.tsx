'use client';

import { useState } from 'react';
import { publicationTypes, publicationTrend, yearTotal, fiveYearTotal, latestTotal, yearGrowth, type PublicationType } from '@/data/yearReview2026';
import styles from './YearReview.module.css';

type Filter = 'all' | PublicationType;
type Mode = 'annual' | 'cumulative';

export default function YearReviewChart() {
  const [filter, setFilter] = useState<Filter>('all');
  const [mode, setMode] = useState<Mode>('annual');
  const [selected, setSelected] = useState(2026);
  const [hovered, setHovered] = useState<number | null>(null);
  const rows = mode === 'annual' ? publicationTrend : publicationTrend.map((row, index) => ({
    year: row.year,
    journal: publicationTrend.slice(0, index + 1).reduce((n, r) => n + r.journal, 0),
    conference: publicationTrend.slice(0, index + 1).reduce((n, r) => n + r.conference, 0),
    workshop: publicationTrend.slice(0, index + 1).reduce((n, r) => n + r.workshop, 0),
    poster: publicationTrend.slice(0, index + 1).reduce((n, r) => n + r.poster, 0),
  }));
  const current = rows.find(row => row.year === (hovered ?? selected))!;
  const shown = filter === 'all' ? publicationTypes : publicationTypes.filter(type => type.key === filter);
  const value = (row: typeof current) => filter === 'all' ? yearTotal(row) : row[filter];
  const max = Math.max(4, Math.ceil(Math.max(...rows.map(value)) / 4) * 4);
  const ticks = [max, max * .75, max * .5, max * .25, 0];
  const subtotal = publicationTrend.reduce((n, row) => n + value(row), 0);

  return (
    <div className={styles.chartCard}>
      <div className={styles.metrics}>
        <div><strong>{fiveYearTotal}</strong><span>Research outputs · 2022–2026</span></div>
        <div><strong>{latestTotal}</strong><span>Research outputs · 2026</span></div>
        <div><strong>+{yearGrowth}%</strong><span>Year-over-year growth</span></div>
      </div>
      <div className={styles.chartHeader}>
        <div><h3>Research output trends</h3><p>Filter by type, switch between annual and cumulative totals, or select a year to see its breakdown.</p></div>
        <div className={styles.subtotal}><strong>{subtotal}</strong><span>{filter === 'all' ? 'All outputs' : shown[0].label} · 5 years</span></div>
      </div>
      <div className={styles.chartControls}>
      <div className={styles.filters} role="group" aria-label="Filter research outputs">
        <button type="button" className={filter === 'all' ? styles.filterActive : ''} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All outputs</button>
        {publicationTypes.map(type => <button key={type.key} type="button" aria-pressed={filter === type.key} className={filter === type.key ? styles.filterActive : ''} onClick={() => setFilter(type.key)}><i style={{background: type.color}} />{type.short}</button>)}
      </div>
        <div className={styles.chartModes} role="group" aria-label="Chart view">
          <button type="button" data-chart-mode="annual" aria-pressed={mode === 'annual'} onClick={() => setMode('annual')}>Annual</button>
          <button type="button" data-chart-mode="cumulative" aria-pressed={mode === 'cumulative'} onClick={() => setMode('cumulative')}>Cumulative</button>
        </div>
      </div>
      <div className={styles.chartLayout}>
        <div className={styles.graph} role="group" aria-label={mode === 'annual' ? 'Annual research outputs' : 'Cumulative research outputs'}>
          <div className={styles.axis} aria-hidden="true">{ticks.map(tick => <span key={tick}>{tick}</span>)}</div>
          <div className={styles.plot}>
            <div className={styles.gridLines} aria-hidden="true">{ticks.map(tick => <i key={tick}/>)}</div>
            <div className={styles.bars} onMouseLeave={() => setHovered(null)}>
              {rows.map(row => {
                const count = value(row);
                const active = row.year === current.year;
                return <button type="button" key={row.year} aria-label={(mode === 'cumulative' ? 'Through ' : '') + row.year + ': ' + count + ' ' + (filter === 'all' ? 'research outputs' : shown[0].label.toLowerCase())} aria-pressed={selected === row.year} className={styles.barButton + (active ? ' ' + styles.barActive : '')} onMouseEnter={() => setHovered(row.year)} onFocus={() => { setSelected(row.year); setHovered(null); }} onClick={() => { setSelected(row.year); setHovered(null); }} onKeyDown={event => {
                  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                    event.preventDefault();
                    const target = event.key === 'ArrowLeft' ? event.currentTarget.previousElementSibling : event.currentTarget.nextElementSibling;
                    if (target instanceof HTMLButtonElement) { target.focus(); target.click(); }
                  }
                }}>
                  <span className={styles.barTrack}>
                    <span className={styles.stack} style={{ height: (count / max) * 100 + '%' }}>
                      <b className={styles.barValue}>{count}</b>
                      {shown.map(type => row[type.key] > 0 && <i key={type.key} style={{background: type.color, height: (row[type.key] / count) * 100 + '%'}} />)}
                    </span>
                  </span>
                  <span className={styles.yearLabel}>{row.year}</span>
                </button>;
              })}
            </div>
          </div>
        </div>
        <aside className={styles.yearDetail} aria-live="polite">
          <span className="eyebrow">{mode === 'annual' ? current.year + ' breakdown' : 'Through ' + current.year}</span>
          <div className={styles.detailNumber}>{yearTotal(current)}<span> outputs</span></div>
          {publicationTypes.map(type => <div className={styles.detailRow} key={type.key}><i style={{background: type.color}}/><span>{type.short}</span><b>{current[type.key]}</b></div>)}
          {filter !== 'all' && <p className={styles.filterNote}>Selected type: <strong>{current[filter]}</strong></p>}
        </aside>
      </div>
      <details className={styles.dataDetails}>
        <summary>View annual data table and counting method</summary>
        <div className={styles.tableWrap}>
          <table><thead><tr><th scope="col">Year</th>{publicationTypes.map(type => <th key={type.key} scope="col">{type.short}</th>)}<th scope="col">Total</th></tr></thead>
            <tbody>{publicationTrend.map(row => <tr key={row.year}><th scope="row">{row.year}</th>{publicationTypes.map(type => <td key={type.key}>{row[type.key]}</td>)}<td>{yearTotal(row)}</td></tr>)}<tr><th scope="row">Total</th>{publicationTypes.map(type => <td key={type.key}>{publicationTrend.reduce((n,row)=>n+row[type.key],0)}</td>)}<td>{fiveYearTotal}</td></tr></tbody>
          </table>
        </div>
      </details>
      <p className={styles.method}>Counts reflect HXIL-affiliated and collaborative research outputs as of December 18, 2026, using publication/issue year. Journal entries include one 2026 preprint and one TVCG article assigned to a 2026 issue (online in 2025). Tutorials, editorials, demos, book chapters, patents, and 2027 acceptances are excluded.</p>
    </div>
  );
}
