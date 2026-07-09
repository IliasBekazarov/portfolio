'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLang, type Dict } from '@/lib/i18n';

const CODE = [
  [['tok-kw','const '],['tok-var','dev '],['tok-kw','= '],['tok-str','"Ilias Beknazarov"'],['',';\n']],
  [['tok-kw','const '],['tok-var','focus '],['','= [']],
  [['','  '],['tok-str','"React"'],['',', '],['tok-str','"TypeScript"'],['',', '],['tok-str','"Django"']],
  [['',']; ']],
  [['tok-kw','let '],['tok-var','status '],['','= '],['tok-str','"Open to opportunities"'],['',';']],
];

export default function AboutSection() {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const stats = [
    { value: '7+',    label: t.about.stats.projects },
    { value: '1+',    label: t.about.stats.years },
    { value: 'React', label: t.about.stats.mainStack, accent: true },
    { value: t.about.stats.openValue, label: t.about.stats.toHire, yellow: true },
  ];

  return (
    <div className="section" ref={ref}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>

          {/* ── Left: Code card + stats ──────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Code block */}
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              style={{ padding: '24px' }}
            >
              {/* Window bar */}
              <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
                {['#ff5f57','#ffbd2e','#28c840'].map(c => (
                  <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
                ))}
              </div>
              {/* Code lines */}
              <pre style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', lineHeight: 1.9, margin: 0 }}>
                {CODE.map((line, li) => (
                  <div key={li}>
                    {line.map(([cls, txt], ti) => (
                      <span key={ti} className={cls}>{txt}</span>
                    ))}
                  </div>
                ))}
              </pre>
            </motion.div>

            {/* About Me heading + text */}
            <motion.div
              className="card"
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              style={{ padding: '24px' }}
            >
              <h2 style={{ fontWeight: 900, fontSize: '2rem', fontStyle: 'italic', marginBottom: 16 }}>{t.about.title}</h2>
              <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {t.about.text}
              </p>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
            >
              {stats.map((s, i) => (
                <div key={i}>
                  <div style={{
                    fontSize: '2rem', fontWeight: 900, lineHeight: 1,
                    color: s.accent ? 'var(--accent)' : s.yellow ? 'var(--yellow)' : 'var(--text)',
                    fontStyle: 'italic',
                  }}>
                    {s.value}
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.65rem', letterSpacing: '0.15em', color: 'var(--text-2)', marginTop: 4 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Stack & Tech (skill bars) ─────────── */}
          <SkillBars inView={inView} t={t} />
        </div>
      </div>
    </div>
  );
}

const SKILLS = [
  { label: 'REACT.JS / TYPESCRIPT',    pct: 85, color: 'var(--yellow)' },
  { label: 'HTML / CSS / TAILWIND',    pct: 90, color: 'var(--accent)' },
  { label: 'PYTHON / DJANGO',          pct: 72, color: 'var(--green)' },
  { label: 'NODE.JS / EXPRESS',        pct: 68, color: '#c792ea' },
  { label: 'REST API / POSTGRESQL',    pct: 75, color: '#f78c6c' },
  { label: 'GIT / GITHUB / DOCKER',    pct: 78, color: '#61dafb' },
];

function SkillBars({ inView, t }: { inView: boolean; t: Dict }) {
  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      style={{ padding: '28px 28px 24px' }}
    >
      <div className="section-label" style={{ marginBottom: 6 }}>{t.about.coreLabel}</div>
      <h3 style={{ fontSize: '2rem', fontWeight: 900, fontStyle: 'italic', marginBottom: 28 }}>
        {t.about.stackTitle}
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        {SKILLS.map((sk, i) => (
          <div key={sk.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span className="font-mono" style={{ fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--text-2)' }}>{sk.label}</span>
              <span className="font-mono" style={{ fontSize: '0.7rem', color: sk.color }}>{sk.pct}%</span>
            </div>
            <div className="progress-track">
              <motion.div
                className="progress-fill"
                style={{ background: sk.color }}
                initial={{ width: 0 }}
                animate={inView ? { width: `${sk.pct}%` } : { width: 0 }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.08, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Tools row */}
      <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <a href="#contact" className="btn btn-solid" style={{ fontSize: '0.65rem', padding: '10px 20px' }} data-hover="true">{t.about.contactMe}</a>
        {['REACT.JS', 'TYPESCRIPT', 'DJANGO', 'NODE.JS'].map(tag => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
    </motion.div>
  );
}
