import React from 'react';
import { skillsData } from '../data/skills';
import { Server, Database, ShieldCheck, Layout, Cpu, Terminal } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Server: <Server size={22} color="var(--accent-cyan)" />,
  Database: <Database size={22} color="var(--accent-emerald)" />,
  ShieldCheck: <ShieldCheck size={22} color="#F59E0B" />,
  Layout: <Layout size={22} color="#A78BFA" />,
  Cpu: <Cpu size={22} color="#38BDF8" />
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="section" style={{ background: 'rgba(10, 13, 20, 0.6)' }}>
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
            <Terminal size={14} />
            <span>TECHNICAL CAPABILITIES & PROFICIENCY</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '1rem' }}>
            المهارات والترسانة التقنية
          </h2>
          <p style={{ fontSize: '1.1rem' }}>
            تركيز هندسي على عمق الأدوات، معايير المعمارية النظيفة (SOLID)، والحماية من الثغرات، مع تمكن عالي من النظم الإنتاجية.
          </p>
        </div>

        {/* Skills Categories Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '1.75rem'
          }}
        >
          {skillsData.map((category, cIdx) => (
            <div
              key={cIdx}
              className="arch-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div>
                {/* Category Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    marginBottom: '0.75rem'
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-surface-elevated)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {iconMap[category.iconName] || <Server size={22} />}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-pure)' }}>{category.category}</h3>
                  </div>
                </div>

                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                  {category.description}
                </p>

                {/* Skills Chips */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      style={{
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 'var(--radius-sm)',
                        padding: '0.65rem 0.85rem',
                        transition: 'all var(--transition-fast)'
                      }}
                      className="skill-item"
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                        <span
                          style={{
                            fontWeight: 600,
                            color: skill.highlight ? 'var(--text-pure)' : 'var(--text-primary)',
                            fontSize: '0.92rem'
                          }}
                        >
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span
                            style={{
                              fontSize: '0.68rem',
                              fontFamily: 'var(--font-mono)',
                              background: 'var(--accent-cyan-glow)',
                              color: 'var(--accent-cyan)',
                              padding: '0.15rem 0.45rem',
                              borderRadius: '4px',
                              border: '1px solid var(--border-highlight)'
                            }}
                          >
                            CORE
                          </span>
                        )}
                      </div>
                      {skill.description && (
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.4 }}>
                          {skill.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
