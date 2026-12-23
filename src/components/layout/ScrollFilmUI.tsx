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
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const wheelItems = CHAPTERS.map((chapter, index) => {
    const angle = (index - active) * (360 / CHAPTERS.length);
    return { ...chapter, index, angle };
  });

  return (
    <>
      <div className="scroll-film-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
      <aside className={`chapter-wheel ${visible ? 'chapter-wheel-visible' : ''}`} aria-label="Portfolio chapter navigation">
        <div className="chapter-wheel-heading">
          <span>PORTFOLIO INDEX</span>
          <strong>{CHAPTERS[active].short}<i>/</i>07</strong>
        </div>
        <div className="chapter-wheel-stage">
          <div className="chapter-wheel-orbit" aria-hidden="true" />
          <div className="chapter-wheel-center">
            <span>NOW VIEWING</span>
            <strong>{CHAPTERS[active].label}</strong>
            <small>{CHAPTERS[active].short} / 07</small>
          </div>
          {wheelItems.map((chapter) => {
            const radians = (chapter.angle * Math.PI) / 180;
            const radius = 91;
            const x = Math.sin(radians) * radius;
            const y = -Math.cos(radians) * radius;
            const selected = active === chapter.index;
            return (
              <button
                key={chapter.id}
                type="button"
                className={`chapter-wheel-node ${selected ? 'chapter-wheel-node-active' : ''}`}
                style={{ '--wheel-x': `${x}px`, '--wheel-y': `${y}px` } as React.CSSProperties}
                aria-label={`Go to chapter ${chapter.short}: ${chapter.label}`}
                aria-current={selected ? 'location' : undefined}
                onClick={() => jump(chapter.id)}
              >
                <span className="chapter-wheel-node-number">{chapter.short}</span>
                <span className="chapter-wheel-node-dot" />
                <span className="chapter-wheel-node-label">{chapter.label}</span>
              </button>
            );
          })}
        </div>
        <div className="chapter-wheel-footer"><span>SCROLL TO NAVIGATE</span><span>{Math.round(progress * 100)}%</span></div>
      </aside>
      {active === 0 && <button className="scroll-film-cue" type="button" onClick={() => jump('about')}><span>Scroll to explore</span><i /></button>}
    </>
  );
};
