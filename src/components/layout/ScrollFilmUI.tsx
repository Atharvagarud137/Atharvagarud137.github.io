import React, { useEffect, useRef, useState } from 'react';

export const ScrollFilmUI: React.FC = () => {
  const [showCue, setShowCue] = useState(true);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        if (progressRef.current) progressRef.current.style.transform = 'scaleX(' + progress + ')';
        setShowCue(window.scrollY < 120);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { if (frame) cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const jumpToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <>
      <div className="scroll-film-progress" aria-hidden="true"><span ref={progressRef} /></div>
      {showCue && <button className="scroll-film-cue" type="button" onClick={jumpToAbout}><span>Scroll to explore</span><i /></button>}
    </>
  );
};