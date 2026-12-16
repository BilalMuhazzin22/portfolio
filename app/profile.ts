export const linkedin = 'https://www.linkedin.com/in/bilal-muhazzin22/';
// The live site is on GitHub Pages. Set NEXT_PUBLIC_SITE_URL at build time to publish under another address.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://bilalmuhazzin22.github.io').replace(/\/$/, '');
export const email = 'bilalmuhazzin650@gmail.com';
export const phone = { display: '+91 70192 28564', href: 'tel:+917019228564', schema: '+91-7019228564' };
export const lastUpdated = { iso: '2026-12-16', label: 'December 2026' };
export const experiences = [
  {
    company: 'Komquest Solutions', role: 'Digital Marketing Specialist', type: 'Full-time', start: 'Jul 2026', end: 'Present', current: true,
    summary: 'Handle keyword research, on-page SEO, Google Ads and Meta Ads campaigns, and content calendars for client accounts across multiple industries.',
    points: [
      'Research keywords and optimise on-page content to support organic search visibility.',
      'Plan and manage Google Ads and Meta Ads campaigns, including audience targeting, keyword selection, budgets and performance optimisation.',
      'Coordinate content calendars and social media publishing across client accounts.',
      'Review campaign results and adjust targeting, content and budgets based on performance data.'
    ], skills: ['Keyword research', 'On-page SEO', 'Google Ads', 'Meta Ads']
  },
  {
    company: 'One Planet Technologies LLP', role: 'Social Media Manager', type: 'Freelance', start: 'Jun 2026', end: 'Present', current: true,
    summary: 'Manage social media and digital campaigns for OnePlanet360, a technology agency serving India and Saudi Arabia.',
    points: [
      'Plan and execute Facebook and Instagram lead-generation campaigns, including campaigns that direct enquiries to WhatsApp.',
      'Manage WhatsApp marketing and CRM automation to support lead follow-up.',
      'Create advertising assets using Adobe Express and AI tools, and manage content across Instagram, Facebook and LinkedIn.',
      'Support branding, SEO and content planning for client acquisition.'
    ], skills: ['Lead generation', 'WhatsApp marketing', 'CRM automation', 'Adobe Express'], result: '₹27.91', resultLabel: 'Cost per WhatsApp lead',
  },
  {
    company: 'Bluebird Data Solutions Pvt. Ltd.', role: 'Digital Marketing Executive', type: 'Freelance', start: 'May 2026', end: 'Jul 2026', current: false,
    summary: 'Planned Instagram content, set up Meta Ads and worked on website SEO for a BPO and accounting services firm that serves startups and small businesses.',
    points: [
      'Planned Instagram content and publishing calendars, and set up and optimised Meta Ads campaigns.',
      'Worked on SEO improvements for the company website, bbdsacc.com.',
      'Designed and launched a programme marketing campaign targeting students and graduates in Karnataka and Kerala.',
      'Produced branded post templates and promotional flyers in Canva.'
    ], skills: ['Social media planning', 'Meta Ads', 'Website SEO', 'Canva']
  },
  {
    company: 'OneCity Technologies Pvt. Ltd.', role: 'Search Engine Optimization Executive', type: 'Full-time', start: 'Feb 2026', end: 'May 2026', current: false,
    summary: 'Delivered local SEO, off-page SEO and content publishing for educational and commercial clients in India and the Gulf region.',
    points: [
      'Implemented local SEO activities around target keywords and maintained consistent business names, addresses and phone numbers across local listings.',
      'Managed business directory submissions, profile creation and content distribution as part of off-page SEO campaigns.',
      'Wrote and published search-optimised articles on platforms including Blogger, WriteUpCafe and LiveJournal.',
      'Used AI tools to support blog outlines, content creation and descriptive image alt text.'
    ], skills: ['Local SEO', 'Off-page SEO', 'Content publishing', 'Business listings']
  },
  {
    company: 'Nexus Select Trust', role: 'Marketing Intern', type: 'Internship', start: 'Jun 2024', end: 'Aug 2024', current: false,
    summary: 'Completed a marketing internship in Mangaluru covering product marketing and marketing management.',
    points: [], skills: ['Product marketing', 'Marketing management']
  }
];
