import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';
import { navItems } from '../data/navigation';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        background: '#07090F',
        borderTop: '1px solid var(--border-subtle)',
        padding: '3rem 0 2rem 0',
        marginTop: '3rem'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            paddingBottom: '2rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
          }}
        >
          {/* Logo & Ethos */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(0, 210, 255, 0.1)',
                border: '1px solid var(--border-highlight)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-cyan)'
              }}
            >
              <Terminal size={18} />
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--text-pure)' }}>
                وليد خالد العُديني
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                Senior Backend Engineer & Distributed Systems Architect
              </div>
            </div>
          </div>

          {/* Quick Nav */}
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                style={{
                  fontSize: '0.88rem',
                  color: 'var(--text-secondary)',
                  transition: 'color var(--transition-fast)'
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-pill)',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem'
            }}
          >
            <span>إلى الأعلى</span>
            <ArrowUp size={14} />
          </button>
        </div>

        {/* Bottom Credits */}
        <div
          style={{
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.82rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)'
          }}
        >
          <div>
            © {new Date().getFullYear()} Waleed Alodiny. Crafted with Clean Architecture & Open/Closed Principle.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span>Powered by React 19 + TypeScript + Thmanyah Fonts</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
