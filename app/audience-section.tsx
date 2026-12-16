import { Store, Rocket, Network, Handshake } from 'lucide-react';

const audiences = [
  { title: 'Local businesses', description: 'Improve search visibility and attract enquiries from nearby customers.', Icon: Store },
  { title: 'Startups & small businesses', description: 'Content calendars, Meta Ads and website SEO, like the work I did for an accounting services firm.', Icon: Rocket },
  { title: 'Marketing agencies', description: 'Support client accounts with SEO, paid ads, and social media execution.', Icon: Network },
  { title: 'Service-based brands', description: 'Get enquiries on WhatsApp and Messenger through Facebook and Instagram chat campaigns.', Icon: Handshake },
];

export function AudienceSection() {
  return <section className="audience-section" id="who-i-help" aria-labelledby="audience-title">
    <h2 id="audience-title">Who I can help</h2>
    <div className="audience-stage">
        <img className="audience-backdrop" src="/chrome-emblem.webp" alt="" aria-hidden="true" loading="lazy" decoding="async" width="1280" height="1280" />
      <div className="audience-grid">
        {audiences.map(({ title, description, Icon }) => <article className="audience-card" key={title}>
          <Icon className="audience-icon" size={42} strokeWidth={1.35} aria-hidden="true" />
          <div className="audience-copy"><h3>{title}</h3><p>{description}</p></div>
        </article>)}
      </div>
    </div>
  </section>;
}
