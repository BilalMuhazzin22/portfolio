import { Plus } from 'lucide-react';
import { AboutSection } from './about-section';
import { AudienceSection } from './audience-section';
import { CareerToggle } from './career-toggle';
import { faqs } from './faq';
import { PortfolioSection, work } from './portfolio-section';
import { ToolsSection } from './tools-section';
import { AvatarStage, CopyEmail, PortfolioMotion } from './portfolio-motion';
import { RoleDetails } from './role-details';
import { email, experiences, lastUpdated, linkedin, phone, siteUrl } from './profile';
function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={diagonal ? 'M5 19 19 5M5 5h14v14' : 'M4 12h16m-7-7 7 7-7 7'} /></svg>;
}
const services = [
  { id: 'seo', title: 'Local SEO & Google Business Profile', serviceType: 'Search engine optimization', subtitle: 'Help nearby customers find your business.', description: 'Keyword research, on-page optimisation, Google Business Profile updates and local business listings.' },
  { id: 'paid-ads', title: 'Google Ads & Meta Ads', serviceType: 'Paid advertising', subtitle: 'Ads that bring in calls and WhatsApp chats.', description: 'Google Ads and Meta Ads setup, audience targeting, budget management and ongoing campaign optimisation.' },
  { id: 'social', title: 'Social media & content', serviceType: 'Social media marketing', subtitle: 'Planned posts for Instagram, Facebook and LinkedIn.', description: 'Content calendars, social media copy, branded creatives and WhatsApp campaign content.' },
];
const id = (name: string) => `${siteUrl}/#${name}`;
// One linked graph: the site, this profile page, Bilal, his services, the campaign results and the FAQ.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': id('website'), url: `${siteUrl}/`, name: 'Bilal Muhazzin', description: 'Portfolio of Bilal Muhazzin, a digital marketing specialist in Mangaluru, India.', inLanguage: 'en-IN', publisher: { '@id': id('person') } },
    { '@type': 'ProfilePage', '@id': id('profile'), url: `${siteUrl}/`, name: 'Bilal Muhazzin | Digital Marketing Specialist in Mangaluru', inLanguage: 'en-IN', dateModified: lastUpdated.iso,
      isPartOf: { '@id': id('website') }, mainEntity: { '@id': id('person') },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${siteUrl}/og-image.jpg`, width: 1200, height: 630 },
      hasPart: [{ '@id': id('case-studies') }, { '@id': id('faq') }] },
    { '@type': 'Person', '@id': id('person'), name: 'Bilal Muhazzin', givenName: 'Bilal', familyName: 'Muhazzin', url: `${siteUrl}/`, mainEntityOfPage: { '@id': id('profile') },
      image: { '@type': 'ImageObject', url: `${siteUrl}/bilal-character-transparent.webp`, caption: 'Illustrated avatar of Bilal Muhazzin' },
      jobTitle: 'Digital Marketing Specialist',
      description: 'Digital marketing specialist in Mangaluru, Karnataka, India, working on SEO, local SEO, Google Ads, Meta Ads and social media for local businesses.',
      email, telephone: phone.schema, sameAs: [linkedin],
      address: { '@type': 'PostalAddress', addressLocality: 'Mangaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
      worksFor: { '@type': 'Organization', name: 'Komquest Solutions' },
      alumniOf: [{ '@type': 'EducationalOrganization', name: 'upGrad' }, { '@type': 'CollegeOrUniversity', name: 'St. Aloysius (Deemed to be University)' }],
      knowsAbout: ['Search engine optimization', 'Local SEO', 'Off-page SEO', 'Google Ads', 'Performance Max', 'Meta Ads', 'WhatsApp marketing', 'Social media marketing', 'Lead generation', 'Content strategy', 'Campaign analytics'],
      hasOccupation: { '@type': 'Occupation', name: 'Digital Marketing Specialist', occupationLocation: { '@type': 'City', name: 'Mangaluru' },
        skills: ['Keyword research', 'On-page SEO', 'Local SEO', 'Google Ads', 'Meta Ads', 'Lead generation', 'Social media management', 'Content calendars', 'Campaign reporting'] },
      makesOffer: services.map(service => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': id(`service-${service.id}`), name: service.title, serviceType: service.serviceType, description: `${service.subtitle} ${service.description}`, provider: { '@id': id('person') } } })) },
    { '@type': 'ItemList', '@id': id('case-studies'), name: 'Selected Google Ads and Meta Ads campaigns', numberOfItems: work.length,
      itemListElement: work.map((item, index) => ({ '@type': 'ListItem', position: index + 1, item: { '@type': 'CreativeWork', name: `${item.title}: ${item.platform}`, description: `${item.summary} ${item.result}`, creator: { '@id': id('person') } } })) },
    { '@type': 'FAQPage', '@id': id('faq'), isPartOf: { '@id': id('profile') },
      mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
  ],
};
export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    <a className="skip" href="#main">Skip to content</a>
    <header className="header" id="top"><a className="wordmark" href="#main" aria-label="Bilal Muhazzin home">bm</a><nav aria-label="Main navigation"><a href="#portfolio">Work</a><a href="#about">About</a><a className="nav-services" href="#expertise">Services</a><a href="#experience">Experience</a><a className="nav-contact" href="#contact">Contact <Arrow diagonal /></a></nav><PortfolioMotion /></header>
    <main id="main" tabIndex={-1}>
      <section className="hero" aria-labelledby="name">
        <h1 id="name">HI, I’M BILAL</h1>
        <div className="hero-bottom">
          <div className="hero-intro">
            <p className="hero-role">Digital Marketing Specialist<span>Bilal Muhazzin · Mangaluru, India</span></p>
            <p className="hero-pitch">Google Ads, Meta Ads &amp; SEO that bring local businesses more calls, chats and enquiries.</p>
          </div>
          <AvatarStage />
          <div className="hero-cta">
            <div className="hero-actions"><a className="button" href="#portfolio">See my work</a><a className="button button-ghost" href="#contact">Get in touch</a></div>
          </div>
        </div>
      </section>
      <div className="discipline-strip" aria-hidden="true"><div>{[0,1].map(n => <span key={n}>SEO <b>✳</b> LOCAL SEO <b>✳</b> GOOGLE ADS <b>✳</b> META ADS <b>✳</b> SOCIAL MEDIA <b>✳</b> CONTENT <b>✳</b> </span>)}</div></div>
      <PortfolioSection />
      <AboutSection />
      <section className="services section light-section" id="expertise" aria-labelledby="expertise-title"><div className="section-kicker"><span>What I do</span><span>SEO · Google Ads · Meta Ads · Social media</span></div><h2 className="display-title reveal" id="expertise-title">SERVICES</h2><p className="portfolio-intro">I offer local SEO, Google Ads, Facebook and Instagram ads, and social media content for small businesses. I’m based in Mangaluru, and my campaigns have run for businesses in India and Saudi Arabia.</p><div className="service-list">{services.map(({ id: serviceId, title, subtitle, description }, index) => <article className="service-row" id={`service-${serviceId}`} key={serviceId}><span className="service-number">0{index + 1}</span><div><h3>{title}</h3><p>{subtitle}</p></div><p className="service-description">{description}</p></article>)}</div><div className="services-footer"><a className="button services-cta" href="#contact">Discuss your project <Arrow diagonal /></a></div></section>
      <ToolsSection />
      <AudienceSection />
      <section className="work section" id="experience" aria-labelledby="experience-title"><div className="section-kicker"><span>Work history</span><span>Full-time · Freelance · Internship</span></div><h2 className="outline-title reveal" id="experience-title">EXPERIENCE</h2><p className="work-intro">I’ve held four digital marketing roles since February 2026, covering SEO, Google Ads, Meta Ads and social media for agency and freelance clients in India and the Gulf. Before that, I completed a marketing internship in 2024.</p><div className="career-list">{experiences.map((job, index) => <article className={`career-entry career-${index}`} key={job.company}><div className="career-top"><span className="career-index">0{index + 1}</span><div><p className="company">{job.company}</p><h3>{job.role}</h3></div><div className="career-meta"><span>{job.start} – {job.end}</span><span>{job.type}{job.current && <i title="Current role" />}</span></div></div>{!job.current && <CareerToggle bodyId={`career-body-${index}`} company={job.company} />}<div className="career-body" id={`career-body-${index}`}><p className="job-summary">{job.summary}</p>{job.result && <div className="result"><strong>{job.result}</strong><span>{job.resultLabel}<small>OnePlanet360 · Individual campaign result</small></span></div>}{job.points.length > 0 && <RoleDetails points={job.points} role={`${job.role} at ${job.company}`} initiallyOpen={false} />}<p className="skill-line">{job.skills.map(skill => <span key={skill}>{skill}</span>)}</p></div></article>)}</div></section>
      <section className="education section light-section" id="education" aria-labelledby="education-title"><div className="section-kicker"><span>Qualifications</span><span>Commerce degree · Digital marketing certificate</span></div><div className="education-layout"><div className="education-intro"><h2 id="education-title">Education</h2><p className="education-span"><span>2022</span><i aria-hidden="true" /><span>2025</span></p></div><div className="education-list"><article className="reveal"><div className="education-meta"><span>upGrad</span><span>May–Dec 2025</span></div><h3>Professional Certificate Programme in Digital Marketing and Advertising</h3><p>Practical training in Google Ads, Meta Ads and programmatic buying. Project work covered audience targeting, campaign budgets, performance tracking and A/B testing of ad creatives.</p></article><article className="reveal"><div className="education-meta"><span>St. Aloysius (Deemed to be University)</span><span>2022–2025</span></div><h3>Bachelor of Commerce<br /><em>Accounting</em></h3><p>Business statistics, financial management and market research, with a focus on market trends and consumer behaviour.</p></article></div></div></section>
      <section className="faq section" id="faq" aria-labelledby="faq-title">
        <div className="section-kicker"><span>Questions</span><span>Updated <time dateTime={lastUpdated.iso}>{lastUpdated.label}</time></span></div>
        <div className="faq-layout">
          <div className="faq-intro"><h2 id="faq-title">Frequently asked questions</h2><p>Straight answers to what business owners ask me about performance marketing, costs and results.</p></div>
          <div className="faq-list">{faqs.map(({ question, answer }, index) => <details key={question} name="faq" open={index === 0}><summary><span className="faq-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{question}</h3><Plus size={22} strokeWidth={1.5} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>
      <section className="contact section light-section" id="contact" aria-labelledby="contact-title"><div className="section-kicker"><span>Contact</span><span>Email · Phone · LinkedIn</span></div><div className="contact-heading"><h2 id="contact-title">LET’S GET<br />IN TOUCH</h2></div><div className="contact-bottom"><div><a className="email-link" href={`mailto:${email}`}>{email}</a><p>Or call <a href={phone.href}>{phone.display}</a>. I’m based in Mangaluru, India.</p></div><CopyEmail email={email} /></div></section>
    </main>
    <footer><div className="footer-top"><a className="footer-name" href="#top">BILAL <br />MUHAZZIN</a><div><span className="footer-label">Find me</span><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={`mailto:${email}`}>Email ↗</a></div><div><span className="footer-label">Phone &amp; location</span><a href={phone.href}>{phone.display}</a><p>Mangaluru, Karnataka<br />India</p></div><a className="back-top" href="#top" aria-label="Back to top">↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Bilal Muhazzin</span><span>Updated <time dateTime={lastUpdated.iso}>{lastUpdated.label}</time></span></div></footer>
  </>;
}
