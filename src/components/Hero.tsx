import React from 'react';
import { profileData } from '../data/profile';
import { SystemVisualizer } from './SystemVisualizer';
import { ArrowDown, Code2, Download, ExternalLink, Sparkles, Terminal } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="section" style={{ paddingTop: '8.5rem', minHeight: '90vh' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3rem',
            alignItems: 'center'
          }}
          className="hero-grid"
        >
          {/* Main Architectural Thesis */}
          <div>
            {/* Status & Identity Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-pill)',
                background: 'rgba(0, 210, 255, 0.08)',
                border: '1px solid var(--border-highlight)',
                marginBottom: '1.5rem'
              }}
            >
              <Sparkles size={16} color="var(--accent-cyan)" />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  color: 'var(--accent-cyan)',
                  fontWeight: 600
                }}
              >
                C# / ASP.NET Core • Node.js / TS • Clean Architecture
              </span>
            </div>

            {/* Main Headline */}
            <h1
              style={{
                fontSize: 'clamp(2.3rem, 4.5vw, 3.8rem)',
                lineHeight: 1.2,
                marginBottom: '1.25rem',
                color: 'var(--text-pure)'
              }}
            >
              هندسة نظم خلفية متينة،{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #00d2ff 0%, #10b981 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                غير متزامنة
              </span>
              ، ومحصنة أمنياً ضد معضلات التزامن.
            </h1>

            {/* Subtitle / Bio */}
            <p
              style={{
                fontSize: '1.15rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                marginBottom: '2rem',
                maxWidth: '680px'
              }}
            >
              أنا <strong>{profileData.name}</strong>، مهندس خوادم خلفية متخصص في بناء واجهات برمجة التطبيقات (APIs)
              وفق معايير <strong>Clean Architecture</strong>، إدارة المهام الموزعة عبر <strong>Hangfire</strong>، وحل
              معضلات التزامن (Race Conditions) عبر <strong>Redis Distributed Locking</strong> مع خبرة مثبتة في بناء تطبيقات
              حقيقية للعملاء بـ React Native / Expo.
            </p>

            {/* Action Buttons */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '2.5rem'
              }}
            >
              <a href="#projects" className="btn btn-primary">
                <span>استعراض الأعمال والتطبيقات</span>
                <Code2 size={18} />
              </a>

              <a
                href="https://expo.dev/artifacts/eas/tuczd62sUYigMEuCe3Sx2_yVr4AVcwpMP3XW1jF-zxM.apk"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                style={{ borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)' }}
              >
                <Download size={18} />
                <span>تحميل تطبيق بيان (APK)</span>
              </a>

              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Terminal size={18} />
                <span>GitHub Profile</span>
                <ExternalLink size={14} style={{ opacity: 0.6 }} />
              </a>
            </div>

            {/* Core Architectural Stats */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                paddingTop: '1.5rem',
                borderTop: '1px solid var(--border-subtle)'
              }}
            >
              {profileData.stats.slice(0, 3).map((stat, idx) => (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: 'var(--accent-cyan)',
                      marginBottom: '0.25rem'
                    }}
                  >
                    {stat.value}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {stat.description}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Signature Live Telemetry Component */}
          <div>
            <div style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>
                // ARCHITECTURAL TELEMETRY
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Live Redis + Hangfire Simulator
              </span>
            </div>
            <SystemVisualizer />
          </div>
        </div>
      </div>

      {/* Scroll Down Hint */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          marginTop: '4rem'
        }}
      >
        <a
          href="#experience"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--text-muted)',
            fontSize: '0.85rem',
            fontFamily: 'var(--font-mono)'
          }}
        >
          <span>استكشف الخبرات والمعمارية</span>
          <ArrowDown size={18} className="animate-bounce" />
        </a>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
        }
      `}</style>
    </section>
  );
};
