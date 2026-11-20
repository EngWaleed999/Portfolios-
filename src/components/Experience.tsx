import React from 'react';
import { experiencesData } from '../data/experiences';
import { Briefcase, CheckCircle2, ShieldAlert, Cpu, Terminal } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="section">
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
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              color: 'var(--accent-emerald)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              marginBottom: '1rem'
            }}
          >
            <Briefcase size={14} />
            <span>PRODUCTION EXPERIENCE & ARCHITECTURE</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '1rem' }}>
            الخبرات العملية وهندسة المنظومات
          </h2>
          <p style={{ fontSize: '1.1rem' }}>
            خبرة ميدانية موثقة في تصميم خوادم الإنتاج، إدارة معضلات المعالجة غير المتزامنة، وحماية النظم من سباقات التزامن.
          </p>
        </div>

        {/* Experience Timeline Item */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {experiencesData.map((exp) => (
            <div
              key={exp.id}
              className="arch-card"
              style={{
                padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                border: '1px solid var(--border-accent)',
                background: 'linear-gradient(180deg, #121624 0%, #0d101a 100%)'
              }}
            >
              {/* Header Info */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  paddingBottom: '1.5rem',
                  marginBottom: '1.75rem',
                  borderBottom: '1px solid var(--border-subtle)'
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.82rem',
                      color: 'var(--accent-cyan)',
                      background: 'var(--accent-cyan-glow)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '4px',
                      border: '1px solid var(--border-highlight)'
                    }}
                  >
                    {exp.type}
                  </span>
                  <h3 style={{ fontSize: '1.65rem', marginTop: '0.5rem', color: 'var(--text-pure)' }}>
                    {exp.role}
                  </h3>
                  <div style={{ fontSize: '1rem', color: 'var(--accent-emerald)', fontWeight: 600, marginTop: '0.25rem' }}>
                    {exp.company}
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    background: 'var(--bg-surface-elevated)',
                    padding: '0.45rem 1rem',
                    borderRadius: 'var(--radius-pill)',
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  {exp.period}
                </div>
              </div>

              {/* Summary */}
              <p style={{ fontSize: '1.05rem', color: 'var(--text-primary)', lineHeight: 1.8, marginBottom: '2rem' }}>
                {exp.summary}
              </p>

              {/* 3 Real Technical Solutions & Challenges Grid */}
              <div style={{ marginBottom: '2.25rem' }}>
                <div
                  style={{
                    fontSize: '0.9rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--accent-cyan)',
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <Cpu size={16} />
                  <span>// ARCHITECTURAL CHALLENGES & SOLUTIONS SOLVED:</span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '1.25rem'
                  }}
                >
                  {exp.technicalSolutions.map((sol, sIdx) => (
                    <div
                      key={sIdx}
                      style={{
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '1.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '0.75rem'
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: '0.8rem',
                            color: '#EF4444',
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            marginBottom: '0.4rem'
                          }}
                        >
                          <ShieldAlert size={14} />
                          <span>التحدي التقني:</span>
                        </div>
                        <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                          {sol.challenge}
                        </p>
                      </div>

                      <div style={{ paddingTop: '0.65rem', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                        <div
                          style={{
                            fontSize: '0.8rem',
                            color: 'var(--accent-cyan)',
                            fontWeight: 700,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            marginBottom: '0.35rem'
                          }}
                        >
                          <Terminal size={14} />
                          <span>الحل الهندسي:</span>
                        </div>
                        <p style={{ fontSize: '0.86rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                          {sol.solution}
                        </p>
                      </div>

                      <div
                        style={{
                          background: 'rgba(16, 185, 129, 0.08)',
                          padding: '0.45rem 0.75rem',
                          borderRadius: '4px',
                          border: '1px solid rgba(16, 185, 129, 0.2)',
                          fontSize: '0.78rem',
                          color: 'var(--accent-emerald)',
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        الأثر: {sol.impact}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Responsibilities List */}
              <div style={{ marginBottom: '2rem' }}>
                <div
                  style={{
                    fontSize: '0.9rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--text-secondary)',
                    marginBottom: '1rem'
                  }}
                >
                  // DETAILED RESPONSIBILITIES:
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                    gap: '0.85rem'
                  }}
                >
                  {exp.responsibilities.map((resp, rIdx) => (
                    <div
                      key={rIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'start',
                        gap: '0.65rem',
                        fontSize: '0.92rem',
                        color: 'var(--text-secondary)'
                      }}
                    >
                      <CheckCircle2 size={16} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: '0.25rem' }} />
                      <span style={{ lineHeight: 1.6 }}>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Stack */}
              <div
                style={{
                  paddingTop: '1.25rem',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  alignItems: 'center'
                }}
              >
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  INFRASTRUCTURE:
                </span>
                {exp.architectureStack.map((tech, tIdx) => (
                  <span key={tIdx} className="tech-badge highlight">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
