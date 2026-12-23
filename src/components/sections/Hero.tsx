import React from 'react';
import { motion } from 'framer-motion';
import atharvaPhoto from '../../assets/atharva.png';
import { useIsMobile, useIsTablet } from '../../hooks/useMediaQuery';

const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const delays = [0.2, 0.35, 0.5, 0.65, 0.8];

export const Hero: React.FC = () => {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();

  const sectionStyle: React.CSSProperties = {
    minHeight: isMobile ? 'auto' : '100vh',
    display: 'grid',
    gridTemplateColumns: isMobile ? '1fr' : 'minmax(0, 1.1fr) minmax(260px, 0.9fr)',
    alignItems: 'center',
    padding: isMobile ? '0 1.25rem' : isTablet ? '0 2rem' : '0 4rem',
    paddingTop: isMobile ? 112 : 100,
    paddingBottom: isMobile ? '4.5rem' : '3rem',
    position: 'relative',
    overflow: 'hidden',
    background: 'var(--cream)',
    textAlign: isMobile ? 'left' : 'left',
    columnGap: isMobile ? 0 : 'clamp(2rem, 5vw, 6rem)',
    rowGap: isMobile ? '2.75rem' : '2rem',
  };

  return (
    <section id="hero" style={sectionStyle}>
      <div style={styles.bgLines} aria-hidden="true">
        <svg viewBox="0 0 600 800" fill="none" style={styles.bgSvg}>
          {[0, 100, 200, 300, 400, 500].map((x) => (
            <line key={x} x1={x} y1={0} x2={600} y2={800 - x} stroke="#0D1B2A" strokeWidth="0.5" />
          ))}
          {[130, 200, 280].map((r) => (
            <circle key={r} cx={300} cy={400} r={r} stroke="#0D1B2A" strokeWidth="0.5" />
          ))}
        </svg>
      </div>

      <div style={styles.content}>
        <motion.p
          style={{ ...styles.label, justifyContent: 'flex-start' }}
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: delays[0] }}
        >
          SDET &amp; Automation Engineer
        </motion.p>

        <motion.h1
          style={{ ...styles.name, fontSize: isMobile ? 'clamp(3.7rem, 17vw, 5rem)' : 'clamp(3.5rem, 5.5vw, 5.5rem)' }}
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: delays[1] }}
        >
          Atharva<em style={styles.nameItalic}>Garud</em>
        </motion.h1>

        <motion.p style={styles.title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: delays[2] }}>
          ISTQB Certified &nbsp;·&nbsp; Payments &amp; Fintech &nbsp;·&nbsp; Pune, India
        </motion.p>

        <motion.p
          style={{ ...styles.desc, fontSize: isMobile ? '0.98rem' : '1rem', margin: isMobile ? '0 0 2rem' : '0 0 2.5rem' }}
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: delays[3] }}
        >
          ISTQB-certified SDET and Automation Engineer with 2+ years of experience in software testing and payment transaction validation across Mastercard, VISA, CUP, Diners Club, and JCB. Built automation and data-extraction workflows covering 30+ daily payment flow types, reducing validation and reporting time from 90 minutes to 30 minutes per flow. Additional experience developing RAG-based applications and LLM integrations using LangChain, ChromaDB, and FastAPI.
        </motion.p>

        <motion.div
          style={{
            ...styles.actions,
            flexDirection: isMobile ? 'column' : 'row',
            alignItems: isMobile ? 'stretch' : 'center',
          }}
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: delays[4] }}
        >
          <a href="#experience" onClick={(e) => scrollTo(e, '#experience')} style={{ ...styles.btnPrimary, width: isMobile ? '100%' : 'auto', textAlign: 'center' }}>
            View Experience
          </a>
          <a href="/Atharva_Garud_Resume.pdf" target="_blank" rel="noopener noreferrer" style={{ ...styles.btnSecondary, width: isMobile ? '100%' : 'auto', textAlign: 'center' }}>
            ↗ View Resume
          </a>
          <a href="mailto:atharvag289@gmail.com" style={styles.btnGhost}>
            Get in Touch →
          </a>
        </motion.div>
      </div>

      <motion.div
        style={{
          ...styles.visual,
          marginTop: isMobile ? '0.25rem' : 0,
          padding: isMobile ? '0 1rem 1rem 0' : '0 2rem 2rem 0',
        }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <div
          style={{
            ...styles.photoFrame,
            width: isMobile ? 'min(72vw, 280px)' : isTablet ? 260 : 340,
            height: isMobile ? 'min(88vw, 340px)' : isTablet ? 320 : 420,
          }}
        >
          <div style={styles.photoInner}>
            <img src={atharvaPhoto} alt="Portrait of Atharva Garud" style={styles.photo} />
          </div>
          <div
            style={{
              ...styles.statBadge,
              bottom: isMobile ? '-1rem' : '-2rem',
              right: isMobile ? '-1rem' : '-2rem',
              padding: isMobile ? '0.9rem 1.15rem' : '1.25rem 1.75rem',
            }}
          >
            <div style={styles.statNum}>90<span style={{ fontSize: '1.2rem' }}>%+</span></div>
            <div style={styles.statLabel}>Test Coverage</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  bgLines: { position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' },
  bgSvg: { position: 'absolute', top: 0, right: 0, width: '55%', height: '100%', opacity: 0.06 },
  content: { position: 'relative', zIndex: 2, minWidth: 0 },
  label: {
    fontFamily: 'var(--mono)', fontSize: '0.68rem', letterSpacing: '0.15em',
    textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem',
    display: 'flex', alignItems: 'center', gap: '0.75rem',
  },
  name: {
    fontFamily: 'var(--serif)', fontWeight: 300, lineHeight: 1.08,
    color: 'var(--navy)', marginBottom: '0.3rem',
  },
  nameItalic: { fontStyle: 'italic', color: 'var(--navy-light)', display: 'block' },
  title: {
    fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em',
    textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '1.75rem', marginTop: '0.75rem',
    lineHeight: 1.8,
  },
  desc: { fontSize: '1rem', color: 'var(--muted)', maxWidth: 540, lineHeight: 1.85 },
  actions: { display: 'flex', gap: '0.85rem', flexWrap: 'wrap' },
  btnPrimary: {
    fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em',
    textTransform: 'uppercase', textDecoration: 'none', background: 'var(--navy)',
    color: 'var(--cream)', padding: '0.85rem 2rem', display: 'inline-block',
  },
  btnSecondary: {
    fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em',
    textTransform: 'uppercase', textDecoration: 'none', color: 'var(--navy)',
    border: '1px solid rgba(13,27,42,0.22)', padding: '0.85rem 1.5rem', display: 'inline-block',
  },
  btnGhost: {
    fontFamily: 'var(--mono)', fontSize: '0.72rem', letterSpacing: '0.1em',
    textTransform: 'uppercase', textDecoration: 'none', color: 'var(--navy)',
    borderBottom: '1px solid rgba(13,27,42,0.22)', paddingBottom: 2,
    alignSelf: 'flex-start',
  },
  visual: { display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', minWidth: 0 },
  photoFrame: { position: 'relative', maxWidth: '100%' },
  photoInner: { position: 'relative', zIndex: 1, width: '100%', height: '100%', background: 'var(--cream-dark)', overflow: 'hidden' },
  photo: { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' },
  statBadge: { position: 'absolute', background: '#101B2A', color: '#F2F7FF', border: '1px solid rgba(0,229,255,0.45)', boxShadow: '0 14px 36px rgba(0,0,0,0.38)', zIndex: 2 },
  statNum: { fontFamily: 'var(--serif)', fontSize: '2.2rem', fontWeight: 300, lineHeight: 1, color: 'var(--gold-light)' },
  statLabel: { fontFamily: 'var(--mono)', fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C8D5E5', marginTop: '0.25rem' },
};
