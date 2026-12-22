import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Code2, ExternalLink, FileText, GitPullRequest, Mail, Terminal } from 'lucide-react';
import { EMAIL_ADDRESS, GITHUB_URL, type PortfolioLocale } from '../../data/portfolioContent';
import { MagneticButton } from '../ps5/MagneticButton';

interface ContactSectionProps {
  locale: PortfolioLocale;
  isArabic: boolean;
}

export function ContactSection({ locale, isArabic }: ContactSectionProps) {
  const prefersReduced = useReducedMotion();
  const [form, setForm] = useState({ name: '', email: '', topic: '', details: '' });
  const [contactStatus, setContactStatus] = useState<'idle' | 'opened'>('idle');

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = isArabic ? 'رسالة جديدة من الموقع الشخصي' : 'New portfolio enquiry';
    const body = isArabic
      ? ['الاسم: ' + form.name, 'الإيميل: ' + form.email, 'نوع الطلب: ' + form.topic, '', 'تفاصيل الرسالة:', form.details].join('\n')
      : ['Name: ' + form.name, 'Email: ' + form.email, 'Topic: ' + form.topic, '', 'Message:', form.details].join('\n');
    const mailtoUrl =
      'mailto:' + EMAIL_ADDRESS + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    window.location.href = mailtoUrl;
    setContactStatus('opened');
  };

  return (
    <section className="contact-section section-wrap" id="contact" data-spy>
      <div className="section-kicker">
        <span className="kicker-index">07</span>
        <span>{isArabic ? 'ابدأ محادثة' : 'START A CONVERSATION'}</span>
        <span className="kicker-rule" />
        <span className="kicker-muted">OPEN CHANNEL</span>
      </div>

      <div className="contact-grid">
        <motion.div
          className="contact-copy"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.5 }}
        >
          <span className="micro-label">{locale.contact.index}</span>
          <h2>{locale.contact.title}</h2>
          <p>{locale.contact.intro}</p>

          <div className="contact-channel">
            <span>{locale.contact.emailTitle}</span>
            <a
              href={
                'mailto:' +
                EMAIL_ADDRESS +
                '?subject=' +
                encodeURIComponent(isArabic ? 'رسالة جديدة من الموقع الشخصي' : 'Hello Waleed')
              }
            >
              <Mail size={18} />
              <span>{EMAIL_ADDRESS}</span>
              <ArrowUpRight size={16} />
            </a>
            <small>{locale.contact.emailText}</small>
          </div>

          <div className="social-links">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              <Code2 size={17} />
              {locale.misc.github}
              <ExternalLink size={14} />
            </a>
            <a href="https://github.com/vendurehq/vendure/pull/6368" target="_blank" rel="noreferrer">
              <GitPullRequest size={17} />
              {isArabic ? 'مساهمتي في Vendure' : 'Vendure contribution'}
              <ExternalLink size={14} />
            </a>
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={submitContact}
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.5, delay: prefersReduced ? 0 : 0.08 }}
        >
          <div className="form-heading">
            <span>
              <Terminal size={18} />
            </span>
            <div>
              <span className="micro-label">NEW MESSAGE</span>
              <h3>{locale.contact.formTitle}</h3>
            </div>
          </div>

          <div className="form-row">
            <label>
              <span>{locale.contact.name}</span>
              <input
                autoComplete="name"
                name="name"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                required
              />
            </label>
            <label>
              <span>{locale.contact.email}</span>
              <input
                autoComplete="email"
                name="email"
                type="email"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                required
              />
            </label>
          </div>

          <label>
            <span>{locale.contact.topic}</span>
            <select
              name="topic"
              value={form.topic}
              onChange={(event) => setForm({ ...form, topic: event.target.value })}
              required
            >
              <option value="" disabled>
                {isArabic ? 'اختر نوع الطلب' : 'Select a topic'}
              </option>
              {locale.contact.topicOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>{locale.contact.details}</span>
            <textarea
              name="details"
              rows={5}
              value={form.details}
              onChange={(event) => setForm({ ...form, details: event.target.value })}
              placeholder={locale.contact.placeholder}
              required
            />
          </label>

          <MagneticButton as="button" className="action-primary form-submit" type="submit" strength={0.14}>
            <span>{locale.contact.send}</span>
            <ArrowUpRight size={17} />
          </MagneticButton>

          {contactStatus === 'opened' && (
            <p className="form-feedback" role="status">
              {locale.contact.opened}
            </p>
          )}
          <p className="form-note">
            <FileText size={15} />
            {locale.contact.formNote}
          </p>
        </motion.form>
      </div>
    </section>
  );
}
