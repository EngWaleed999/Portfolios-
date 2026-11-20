import React, { useState } from 'react';
import type { Project } from '../types';
import { 
  Download, 
  ChevronRight, 
  ChevronLeft, 
  Maximize2, 
  X, 
  CheckCircle2, 
  BookOpen, 
  Heart,
  Volume2
} from 'lucide-react';

interface ByanShowcaseProps {
  project: Project;
}

export const ByanShowcase: React.FC<ByanShowcaseProps> = ({ project }) => {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'features' | 'story' | 'highlights'>('features');

  const screenshots = project.screenshots || [];
  const currentImage = screenshots[activeImageIdx] || '';

  const nextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % screenshots.length);
  };

  const prevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + screenshots.length) % screenshots.length);
  };

  return (
    <div
      style={{
        background: 'linear-gradient(180deg, #121726 0%, #0d111d 100%)',
        border: '1px solid var(--border-accent)',
        borderRadius: 'var(--radius-lg)',
        padding: 'clamp(1.5rem, 3vw, 2.75rem)',
        boxShadow: 'var(--shadow-md), 0 0 60px rgba(0, 210, 255, 0.05)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Accent Gradients */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 210, 255, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />

      {/* Header Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          paddingBottom: '1.75rem',
          marginBottom: '2rem',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(0, 210, 255, 0.2) 100%)',
              border: '1px solid var(--accent-emerald)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--accent-emerald)'
            }}
          >
            <BookOpen size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <h3 style={{ fontSize: '1.6rem', color: 'var(--text-pure)' }}>{project.title}</h3>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--accent-emerald)',
                  background: 'rgba(16, 185, 129, 0.12)',
                  padding: '0.2rem 0.6rem',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid rgba(16, 185, 129, 0.3)'
                }}
              >
                {project.badge}
              </span>
            </div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{project.subtitle}</p>
          </div>
        </div>

        {/* Action Button: Download APK */}
        {project.downloadUrl && (
          <a
            href={project.downloadUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              color: '#ffffff',
              boxShadow: '0 4px 20px rgba(16, 185, 129, 0.35)'
            }}
          >
            <Download size={18} />
            <span>تحميل تطبيق بيان (APK)</span>
          </a>
        )}
      </div>

      {/* Main Grid: Content Details & Phone Mockup */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '2.5rem',
          alignItems: 'start'
        }}
        className="byan-grid"
      >
        {/* Left Column: Story, Features & Tech */}
        <div>
          {/* Navigation Tabs */}
          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              marginBottom: '1.5rem',
              background: 'var(--bg-surface)',
              padding: '0.35rem',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--border-subtle)',
              width: 'fit-content'
            }}
          >
            <button
              onClick={() => setActiveTab('features')}
              style={{
                background: activeTab === 'features' ? 'var(--bg-surface-elevated)' : 'transparent',
                color: activeTab === 'features' ? 'var(--text-pure)' : 'var(--text-secondary)',
                border: `1px solid ${activeTab === 'features' ? 'var(--border-accent)' : 'transparent'}`,
                padding: '0.45rem 1rem',
                borderRadius: 'var(--radius-pill)',
                fontSize: '0.88rem',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              المميزات الـ 11
            </button>

            <button
              onClick={() => setActiveTab('story')}
              style={{
                background: activeTab === 'story' ? 'var(--bg-surface-elevated)' : 'transparent',
                color: activeTab === 'story' ? 'var(--text-pure)' : 'var(--text-secondary)',
                border: `1px solid ${activeTab === 'story' ? 'var(--border-accent)' : 'transparent'}`,
                padding: '0.45rem 1rem',
                borderRadius: 'var(--radius-pill)',
                fontSize: '0.88rem',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <Heart size={14} color="#EF4444" />
              <span>قصة الفكرة</span>
            </button>

            <button
              onClick={() => setActiveTab('highlights')}
              style={{
                background: activeTab === 'highlights' ? 'var(--bg-surface-elevated)' : 'transparent',
                color: activeTab === 'highlights' ? 'var(--text-pure)' : 'var(--text-secondary)',
                border: `1px solid ${activeTab === 'highlights' ? 'var(--border-accent)' : 'transparent'}`,
                padding: '0.45rem 1rem',
                borderRadius: 'var(--radius-pill)',
                fontSize: '0.88rem',
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              الركائز الهندسية
            </button>
          </div>

          {/* Tab 1: 11 Features */}
          {activeTab === 'features' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '0.85rem',
                maxHeight: '440px',
                overflowY: 'auto',
                paddingLeft: '0.5rem',
                marginBottom: '1.75rem'
              }}
            >
              {project.features?.map((feat) => (
                <div
                  key={feat.id}
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.85rem 1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem',
                    transition: 'border-color 0.2s ease'
                  }}
                  className="feature-item"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: 'rgba(0, 210, 255, 0.12)',
                        color: 'var(--accent-cyan)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      {feat.id}
                    </span>
                    <h4 style={{ fontSize: '0.98rem', color: 'var(--text-pure)' }}>{feat.title}</h4>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: The Human Story Behind It */}
          {activeTab === 'story' && (
            <div
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.5rem',
                marginBottom: '1.75rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
                <Heart size={20} color="#EF4444" />
                <h4 style={{ fontSize: '1.15rem', color: 'var(--text-pure)' }}>
                  من أين بدأت الفكرة ولماذا؟
                </h4>
              </div>
              <p
                style={{
                  fontSize: '1rem',
                  lineHeight: 1.85,
                  color: 'var(--text-primary)',
                  marginBottom: '1rem'
                }}
              >
                {project.originStory}
              </p>
              <div
                style={{
                  background: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.25)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}
              >
                <Volume2 size={24} color="var(--accent-emerald)" style={{ flexShrink: 0 }} />
                <p style={{ fontSize: '0.88rem', color: 'var(--accent-emerald)', margin: 0, lineHeight: 1.6 }}>
                  <strong>ميزة استمع وردد:</strong> تم تصميمها لمعالجة عائق التلقين الفردي، حيث يستمع المستخدم
                  للآية بصوت الشيخ، ثم يمنحه التطبيق وقتاً محدداً للترديد بنفس النغم والتجويد، لضمان استقامة القراءة.
                </p>
              </div>
            </div>
          )}

          {/* Tab 3: Highlights */}
          {activeTab === 'highlights' && (
            <div
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.5rem',
                marginBottom: '1.75rem'
              }}
            >
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {project.highlights.map((h, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'start', gap: '0.65rem' }}>
                    <CheckCircle2 size={18} color="var(--accent-cyan)" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.92rem', color: 'var(--text-primary)' }}>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack Chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              STACK:
            </span>
            {project.stack.map((item, idx) => (
              <span key={idx} className="tech-badge highlight">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Right Column: High-Fidelity Interactive Smartphone Mockup */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Smartphone Shell */}
          <div
            style={{
              width: '280px',
              height: '560px',
              background: '#04060A',
              border: '10px solid #1E2538',
              borderRadius: '42px',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 210, 255, 0.1)',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}
          >
            {/* Speaker & Camera Notch */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '100px',
                height: '18px',
                background: '#1E2538',
                borderBottomLeftRadius: '12px',
                borderBottomRightRadius: '12px',
                zIndex: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <span style={{ width: '32px', height: '4px', background: '#333D56', borderRadius: '4px' }} />
              <span style={{ width: '8px', height: '8px', background: '#111624', borderRadius: '50%' }} />
            </div>

            {/* Screen Content */}
            <div
              style={{
                width: '100%',
                height: '100%',
                position: 'relative',
                cursor: 'pointer',
                background: '#07090E'
              }}
              onClick={() => setLightboxOpen(true)}
              title="اضغط للتكبير واستعراض الشاشة بوضوح"
            >
              {currentImage && (
                <img
                  src={currentImage}
                  alt={`Byan Screenshot ${activeImageIdx + 1}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
              )}

              {/* Hover Zoom Prompt */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  right: '12px',
                  background: 'rgba(0, 0, 0, 0.7)',
                  backdropFilter: 'blur(8px)',
                  padding: '0.35rem 0.6rem',
                  borderRadius: 'var(--radius-pill)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  color: '#ffffff',
                  fontSize: '0.72rem',
                  border: '1px solid rgba(255, 255, 255, 0.15)'
                }}
              >
                <Maximize2 size={12} />
                <span>تكبير</span>
              </div>
            </div>
          </div>

          {/* Navigation Controls & Counter */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginTop: '1.25rem',
              width: '280px',
              justifyContent: 'space-between'
            }}
          >
            <button
              onClick={prevImage}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-accent)',
                color: 'var(--text-pure)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              aria-label="الصورة السابقة"
            >
              <ChevronRight size={18} />
            </button>

            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              الشاشة {activeImageIdx + 1} من {screenshots.length}
            </span>

            <button
              onClick={nextImage}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-accent)',
                color: 'var(--text-pure)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              aria-label="الصورة التالية"
            >
              <ChevronLeft size={18} />
            </button>
          </div>

          {/* Thumbnail Gallery Strip */}
          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              marginTop: '1rem',
              maxWidth: '340px',
              overflowX: 'auto',
              paddingBottom: '0.5rem'
            }}
          >
            {screenshots.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIdx(idx)}
                style={{
                  width: '42px',
                  height: '64px',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  border: idx === activeImageIdx ? '2px solid var(--accent-cyan)' : '1px solid var(--border-subtle)',
                  padding: 0,
                  cursor: 'pointer',
                  flexShrink: 0,
                  opacity: idx === activeImageIdx ? 1 : 0.5,
                  transition: 'all 0.2s ease',
                  background: '#000'
                }}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal for HD Inspection */}
      {lightboxOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(5, 7, 12, 0.94)',
            backdropFilter: 'blur(16px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            aria-label="إغلاق المعاينة"
          >
            <X size={24} />
          </button>

          <div
            style={{
              maxHeight: '90vh',
              maxWidth: '90vw',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentImage}
              alt="Byan Fullscreen Preview"
              style={{
                maxHeight: '80vh',
                maxWidth: '100%',
                borderRadius: '16px',
                border: '1px solid var(--border-accent)',
                boxShadow: '0 20px 60px rgba(0, 0, 0, 0.9)'
              }}
            />
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button
                onClick={prevImage}
                className="btn btn-secondary"
                style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
              >
                السابق
              </button>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                {activeImageIdx + 1} / {screenshots.length}
              </span>
              <button
                onClick={nextImage}
                className="btn btn-secondary"
                style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
              >
                التالي
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 992px) {
          .byan-grid {
            grid-template-columns: 1.35fr 0.85fr !important;
          }
        }
      `}</style>
    </div>
  );
};
