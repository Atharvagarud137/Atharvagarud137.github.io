import React, { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'hero', label: 'Overview', short: '01' },
  { id: 'about', label: 'Profile', short: '02' },
  { id: 'experience', label: 'Experience', short: '03' },
  { id: 'skills', label: 'Toolkit', short: '04' },
  { id: 'projects', label: 'Selected work', short: '05' },
  { id: 'certifications', label: 'Credentials', short: '06' },
  { id: 'contact', label: 'Contact', short: '07' },
];

export const ScrollFilmUI: React.FC = () => {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
        setVisible(window.scrollY > 220);
        const marker = window.innerHeight * 0.42;
        let current = 0;
        CHAPTERS.forEach((chapter, index) => {
          const node = document.getElementById(chapter.id);
          if (node && node.getBoundingClientRect().top <= marker) current = index;
        });
        setActive(current);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  return (
    <>
      <div className="scroll-film-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
      <aside className={`chapter-rail ${visible ? 'chapter-rail-visible' : ''}`} aria-label="Portfolio chapters">
        <div className="chapter-rail-count"><span>{CHAPTERS[active].short}</span><i />07</div>
        <nav>{CHAPTERS.map((chapter, index) => <button key={chapter.id} type="button" className={active === index ? 'chapter-active' : ''} aria-label={`Go to ${chapter.label}`} aria-current={active === index ? 'location' : undefined} onClick={() => jump(chapter.id)}><span className="chapter-dot" /><span className="chapter-name">{chapter.label}</span></button>)}</nav>
      </aside>
      {active === 0 && <button className="scroll-film-cue" type="button" onClick={() => jump('about')}><span>Scroll to explore</span><i /></button>}
    </>
  );
};
