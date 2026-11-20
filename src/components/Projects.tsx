import React from 'react';
import { projectsData } from '../data/projects';
import { ByanShowcase } from './ByanShowcase';
import {  ExternalLink, Cpu, CheckCircle2, Layers } from 'lucide-react';

export const Projects: React.FC = () => {
  const byanProject = projectsData.find((p) => p.id === 'byan-app');
  const otherProjects = projectsData.filter((p) => p.id !== 'byan-app');

  return (
    <section id="projects" className="section" style={{ background: 'rgba(10, 13, 20, 0.4)' }}>
      <div className="container">
        {/* Section Heading */}
        <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 4rem auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-pill)',
              background: 'rgba(0, 210, 255, 0.08)',
              border: '1px solid var(--border-highlight)',
              color: 'var(--accent-cyan)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              marginBottom: '1rem'
            }}
          >
            <Layers size={14} />
            <span>PORTFOLIO & ARCHITECTURE SHOWCASE</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '1rem' }}>
            أعمالي ومشاريعي البرمجية
          </h2>
          <p style={{ fontSize: '1.1rem' }}>
            مزيج متكامل من تطوير تطبيقات إنتاجية حقيقية للعملاء، إلى هندسة خدمات خلفية مستقلة (Microservices)
            تتحمل أعباء التزامن والأمان العالي.
          </p>
        </div>

        {/* Highlighted Project: Byan App */}
        {byanProject && (
          <div style={{ marginBottom: '4.5rem' }}>
            <ByanShowcase project={byanProject} />
          </div>
        )}

        {/* Backend Microservices & Fullstack Work */}
        <div style={{ marginBottom: '2rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.75rem'
            }}
          >
            <Cpu size={22} color="var(--accent-cyan)" />
            <h3 style={{ fontSize: '1.5rem', color: 'var(--text-pure)' }}>
              خدمات الخوادم الخلفية والأنظمة المستقلة (Backend Services)
            </h3>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
              gap: '1.75rem'
            }}
          >
            {otherProjects.map((project) => (
              <div
                key={project.id}
                className="arch-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '2rem'
                }}
              >
                <div>
                  {/* Card Header */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      marginBottom: '1.25rem',
                      gap: '0.5rem'
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--accent-cyan)',
                          background: 'rgba(0, 210, 255, 0.1)',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '4px',
                          border: '1px solid var(--border-highlight)'
                        }}
                      >
                        {project.badge}
                      </span>
                      <h4
                        style={{
                          fontSize: '1.35rem',
                          marginTop: '0.65rem',
                          color: 'var(--text-pure)'
                        }}
                      >
                        {project.title}
                      </h4>
                    </div>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          color: 'var(--text-muted)',
                          padding: '0.4rem',
                          borderRadius: '6px',
                          background: 'var(--bg-surface-elevated)'
                        }}
                        title="عرض الكود على GitHub"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>

                  {/* Subtitle & Description */}
                  <p
                    style={{
                      fontSize: '0.92rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.7,
                      marginBottom: '1.5rem'
                    }}
                  >
                    {project.description}
                  </p>

                  {/* Highlights Bullet points */}
                  <div style={{ marginBottom: '1.75rem' }}>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--accent-cyan)',
                        marginBottom: '0.75rem'
                      }}
                    >
                      // KEY ENGINEERING HIGHLIGHTS:
                    </div>
                    <ul
                      style={{
                        listStyle: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.65rem'
                      }}
                    >
                      {project.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'start',
                            gap: '0.5rem',
                            fontSize: '0.88rem',
                            color: 'var(--text-primary)'
                          }}
                        >
                          <CheckCircle2
                            size={16}
                            color="var(--accent-emerald)"
                            style={{ flexShrink: 0, marginTop: '0.2rem' }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack Footer */}
                <div
                  style={{
                    paddingTop: '1.25rem',
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.45rem'
                  }}
                >
                  {project.stack.map((tech, idx) => (
                    <span key={idx} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
