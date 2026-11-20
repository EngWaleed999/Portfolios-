import React, { useState } from 'react';
import { profileData } from '../data/profile';
import { Mail, Phone,  Send, Copy, Check, MessageSquare, ExternalLink, Code2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formSent, setFormSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="section">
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
            <MessageSquare size={14} />
            <span>COMMUNICATION & INQUIRIES</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', marginBottom: '1rem' }}>
            تواصل معي لنبدأ العمل
          </h2>
          <p style={{ fontSize: '1.1rem' }}>
            سواء كنت تبحث عن مهندس خوادم خلفية متمرس، أو ترغب في استشارة معمارية، أو بناء تطبيق عالي الجودة لعملك.
          </p>
        </div>

        {/* Main Grid: Info Cards + Form */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2.5rem',
            alignItems: 'start'
          }}
          className="contact-grid"
        >
          {/* Left Column: Direct Direct Contact Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Email Card */}
            <div className="arch-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--accent-cyan-glow)',
                    border: '1px solid var(--border-highlight)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-cyan)'
                  }}
                >
                  <Mail size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    EMAIL ADDRESS
                  </div>
                  <a
                    href={`mailto:${profileData.email}`}
                    style={{ fontSize: '1.05rem', color: 'var(--text-pure)', fontWeight: 600, direction: 'ltr', display: 'inline-block' }}
                  >
                    {profileData.email}
                  </a>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(profileData.email, 'email')}
                style={{
                  background: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  padding: '0.5rem',
                  color: copiedField === 'email' ? 'var(--accent-emerald)' : 'var(--text-secondary)',
                  cursor: 'pointer'
                }}
                title="نسخ البريد"
              >
                {copiedField === 'email' ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="arch-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--accent-emerald-glow)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-emerald)'
                  }}
                >
                  <Phone size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    PHONE & WHATSAPP
                  </div>
                  <a
                    href={`tel:${profileData.phone}`}
                    style={{ fontSize: '1.05rem', color: 'var(--text-pure)', fontWeight: 600, direction: 'ltr', display: 'inline-block' }}
                  >
                    {profileData.phone}
                  </a>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(profileData.phone, 'phone')}
                style={{
                  background: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  padding: '0.5rem',
                  color: copiedField === 'phone' ? 'var(--accent-emerald)' : 'var(--text-secondary)',
                  cursor: 'pointer'
                }}
                title="نسخ رقم الهاتف"
              >
                {copiedField === 'phone' ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>

            {/* GitHub Card */}
            <div className="arch-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--text-pure)'
                  }}
                >
                  <Code2 size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    GITHUB REPOSITORY
                  </div>
                  <a
                    href={profileData.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontSize: '1.05rem', color: 'var(--accent-cyan)', fontWeight: 600, direction: 'ltr', display: 'inline-block' }}
                  >
                    github.com/EngWaleed999
                  </a>
                </div>
              </div>

              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                style={{
                  background: 'var(--bg-surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  padding: '0.5rem',
                  color: 'var(--text-secondary)'
                }}
              >
                <ExternalLink size={18} />
              </a>
            </div>

            {/* Location Pill */}
            {/* <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                padding: '1rem 1.25rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-secondary)',
                fontSize: '0.9rem'
              }}
            >
              <MapPin size={18} color="var(--accent-cyan)" />
              <span>{profileData.location}</span>
            </div> */}
          </div>

          {/* Right Column: Direct Message Form */}
          <div className="arch-card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', color: 'var(--text-pure)' }}>
              أرسل رسالة سريعة
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.75rem' }}>
              يسعدني الرد على استفساراتك ومناقشة تفاصيل المشاريع فور استلام الرسالة.
            </p>

            {formSent ? (
              <div
                style={{
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid var(--accent-emerald)',
                  color: 'var(--accent-emerald)',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                  تم استلام رسالتك بنجاح!
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', margin: 0 }}>
                  شكراً لتواصلك، سأقوم بالرد على بريدك الإلكتروني في أقرب وقت.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '0.4rem',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    الاسم الكريم:
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="مثال: م. أحمد سالم"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-surface-elevated)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-pure)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '0.4rem',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    بريدك الإلكتروني:
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-surface-elevated)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-pure)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.95rem',
                      direction: 'ltr',
                      textAlign: 'right',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '0.4rem',
                      fontFamily: 'var(--font-mono)'
                    }}
                  >
                    تفاصيل الرسالة أو المشروع:
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="صف بإيجاز ما تحتاج إليه أو تفاصيل الفكرة الهندسية..."
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-surface-elevated)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-pure)',
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      resize: 'vertical',
                      outline: 'none'
                    }}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  <Send size={18} />
                  <span>إرسال الرسالة الآن</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr 1.15fr !important;
          }
        }
      `}</style>
    </section>
  );
};
