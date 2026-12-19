import type { Metadata } from 'next';
import Link from 'next/link';
import YearReviewChart from '@/components/YearReviewChart';
import YearReviewNav from '@/components/YearReviewNav';
import YearReviewPaperCarousel from '@/components/YearReviewPaperCarousel';
import YearReviewHeroCarousel from '@/components/YearReviewHeroCarousel';
import { pressItems } from '@/data/press';
import { publications } from '@/data/publications';
import styles from '@/components/YearReview.module.css';

export const metadata: Metadata = {
  title: '2026 Year in Review · Five Years of HXIL',
  description: 'Explore five years of research, recognition, people, and impact & leadership at the Human-X Interaction Lab at the University of Calgary (2022–2026).',
  openGraph: {
    title: '2026 Year in Review · Five Years of HXIL',
    description: 'Celebrating five years of human-centered XR and AI research, the achievements of our people, and our contributions to the global research community.',
    url: 'https://hxi-lab.ca/news/2026-year-in-review/',
    images: ['https://hxi-lab.ca/assets/gallery/2026/20261009_03.webp'],
  },
};

const gallery = '/assets/gallery/2026/';
const team = '/assets/team/';
const heroPhotos = [
  { image: gallery + '20261009_03.webp', caption: 'IEEE ISMAR 2026 · Bari, Italy', alt: 'HXIL members posing by the ISMAR 2026 sign in Bari, Italy' },
  { image: gallery + '20261203.webp', caption: 'HXIL Social Lunch · December 2026', alt: 'HXIL members sharing a social lunch in December' },
  { image: gallery + '20260708_02.webp', caption: 'HXIL Summer Social · July 2026', alt: 'HXIL members together outdoors during a summer social gathering' },
  { image: gallery + '20260413.webp', caption: 'HXIL at ACM CHI 2026 · April 2026', alt: 'HXIL members enjoying a meal together at CHI 2026' },
];


const researchThemes = [
  {
    title: 'Socially Intelligent Agents',
    copy: 'Understanding how virtual agents’ dominance, self-resemblance, empathy, and contextual responsiveness influence human decision-making, interpersonal relationships, and social experiences.',
    papers: [
      { doi: '10.1145/3772318.3791539', venue: 'ACM CHI 2026' },
      { doi: '10.1109/TVCG.2026.3747480', venue: 'IEEE TVCG · ISMAR 2026' },
      { doi: '10.1109/TVCG.2025.3646601', venue: 'IEEE TVCG · 2026 issue (online 2025)' },
    ],
  },
  {
    title: 'Adaptive & Personalized XR',
    copy: 'Research on user profiling, multimodal user understanding, and personalized facial emotion recognition to inform adaptive and context-aware immersive systems.',
    papers: [
      { doi: '10.1109/TVCG.2026.3747544', venue: 'IEEE TVCG · ISMAR 2026' },
      { doi: '10.1145/3822517.3848742', venue: 'ACM VRST 2026' },
      { doi: '10.1109/ISMAR-Adjunct73196.2026.00033', venue: 'IEEE ISMAR 2026 · AXR Workshop' },
    ],
  },
  {
    title: 'Avatars & Immersive Experiences',
    copy: 'Investigating avatar appearance and locomotion choices, efficient conversational avatar reconstruction, and differences between physical and virtual memory-linked objects.',
    papers: [
      { doi: '10.1109/TVCG.2026.3679092', venue: 'IEEE TVCG · IEEE VR 2026' },
      { doi: '10.1109/TVCG.2026.3679884', venue: 'IEEE TVCG · IEEE VR 2026' },
      { doi: '10.1145/3772363.3798977', venue: 'ACM CHI 2026 · Extended Abstracts' },
    ],
  },
  {
    title: 'XR for Learning & Healthcare',
    copy: 'Exploring motivational design for embodied pedagogical agents, culturally responsive nursing education, and AR-based decision support for pediatric resuscitation.',
    papers: [
      { doi: '10.1109/ISMAR70079.2026.00028', venue: 'IEEE ISMAR 2026' },
      { doi: '10.1145/3822517.3848741', venue: 'ACM VRST 2026' },
      { doi: '10.1001/jamanetworkopen.2026.14030', venue: 'JAMA Network Open 2026' },
    ],
  },
].map(theme => ({
  ...theme,
  papers: theme.papers.map(({ doi, venue }) => {
    const publication = publications.find(pub => pub.doi?.toLowerCase() === ('https://doi.org/' + doi).toLowerCase());
    if (!publication?.doi || !publication.image) throw new Error('Missing year-review publication or image: ' + doi);
    return { ...publication, doi: publication.doi, image: publication.image, label: venue };
  }),
}));

const studentAwards = [
  { name: 'Jessica Kim', title: 'BME Graduate Program Research Excellence Award', image: 'JessicaKIM.png' },
  { name: 'Taeyeon Kim', title: 'Alberta Graduate Excellence Scholarship (AGES)', image: 'TaeyeonKIM.png' },
  { name: 'Taeyeon Kim', title: 'CIHR Institute Community Support Travel Award', image: 'TaeyeonKIM.png' },
  { name: 'Myungjun (MJ) Lee', title: 'CIHR Institute Community Support Travel Award', image: 'MyoungjunLEE.png' },
];

type Milestone = { title: string; name: string; image: string; secondImage?: string; copy?: string; status?: string; href?: string; linkLabel?: string };
const careerMilestones: Milestone[] = [
  { title: 'New faculty appointment', name: 'Hyeongil Nam', image: 'HyeongilNAM.png', copy: 'Joined Hanyang University ERICA as an Assistant Professor following his postdoctoral appointment at HXIL.' },
  { title: 'Tenure & promotion', name: 'Kangsoo Kim', image: 'KangsooKIM.png', copy: 'Promoted to tenured Associate Professor at the University of Calgary.' },
];
const graduateMilestones: Milestone[] = [
  { title: 'Successful MSc Thesis Defence', name: 'Jessica Kim', image: 'JessicaKIM.png' },
  { title: 'PhD Candidacy / Field of Study Exams Passed', name: 'Ahmad Fouad & Muskan Sarvesh', image: 'AhmadFOUAD.png', secondImage: 'MuskanSARVESH.png' },
  { title: 'First PhD Supervisory Committee Meetings Completed', name: 'Chuyang Zhang & Taeyeon Kim', image: 'ChuyangZHANG.png', secondImage: 'TaeyeonKIM.png' },
  { title: 'MSc Research Seminars Presented', name: 'Myungjun (MJ) Lee & Tafreed Ahmad', image: 'MyoungjunLEE.png', secondImage: 'TafreedAHMAD.png' },
];
const undergradAchievements: Milestone[] = [
  { title: 'ACM CHI 2026 · First-author poster', name: 'Zaid Ahmed', image: 'ZaidAHMED.png', status: 'Alumnus · Master’s student at the University of Waterloo', copy: 'Published and presented a first-author poster on memory-linked objects in extended reality.', href: 'https://doi.org/10.1145/3772363.3798977', linkLabel: 'Read the poster paper' },
  { title: 'ACM VRST 2026 · Full conference paper', name: 'Arjun Chatha', image: 'ArjunCHATHA.png', copy: 'Co-authored a full conference paper on cultural competency in palliative nursing education using AI-powered virtual agents.', href: 'https://doi.org/10.1145/3822517.3848741', linkLabel: 'Read the conference paper' },
  { title: 'ACM CHI 2026 · Workshop paper', name: 'Jazeb Zafar', image: 'JazebJAFAR.png', copy: 'Co-authored a workshop paper on AI-guided emergency medical training in XR.', href: '/publications/', linkLabel: 'Explore publications' },
  { title: 'IEEE TVCG 2026 · First-author article', name: 'Omar Khan', image: 'OmarKHAN.png', status: 'Alumnus · PhD student at Drexel University', copy: 'Published a first-author article in IEEE TVCG and co-authored a poster at ACM CHI 2026.', href: 'https://doi.org/10.1109/TVCG.2026.3679092', linkLabel: 'Read the journal article' },
];

const mediaCopy = [
  { image: '/assets/press/20261003_calgary herald_ach.webp', source: 'Calgary Herald', title: 'Transforming pediatric care through augmented reality' },
  { image: '/assets/press/20261002_ACHF_augmented_reality.webp', source: 'Alberta Children’s Hospital Foundation', title: 'Everything Possible: Augmented Reality' },
  { image: '/assets/press/20261002_global_ach.webp', source: 'Global News Calgary', title: 'Augmented reality at Alberta Children’s Hospital' },
  { image: '/assets/press/20260426_cbc-news-alberta.webp', source: 'CBC News', title: 'AI chatbots and medical advice' },
  { image: '/assets/press/20260424_ucalgary-utoday.webp', source: 'UCalgary UToday', title: 'Research excellence in human-avatar interaction' },
];
const media = mediaCopy.map(copy => ({ ...pressItems.find(item => item.image === copy.image)!, ...copy }));
const leadMedia = media[1];

const roles = [
  { event: 'ACM VRST 2026', location: 'Sendai, Japan', role: 'Program Chair' },
  { event: 'IEEE ISMAR 2026', location: 'Bari, Italy', role: 'Paper Chair' },
  { event: 'IEEE VR 2026', location: 'Daegu, South Korea', role: 'Tutorials Chair' },
];
const workshops = [
  { event: 'IEEE VR 2026', names: ['XRIOS', 'XRMemory', 'ReViSI'] },
  { event: 'IEEE ISMAR 2026', names: ['XRAI-SCA', 'XRMemory'] },
];
const editors = [
  { role: 'Associate Editor', journal: 'IEEE Transactions on Visualization and Computer Graphics' },
  { role: 'Associate Editor', journal: 'Computer Animation and Virtual Worlds' },
  { role: 'Associate Editor', journal: 'Presence: Virtual and Augmented Reality' },
  { role: 'Guest Editor', journal: 'Virtual Reality · XRMemory Special Issue' },
];
const talks = [
  { role: 'Keynote', venue: 'IMMER-SENSE Workshop · IEEE VR 2026' },
  { role: 'Invited Talk', venue: 'Hanyang University' },
  { role: 'Invited Talk', venue: 'Korea Institute of Science and Technology (KIST)' },
  { role: 'Invited Talk', venue: 'Gachon University' },
];

function Heading({ section, title, copy }: { section: string; title: string; copy?: string }) {
  return <div className={styles.heading}><div className="eyebrow">{section}</div><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

function PersonCard({ item }: { item: Milestone }) {
  return <article className={styles.personCard}>
    <div className={styles.portraits}>
      <img src={team + item.image} alt="" loading="lazy"/>
      {item.secondImage && <img src={team + item.secondImage} alt="" loading="lazy"/>}
    </div>
    <div className={styles.personCopy}>
      <h3>{item.title}</h3>
      <b>{item.name}</b>
      {item.status && <span className={styles.personStatus}>{item.status}</span>}
      {item.copy && <p>{item.copy}</p>}
      {item.href && <a className={styles.personLink} href={item.href} {...(item.href.startsWith('https:') ? {target: '_blank', rel: 'noopener noreferrer'} : {})}>{item.linkLabel} <span aria-hidden="true">↗</span></a>}
    </div>
  </article>;
}

export default function YearReviewPage() {
  return <article className={styles.review}>
    <header className={styles.hero}>
      <div className={'wrap ' + styles.heroGrid}>
        <div>
          <Link href="/news/" className={styles.back}>← News & Media</Link>
          <div className="eyebrow light">Human-X Interaction Lab · 2022–2026</div>
          <h1>Five years<br/>of <em>HXIL.</em></h1>
          <div className={styles.heroSubtitle}>2026 Year in Review</div>
          <p>Celebrating five years of human-centered XR and AI research, the achievements of our people, and our contributions to the global research community.</p>
          <span className={styles.date}>University of Calgary · December 2026</span>
        </div>
        <YearReviewHeroCarousel photos={heroPhotos}/>
      </div>
    </header>

    <YearReviewNav />

    <section id="research" className={styles.section}>
      <div className="wrap">
        <Heading section="Research" title="Five years of research growth."/>
        <YearReviewChart />
        <h3 className={styles.groupTitle}>2026 publication highlights</h3>
        <div className={styles.researchThemes} data-research-highlights>
          {researchThemes.map(theme => <article className={styles.themeCard} key={theme.title}>
              <YearReviewPaperCarousel papers={theme.papers} title={theme.title}/>
              <div className={styles.themeContent}>
                <h4>{theme.title}</h4>
                <p>{theme.copy}</p>
                <details className={styles.themePapers}>
                  <summary>Related publications ({theme.papers.length})</summary>
                  <ul>{theme.papers.map(paper => <li key={paper.doi}>
                    <span>{paper.label}</span>
                    <a href={paper.doi} target="_blank" rel="noopener noreferrer">{paper.title} <span aria-hidden="true">↗</span></a>
                  </li>)}</ul>
                </details>
              </div>
            </article>)}
        </div>
        <div className={styles.nextYearNote}><strong>Looking ahead to 2027</strong><p>Two papers accepted for ACM CHI and IEEE VR 2027. Excluded from the 2026 count.</p></div>
        <Link className="text-link" href="/publications/">Explore our publications →</Link>
      </div>
    </section>

    <section id="recognition" className={styles.section + ' ' + styles.soft}>
      <div className="wrap">
        <Heading section="Recognition" title="Excellence recognized." copy="Celebrating outstanding research contributions, academic excellence, and professional achievements across our community."/>
        <div className={styles.recognitionGrid}>
          <div className={styles.facultyAwards}>
            <h3 className={styles.groupTitle}>Faculty awards & honors</h3>
            <figure className={styles.awardPhoto}>
              <img src={gallery + '20260323_01.webp'} alt="Kangsoo Kim receiving recognition at IEEE VR 2026" loading="lazy"/>
              <figcaption><span className="eyebrow light">IEEE VR 2026</span><h3>IEEE VGTC Significant New Researcher Award</h3><p>Virtual Reality Track · Kangsoo Kim</p></figcaption>
            </figure>
            <div className={styles.facultyAwardRows}>
              <article><h4>Schulich Early-Career Research Excellence Award</h4><p>Kangsoo Kim · Presented in 2026</p></article>
              <article><h4>AKCSE Best Service Award</h4><p>Kangsoo Kim</p></article>
            </div>
          </div>
          <div className={styles.studentAwards}>
            <h3 className={styles.groupTitle}>Student awards & scholarships</h3>
            <div className={styles.awardsList}>
              {studentAwards.map(award => <article key={award.name + award.title}>
                <img src={team + award.image} alt="" loading="lazy"/>
                <div><span>{award.name}</span><b>{award.title}</b></div>
              </article>)}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="people" className={styles.section}>
      <div className="wrap">
        <Heading section="People" title="Growing the next generation of researchers." copy="Celebrating academic milestones, research achievements, and new chapters in the journeys of our students, researchers, and alumni."/>
        <div className={styles.peopleGroup}>
          <h3 className={styles.groupTitle}>Academic career milestones</h3>
          <div className={styles.peopleGrid}>{careerMilestones.map(item => <PersonCard key={item.name} item={item}/>)}</div>
        </div>
        <div className={styles.peopleGroup}>
          <h3 className={styles.groupTitle}>Graduate student milestones</h3>
          <div className={styles.peopleGrid + ' ' + styles.compactPeople}>{graduateMilestones.map(item => <PersonCard key={item.name} item={item}/>)}</div>
        </div>
        <div className={styles.peopleGroup}>
          <h3 className={styles.groupTitle}>Undergraduate research & alumni achievements</h3>
          <div className={styles.peopleGrid + ' ' + styles.alumniGrid}>{undergradAchievements.map(item => <PersonCard key={item.name} item={item}/>)}</div>
        </div>
        <Link href="/team/" className="text-link">Meet our team →</Link>
      </div>
    </section>

    <section id="impact" className={styles.section + ' ' + styles.dark}>
      <div className="wrap">
        <Heading section="Impact & Leadership" title="Shaping the global XR community." copy="Extending the reach of our research through public engagement, international conference leadership, scholarly service, and knowledge exchange."/>
        <div className={styles.impactMetrics}>
          <div><strong>5</strong><span>Media features</span></div>
          <div><strong>3</strong><span>Major conference chair roles</span></div>
          <div><strong>5</strong><span>International XR workshops co-organized</span></div>
          <div><strong>4</strong><span>Keynote & invited talks</span></div>
        </div>

        <h3 className={styles.groupTitle}>Media & public engagement</h3>
        <div className={styles.mediaGrid}>
          <a className={styles.mediaLead} href={leadMedia.url} target="_blank" rel="noopener noreferrer">
            <img src={gallery + '20260922_01.webp'} alt="Alberta Children’s Hospital Foundation video shoot with the InterFACE-AR research team" loading="lazy"/>
            <div className={styles.mediaLeadCopy}>
              <span>{leadMedia.source} · Video feature</span>
              <h4>{leadMedia.title}</h4>
              <span className={styles.mediaAction}>Watch feature ↗</span>
            </div>
          </a>
          <div className={styles.mediaCards}>
            {media.filter(item => item !== leadMedia).map(item => <a className={styles.mediaCard} key={item.source} href={item.url} target="_blank" rel="noopener noreferrer">
              <img src={item.image} alt="" loading="lazy"/>
              <div><span>{item.source}</span><h4>{item.title}</h4><span className={styles.mediaAction}>View feature ↗</span></div>
            </a>)}
          </div>
        </div>
        <Link href="/news/press/" className={styles.darkLink}>Explore all media coverage →</Link>

        <div className={styles.serviceGroups}>
          <article className={styles.servicePanel}>
            <h3>International conference leadership</h3>
            {roles.map(role => <div className={styles.serviceRow} key={role.event}><div><b>{role.event}</b><small>{role.location}</small></div><span className={styles.serviceRole}>{role.role}</span></div>)}
          </article>
          <article className={styles.servicePanel}>
            <h3>International workshop organization</h3>
            <div className={styles.workshopBody}>
              <div>{workshops.map(group => <div className={styles.workshopGroup} key={group.event}><b>{group.event}</b><div>{group.names.map(name => <span key={name}>{name}</span>)}</div></div>)}</div>
              <figure className={styles.servicePhoto}>
                <img src={gallery + '20261006_06.webp'} alt="UCalgary collaborators co-organizing XRAI-SCA at IEEE ISMAR 2026" loading="lazy"/>
                <figcaption>XRAI-SCA Workshop · IEEE ISMAR 2026</figcaption>
              </figure>
            </div>
          </article>
          <article className={styles.servicePanel}>
            <h3>Editorial leadership</h3>
            {editors.map(editor => <div className={styles.serviceRow} key={editor.journal}><div><small>{editor.role}</small><b>{editor.journal}</b></div></div>)}
          </article>
          <article className={styles.servicePanel}>
            <h3>Keynote & invited talks</h3>
            {talks.map(talk => <div className={styles.serviceRow} key={talk.venue}><div><small>{talk.role}</small><b>{talk.venue}</b></div></div>)}
          </article>
        </div>
      </div>
    </section>

    <section className={styles.closing}>
      <div className="wrap">
        <div className="eyebrow light">Looking ahead</div>
        <h2>Thank you for being part of our journey.</h2>
        <p>Thank you to our students, alumni, collaborators, and partners who have contributed to the first five years of HXIL. Together, we look forward to advancing human-centered XR and AI research and shaping meaningful interactions between humans and emerging technologies.</p>
        <div className={styles.closingLinks}><Link href="/news/gallery/" className="btn primary">View lab memories →</Link><Link href="/news/" className="btn ghost">Back to News</Link></div>
        <small>2022–2026 review. Snapshot: December 18, 2026. HXIL began in September 2021; the five-year reporting window starts in 2022, when the first students joined.</small>
      </div>
    </section>
  </article>;
}
