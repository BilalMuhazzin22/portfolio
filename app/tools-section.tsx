'use client';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Bot, FileSpreadsheet, Globe, Megaphone, Search, Share2, type LucideIcon } from 'lucide-react';
import { SwipeRow } from './swipe-row';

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
    id: 'paid', title: 'Paid advertising', icon: Megaphone,
    summary: <>Plan and manage Google Ads and Meta Ads campaigns for client accounts, from audience targeting and keyword selection to budgets and ongoing optimisation.</>,
    tools: [{ name: 'Google Ads', logo: 'google-ads.svg' }, { name: 'Meta Ads', logo: 'meta.svg' }],
    points: [
      <>Ran Performance Max campaigns for two retailers in Saudi Arabia. At one, weekly direction requests and calls went from 77 in the launch week to 170 in the best week.</>,
      <>Ran Facebook and Instagram lead-generation campaigns for OnePlanet360, reaching a <strong>₹27.91 cost per WhatsApp lead</strong>.</>,
      <>Set up and optimised Meta Ads for Bluebird Data Solutions, including a programme campaign for students in Karnataka and Kerala.</>,
    ],
  },
  {
    id: 'seo', title: 'SEO & local search', icon: Search,
    summary: <>Keyword research, on-page optimisation and local SEO for educational and commercial clients in India and the Gulf region.</>,
    tools: [
      { name: 'Search Console', logo: 'search-console.svg' }, { name: 'Semrush', logo: 'semrush.svg' },
      { name: 'Ubersuggest', logo: 'ubersuggest.svg' }, { name: 'Business Profile', logo: 'google-business.svg' },
    ],
    points: [
      <>Research keywords and optimise on-page content to support organic search visibility.</>,
      <>Kept business names, addresses and phone numbers consistent across local listings.</>,
      <>Managed directory submissions, profile creation and content distribution for off-page SEO campaigns.</>,
    ],
  },
  {
    id: 'reporting', title: 'Analytics & reporting', icon: FileSpreadsheet,
    summary: <>Track lead costs, campaign results and performance trends, and adjust budgets based on what the numbers show.</>,
    tools: [{ name: 'Excel', logo: 'excel.svg' }, { name: 'Google Sheets', logo: 'google-sheets.svg' }, { name: 'GA4', logo: 'google-analytics.svg' }],
    points: [
      <>Compared Arabic and English Performance Max ads: the Arabic ads drove 135 customer actions against 69 in the first 12 days.</>,
      <>Keep campaign numbers organised in Excel and Google Sheets so results are easy to compare over time.</>,
      <>Use GA4 to follow website traffic from ads and search.</>,
      <>Trained in performance tracking and A/B testing of ad creatives through upGrad.</>,
    ],
  },
  {
    id: 'social', title: 'Social media & content', icon: Share2,
    summary: <>Content calendars, social copy and branded creatives across Instagram, Facebook and LinkedIn.</>,
    tools: [{ name: 'Canva', logo: 'canva.svg' }, { name: 'Adobe Express', logo: 'adobe-express.png' }],
    points: [
      <>Coordinate content calendars and social media publishing across client accounts.</>,
      <>Create advertising assets with Adobe Express and AI tools for Instagram, Facebook and LinkedIn.</>,
      <>Produced branded post templates and promotional flyers in Canva.</>,
    ],
  },
  {
    id: 'web', title: 'Website & publishing', icon: Globe,
    summary: <>Website SEO improvements and search-optimised articles published across blogging platforms.</>,
    tools: [{ name: 'WordPress', logo: 'wordpress.svg' }, { name: 'Blogger', logo: 'blogger.svg' }],
    points: [
      <>Worked on SEO improvements for the company website, bbdsacc.com.</>,
      <>Wrote and published search-optimised articles on Blogger, WriteUpCafe and LiveJournal.</>,
    ],
  },
  {
    id: 'ai', title: 'AI tool & workflow', icon: Bot,
    summary: <>Use AI tools to speed up everyday work, from blog outlines and content drafts to ad creatives and image alt text.</>,
    tools: [{ name: 'ChatGPT', logo: 'chatgpt.svg' }, { name: 'Claude', logo: 'claude.svg' }, { name: 'Gemini', logo: 'gemini.png' }],
    points: [
      <>Use ChatGPT, Claude and Gemini for blog outlines, content creation and descriptive image alt text.</>,
      <>Use AI tools to produce ad creatives for Instagram, Facebook and LinkedIn faster.</>,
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
  const gridRef = useRef<HTMLElement>(null);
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
    <div className="section-kicker"><span>{skills.length} skill areas</span><span>{skills.reduce((total, skill) => total + skill.tools.length, 0)} tools</span></div>
    <div className="skills-head">
      <h2 id="tools-title">Skills &amp; tools</h2>
      <p>The work I do, the tools I use for it, and where I’ve used each skill. Flip a card to see examples.</p>
    </div>
    <SwipeRow className="skills-grid" rowRef={gridRef} label="Skills and tools" itemLabel="skill">
      {skills.map((skill, index) => <SkillCard skill={skill} index={index} key={skill.id} />)}
    </SwipeRow>
  </section>;
}
