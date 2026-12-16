'use client';
import { Fragment, useEffect, useRef, type CSSProperties } from 'react';

// One continuous paragraph. Every fact here also appears elsewhere on the site.
const about = 'I’m Bilal Muhazzin, a digital marketing specialist in Mangaluru, Karnataka. I help local businesses get found online and win more enquiries through local SEO, Google Business Profile optimisation, Google Ads, and Meta Ads on Facebook and Instagram. I work full-time at Komquest Solutions and freelance for One Planet Technologies, running social media and lead-generation campaigns for businesses in India and Saudi Arabia. With a commerce degree and an upGrad certificate in digital marketing, I track lead costs and results, then adjust targeting and budgets based on what the numbers show.';
const words = about.split(' ');

const clamp = (value: number) => Math.min(1, Math.max(0, value));

// While About is pinned to the screen, its title fills in from an outline, the paragraph lights up
// word by word and the button appears; then Services slides up over it (see globals.css).
// Everything is fully visible without JavaScript or with reduced motion.
export function AboutSection() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const reset = () => {
      el.removeAttribute('data-cta-hidden');
      ['--fill', '--reveal', '--btn'].forEach(name => el.style.removeProperty(name));
    };
    const update = () => {
      frame = 0;
      if (reduced.matches) { reset(); return; }
      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      // 0 when the title enters from the bottom, 1 just before Services starts to cover it.
      const start = vh * 0.75;
      const end = -(rect.height - 2 * vh);
      const progress = clamp((start - rect.top) / (start - end));
      el.style.setProperty('--fill', clamp((progress - 0.24) / 0.24).toFixed(3));
      el.style.setProperty('--reveal', clamp((progress - 0.46) / 0.36).toFixed(4));
      const btn = clamp((progress - 0.84) / 0.12);
      el.style.setProperty('--btn', btn.toFixed(3));
      el.toggleAttribute('data-cta-hidden', btn < 0.5);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener('change', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduced.removeEventListener('change', schedule);
    };
  }, []);

  return <section className="about section" id="about" aria-labelledby="about-title" ref={section}>
    <div className="about-stage">
      <h2 className="outline-title about-title" id="about-title">ABOUT ME</h2>
      <p className="about-text" style={{ '--n': words.length } as CSSProperties}>
        {words.map((word, i) => <Fragment key={i}>
          <span className="about-word" style={{ '--i': i } as CSSProperties}>{word}</span>{i < words.length - 1 && ' '}
        </Fragment>)}
      </p>
      <a className="button about-cta" href="#contact">Contact me <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg></a>
    </div>
  </section>;
}
