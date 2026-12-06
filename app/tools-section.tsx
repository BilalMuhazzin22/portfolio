'use client';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { FileSpreadsheet, Globe, Megaphone, Search, Share2, Sparkles, type LucideIcon } from 'lucide-react';

type Tool = { name: string; logo: string };
type Skill = {
  id: string;
  title: string;
  icon: LucideIcon;
  summary: ReactNode;
  tools: Tool[];
  points: ReactNode[];
};

const skills: Skill[] = [
  {
    id: 'paid', title: 'Paid Advertising', icon: Megaphone,
    summary: <>Plan and manage <strong>Google Ads</strong> and <strong>Meta Ads</strong> campaigns for client accounts, from audience targeting and keyword selection to <strong>budgets</strong> and ongoing optimisation.</>,
    tools: [{ name: 'Google Ads', logo: 'google-ads.svg' }, { name: 'Meta Ads', logo: 'meta.svg' }],
    points: [
      <>Set up and optimise <strong>Google Ads</strong> and <strong>Meta Ads</strong> campaigns across client accounts at Komquest Solutions.</>,
      <>Ran Facebook and Instagram <strong>lead-generation campaigns</strong> for OnePlanet360, reaching a <strong>₹27.91 cost per WhatsApp lead</strong>.</>,
      <>Set up and optimised Meta Ads for Bluebird Data Solutions, including a programme campaign for students in Karnataka and Kerala.</>,
    ],
  },
  {
    id: 'seo', title: 'SEO & Local Search', icon: Search,
    summary: <><strong>Keyword research</strong>, on-page optimisation and <strong>local SEO</strong> for educational and commercial clients in India and the Gulf region.</>,
    tools: [
      { name: 'Search Console', logo: 'search-console.svg' }, { name: 'Semrush', logo: 'semrush.svg' },
      { name: 'Ubersuggest', logo: 'ubersuggest.svg' }, { name: 'Business Profile', logo: 'google-business.svg' },
    ],
    points: [
      <>Research keywords and optimise on-page content to support <strong>organic search visibility</strong>.</>,
      <>Kept business names, addresses and phone numbers consistent across <strong>local listings</strong>.</>,
      <>Managed directory submissions, profile creation and content distribution for <strong>off-page SEO</strong> campaigns.</>,
    ],
  },
  {
    id: 'reporting', title: 'Analytics & Reporting', icon: FileSpreadsheet,
    summary: <>Track <strong>lead costs</strong>, campaign results and <strong>performance trends</strong>, and turn the numbers into clear reports that guide the next budget decision.</>,
    tools: [{ name: 'Excel', logo: 'excel.svg' }, { name: 'Google Sheets', logo: 'google-sheets.svg' }, { name: 'GA4', logo: 'google-analytics.svg' }],
    points: [
      <>Tracked lead costs for OnePlanet360’s Facebook and Instagram campaigns, reaching a <strong>₹27.91 cost per WhatsApp lead</strong>.</>,
      <>Keep campaign numbers organised in <strong>Excel</strong> and <strong>Google Sheets</strong> so results are easy to compare over time.</>,
      <>Use <strong>GA4</strong> to follow website traffic from ads and search.</>,
      <>Trained in <strong>performance tracking</strong> and <strong>A/B testing</strong> of ad creatives through upGrad.</>,
    ],
  },
  {
    id: 'social', title: 'Social Media & Content', icon: Share2,
    summary: <><strong>Content calendars</strong>, social copy and branded creatives across <strong>Instagram, Facebook and LinkedIn</strong>.</>,
    tools: [{ name: 'Canva', logo: 'canva.svg' }, { name: 'Adobe Express', logo: 'adobe-express.png' }],
    points: [
      <>Coordinate <strong>content calendars</strong> and social media publishing across client accounts.</>,
      <>Create <strong>advertising assets</strong> with Adobe Express and AI tools for Instagram, Facebook and LinkedIn.</>,
      <>Produced branded post templates and promotional flyers in <strong>Canva</strong>.</>,
    ],
  },
  {
    id: 'web', title: 'Website & Publishing', icon: Globe,
    summary: <><strong>Website SEO</strong> improvements and <strong>search-optimised articles</strong> published across blogging platforms.</>,
    tools: [{ name: 'WordPress', logo: 'wordpress.svg' }, { name: 'Blogger', logo: 'blogger.svg' }],
    points: [
      <>Worked on SEO improvements for the company website, <strong>bbdsacc.com</strong>.</>,
      <>Wrote and published search-optimised articles on <strong>Blogger, WriteUpCafe and LiveJournal</strong>.</>,
    ],
  },
  {
    id: 'ai', title: 'AI Tool & Workflow', icon: Sparkles,
    summary: <>Use <strong>AI tools</strong> to speed up everyday work, from <strong>blog outlines</strong> and content drafts to <strong>ad creatives</strong> and image alt text.</>,
    tools: [{ name: 'ChatGPT', logo: 'chatgpt.svg' }, { name: 'Claude', logo: 'claude.svg' }, { name: 'Gemini', logo: 'gemini.png' }],
    points: [
      <>Use <strong>ChatGPT</strong>, <strong>Claude</strong> and <strong>Gemini</strong> for blog outlines, content creation and descriptive image alt text.</>,
      <>Use <strong>AI tools</strong> to produce ad creatives for Instagram, Facebook and LinkedIn faster.</>,
    ],
  },
];

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M4 16 16 4M4 4h12v12" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>;
}

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const [open, setOpen] = useState(false);
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const flipped = useRef(false);
  const backId = `skill-back-${skill.id}`;
  // After a flip, move focus to the button on the side now showing.
  useEffect(() => {
    if (!flipped.current) return;
    (open ? backButton : frontButton).current?.focus({ preventScroll: true });
  }, [open]);
  const flip = (value: boolean) => { flipped.current = true; setOpen(value); };
  return <article className={`skill-card${open ? ' is-open' : ''}`} style={{ '--i': index } as CSSProperties}>
    <div className="skill-inner">
      <div className="skill-face skill-front" inert={open}>
        <div className="skill-top">
          <span className="skill-icon"><skill.icon size={24} strokeWidth={1.6} aria-hidden="true" /></span>
          <button type="button" className="skill-toggle" ref={frontButton} aria-controls={backId}
            aria-label={`Show ${skill.title} experience`} onClick={() => flip(true)}>
            <ArrowIcon />
          </button>
        </div>
        <h3>{skill.title}</h3>
        <p className="skill-summary">{skill.summary}</p>
        <ul className="skill-tools" aria-label={`${skill.title} tools`}>
          {skill.tools.map(tool => <li key={tool.name}>
            <img src={`/tool-logos/${tool.logo}`} alt="" width="28" height="28" loading="lazy" />
            <span>{tool.name}</span>
          </li>)}
        </ul>
      </div>
      <div className="skill-face skill-back" id={backId} inert={!open}>
        <div className="skill-top">
          <span className="skill-back-label">My experience</span>
          <button type="button" className="skill-toggle skill-toggle-back" ref={backButton}
            aria-label={`Back to ${skill.title} overview`} onClick={() => flip(false)}>
            <ArrowIcon />
          </button>
        </div>
        <h3>{skill.title}</h3>
        <ul className="skill-points">{skill.points.map((point, i) => <li key={i}>{point}</li>)}</ul>
      </div>
    </div>
  </article>;
}

export function ToolsSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  // Give every card the height of the tallest one (front or back), so tool rows
  // line up and flipping a card never changes the layout.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = () => Array.from(grid.querySelectorAll<HTMLElement>('.skill-inner'));
    const equalise = () => {
      cards().forEach(el => { el.style.minHeight = ''; });
      if (getComputedStyle(grid).gridTemplateColumns.split(' ').length < 2) return;
      const tallest = Math.max(...cards().map(el => el.offsetHeight));
      cards().forEach(el => { el.style.minHeight = `${tallest}px`; });
    };
    // Only re-measure when the width changes,
    // and do it on the next frame so the observer never loops.
    let width = 0;
    let frame = 0;
    const resize = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === width) return;
      width = entry.contentRect.width;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(equalise);
    });
    resize.observe(grid);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); };
  }, []);
  return <section className="skills-section section" id="tools" aria-labelledby="tools-title">
    <div className="section-kicker"><span>What I bring to a team</span><span>Flip a card for examples ↘</span></div>
    <div className="skills-head">
      <h2 id="tools-title">Skills &amp; tools</h2>
      <p>What I do for a team, the tools I use, and where I’ve put each skill to work.</p>
    </div>
    <div className="skills-grid" ref={gridRef}>
      {skills.map((skill, index) => <SkillCard skill={skill} index={index} key={skill.id} />)}
    </div>
  </section>;
}
