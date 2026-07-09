'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLang, type Dict } from '@/lib/i18n';

type ProjectKey = keyof Dict['projects']['items'];
type Role = keyof Dict['projects']['roles'];

interface ProjectMeta {
  key: ProjectKey;
  id: string;
  year: string;
  status: 'LIVE' | 'BETA' | 'WIP';
  role: Role;
  live?: string;
  source?: string;
  tags: string[];
}

const PROJECT_META: ProjectMeta[] = [
  {
    key: 'chef', id: '01', year: '2026', status: 'LIVE', role: 'solo',
    live: 'https://chef-control-eight.vercel.app',
    tags: ['PYTHON', 'YOLOV8', 'OPENCV', 'DJANGO + DRF', 'WEBSOCKET', 'REACT.JS', 'POSTGRESQL'],
  },
  {
    key: 'jashmen', id: '02', year: '2026', status: 'LIVE', role: 'solo',
    live: 'https://jashmen.vercel.app',
    tags: ['REACT.JS', 'NODE.JS / EXPRESS', 'JWT', 'TAILWIND CSS', 'FRAMER MOTION', 'DOCKER'],
  },
  {
    key: 'jumushtap', id: '03', year: '2026', status: 'LIVE', role: 'solo',
    live: 'https://jumush-tap.vercel.app',
    tags: ['REACT.JS', 'DJANGO + DRF', 'NODE.JS / PRISMA', 'FLUTTER', 'TAILWIND CSS'],
  },
  {
    key: 'recall', id: '04', year: '2026', status: 'LIVE', role: 'solo',
    live: 'https://test-sooty-three-83.vercel.app',
    tags: ['REACT.JS', 'TYPESCRIPT', 'SUPABASE', 'REACT QUERY', 'ZUSTAND', 'FSRS', 'VITEST'],
  },
  {
    key: 'gallery', id: '05', year: '2026', status: 'LIVE', role: 'client',
    live: 'https://aitbek-portfolio.vercel.app',
    tags: ['REACT 19', 'TYPESCRIPT', 'TAILWIND 4', 'MOTION', 'LENIS', 'VERCEL BLOB'],
  },
  {
    key: 'attendance', id: '06', year: '2025', status: 'LIVE', role: 'intern',
    source: 'https://github.com/IliasBekazarov/attendance-3',
    tags: ['PYTHON', 'DJANGO', 'REACT.JS', 'POSTGRESQL', 'REST API'],
  },
  {
    key: 'booking', id: '07', year: '2025', status: 'LIVE', role: 'team',
    source: 'https://github.com/IliasBekazarov/booking-line',
    tags: ['REACT.JS', 'JAVASCRIPT', 'REST API', 'HTML', 'CSS'],
  },
];

const STATUS_COLOR: Record<string, string> = {
  LIVE: 'var(--green)',
  BETA: 'var(--yellow)',
  WIP:  'var(--accent)',
};

const ROLE_COLOR: Record<Role, string> = {
  solo:   'var(--accent)',
  client: 'var(--yellow)',
  team:   '#c792ea',
  intern: '#f78c6c',
};

export default function ProjectsSection() {
  const { t } = useLang();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div className="section" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 40 }}
        >
          <div className="section-label" style={{ marginBottom: 12 }}>{t.projects.label}</div>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 900, fontStyle: 'italic', lineHeight: 1.05 }}>
            {t.projects.titleA}<br />
            <span className="text-outline">{t.projects.titleB}</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          {PROJECT_META.map((p, i) => {
            const item = t.projects.items[p.key];
            return (
              <motion.article
                key={p.key}
                className="card hover-lift"
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                style={{ padding: 24, display: 'flex', flexDirection: 'column' }}
              >
                {/* Top row: id + role badge + status */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="font-mono" style={{ fontSize: '0.65rem', color: 'var(--text-2)', letterSpacing: '0.1em' }}>{p.id}</span>
                    <span className="font-mono" style={{
                      fontSize: '0.56rem', letterSpacing: '0.1em',
                      color: ROLE_COLOR[p.role],
                      border: `1px solid ${ROLE_COLOR[p.role]}`,
                      borderRadius: 999, padding: '2px 8px', opacity: 0.9,
                    }}>{t.projects.roles[p.role]}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: STATUS_COLOR[p.status] }} />
                    <span className="font-mono" style={{ fontSize: '0.6rem', color: STATUS_COLOR[p.status], letterSpacing: '0.1em' }}>{p.status}</span>
                  </div>
                </div>

                {/* Category */}
                <div className="font-mono" style={{ fontSize: '0.6rem', color: 'var(--accent)', letterSpacing: '0.14em', marginBottom: 8 }}>
                  {item.category}
                </div>

                <h3 style={{ fontWeight: 900, fontSize: '1.1rem', letterSpacing: '-0.01em', marginBottom: 10, lineHeight: 1.25 }}>{item.title}</h3>
                <p style={{ color: 'var(--text-2)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: 20 }}>{item.desc}</p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
                  {p.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>

                {/* Footer: links + year */}
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border)', gap: 12,
                }}>
                  <div style={{ display: 'flex', gap: 16 }}>
                    {p.live && (
                      <a
                        href={p.live} target="_blank" rel="noopener noreferrer" data-hover="true"
                        className="font-mono"
                        style={{ fontSize: '0.62rem', letterSpacing: '0.12em', color: 'var(--green)', textDecoration: 'none' }}
                      >
                        {t.projects.liveDemo} ↗
                      </a>
                    )}
                    {p.source && (
                      <a
                        href={p.source} target="_blank" rel="noopener noreferrer" data-hover="true"
                        className="font-mono"
                        style={{ fontSize: '0.62rem', letterSpacing: '0.12em', color: 'var(--text-2)', textDecoration: 'none' }}
                      >
                        {t.projects.source} ↗
                      </a>
                    )}
                  </div>
                  <span className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-2)', letterSpacing: '0.1em' }}>{p.year}</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
