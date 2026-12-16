// Campaign figures from Bilal's Google Ads and Meta Ads reporting (Aug–Nov 2026).
// Client names are left out on purpose.
import { SwipeRow } from './swipe-row';

type Work = {
  platform: string;
  tone: 'lime' | 'lavender' | 'peach';
  stats: [value: string, label: string][];
  title: string;
  summary: string;
  result: string;
};

export const work: Work[] = [
  {
    platform: 'Google Ads · Performance Max', tone: 'lime',
    stats: [['172', 'Best-week direction requests and calls'], ['3.98%', 'Best-week click-through rate, up from 2.20%']],
    title: 'IT & printer supplies retailer',
    summary: 'Performance Max ads in English and Arabic for a store in Saudi Arabia, built to bring in direction requests and calls. Oct–Nov 2026.',
    result: 'The Arabic ads beat English, with 135 customer actions against 69 in the first 12 days.',
  },
  {
    platform: 'Google Ads · Performance Max', tone: 'lavender',
    stats: [['170', 'Best-week direction requests and calls, up from 77'], ['10.74%', 'Best-week click-through rate, up from 0.83%']],
    title: 'Stationery & office supplies retailer',
    summary: 'One Performance Max campaign split into four product-category asset groups for a store in Saudi Arabia. Oct–Nov 2026.',
    result: 'The click-through rate was 11.01% straight after a restart on 25 Nov.',
  },
  {
    platform: 'Meta Ads · WhatsApp & Messenger', tone: 'peach',
    stats: [['146', 'Conversations started'], ['₹23.22', 'Cost per conversation']],
    title: 'Signage & design company',
    summary: 'A Facebook and Instagram campaign that opens a WhatsApp or Messenger chat with the business. Aug 2026.',
    result: '146 conversations for ₹3,390 (₹23.22 each), reaching 16,215 people.',
  },
  {
    platform: 'Meta Ads · WhatsApp & Messenger', tone: 'lime',
    stats: [['123', 'Conversations started'], ['₹32.42', 'Cost per conversation']],
    title: 'Yoga & wellness program',
    summary: 'A chat campaign on Facebook and Instagram for a wellness program running in two cities. Oct 2026.',
    result: '123 conversations for ₹3,988 (₹32.42 each), reaching 164,823 people.',
  },
  {
    platform: 'Meta Ads · WhatsApp & Messenger', tone: 'lavender',
    stats: [['66', 'Conversations started'], ['₹9.09', 'Cost per conversation']],
    title: 'Entertainment venue launch',
    summary: 'A chat campaign on Facebook and Instagram for the launch of a new entertainment venue. Nov 2026.',
    result: '66 conversations for ₹600 (₹9.09 each), reaching 9,927 people.',
  },
  {
    platform: 'Meta Ads · Awareness', tone: 'peach',
    stats: [['56,495', 'People reached'], ['₹2.25', 'Cost per 1,000 people']],
    title: 'Private holiday villa',
    summary: 'An awareness campaign on Facebook and Instagram to put a private holiday villa in front of as many people as possible.',
    result: 'Reached 56,495 people for ₹127 in total (₹2.25 per 1,000 people).',
  },
];

export function PortfolioSection() {
  return <section className="portfolio section light-section" id="portfolio" aria-labelledby="portfolio-title">
    <div className="section-kicker"><span>Campaign results</span><span>Google Ads &amp; Meta Ads · Aug–Nov 2026</span></div>
    <h2 className="display-title reveal" id="portfolio-title">PORTFOLIO</h2>
    <p className="portfolio-intro">Selected Google Ads and Meta Ads campaigns for local businesses in India and Saudi Arabia. Client names are left out on purpose.</p>

    <SwipeRow className="work-grid" label="Campaign results" itemLabel="campaign">
      {work.map(item => <article className={`work-card tone-${item.tone}`} key={item.title}>
        <div className="work-top">
          <p className="work-tag">{item.platform}</p>
          <ul className="work-stats">
            {item.stats.map(([value, label]) => <li key={label}><strong>{value}</strong><span>{label}</span></li>)}
          </ul>
        </div>
        <div className="work-body">
          <h3>{item.title}</h3>
          <p className="work-summary">{item.summary}</p>
          <div className="work-result">
            <p className="work-label">Results</p>
            <p>{item.result}</p>
          </div>
        </div>
      </article>)}
    </SwipeRow>

    <p className="portfolio-footnote"><b>How the numbers are counted.</b> Google Ads results are direction requests and calls counted as conversions. Meta “conversations” are messaging conversations started. All figures come from Google Ads and Meta Ads reporting.</p>
  </section>;
}
