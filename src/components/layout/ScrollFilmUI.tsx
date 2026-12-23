import React, { useEffect, useRef, useState } from 'react';

const CHAPTERS = [
  { id: 'hero', label: 'SDET & Automation Engineer', short: '01' },
  { id: 'about', label: 'About', short: '02' },
  { id: 'experience', label: 'Experience', short: '03' },
  { id: 'skills', label: 'Technical Skills', short: '04' },
  { id: 'projects', label: 'Projects', short: '05' },
  { id: 'certifications', label: 'Education & Certifications', short: '06' },
  { id: 'contact', label: 'Get in Touch', short: '07' },
];

const WHEEL_ITEMS = CHAPTERS.map((chapter, index) => {
  const angle = (index * 360) / CHAPTERS.length - 90;
  const radians = (angle * Math.PI) / 180;
  const radius = 108;
  return { ...chapter, x: Math.cos(radians) * radius, y: Math.sin(radians) * radius };
});

export const ScrollFilmUI: React.FC = () => {
  const [active, setActive] = useState(0);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    let previousActive = -1;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        if (progressRef.current) progressRef.current.style.transform = 'scaleX(' + progress + ')';
        const marker = window.innerHeight * 0.42;
        let nextActive = 0;
        for (let index = 0; index < CHAPTERS.length; index += 1) {
          const section = document.getElementById(CHAPTERS[index].id);
          if (section && section.getBoundingClientRect().top <= marker) nextActive = index;
        }
        if (nextActive !== previousActive) { previousActive = nextActive; setActive(nextActive); }
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { if (frame) cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    setPinnedOpen(false);
  };

  return (
    <>
      <div className="scroll-film-progress" aria-hidden="true"><span ref={progressRef} /></div>
      <aside className={'chapter-wheel-shell' + (pinnedOpen ? ' chapter-wheel-pinned' : '')} aria-label="Section navigation">
        <button className="chapter-wheel-handle" type="button" aria-label={pinnedOpen ? 'Close section navigation' : 'Open section navigation'} aria-expanded={pinnedOpen} onClick={() => setPinnedOpen((open) => !open)}>
          <span className="chapter-wheel-handle-icon" aria-hidden="true">{pinnedOpen ? '›' : '‹'}</span>
          <span className="chapter-wheel-handle-text">CHAPTERS</span>
        </button>
        <div className="chapter-wheel">
          <div className="chapter-wheel-heading"><span>PORTFOLIO / CHAPTERS</span><strong>{CHAPTERS[active].short}<i>/</i>07</strong></div>
          <div className="chapter-wheel-stage">
            <div className="chapter-wheel-segment-ring" aria-hidden="true" />
            <div className="chapter-wheel-center" aria-live="polite"><span>NOW VIEWING</span><strong>{CHAPTERS[active].label}</strong><small>CHAPTER {CHAPTERS[active].short}</small></div>
            {WHEEL_ITEMS.map((chapter, index) => {
              const selected = active === index;
              return <button key={chapter.id} type="button" className={'chapter-wheel-node ' + (selected ? 'chapter-wheel-node-active' : '')} style={{ '--wheel-x': chapter.x + 'px', '--wheel-y': chapter.y + 'px' } as React.CSSProperties} aria-label={'Go to ' + chapter.label} aria-current={selected ? 'location' : undefined} onClick={() => jump(chapter.id)}><span className="chapter-wheel-node-number">{chapter.short}</span><span className="chapter-wheel-node-label">{chapter.label}</span></button>;
            })}
          </div>
          <div className="chapter-wheel-footer"><span>SELECT A SECTION</span><span>SCROLL TO EXPLORE</span></div>
        </div>
      </aside>
      {active === 0 && <button className="scroll-film-cue" type="button" onClick={() => jump('about')}><span>Scroll to explore</span><i /></button>}
    </>
  );
};