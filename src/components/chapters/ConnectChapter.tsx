import { useRef, useState } from 'react';
import { ArrowUp, Briefcase, Check, Copy, Mail, Send } from 'lucide-react';
import { INQUIRY_CATEGORIES, worldConfig } from '../../data/worldConfig';
import { submitContactInquiry } from '../../services/contactService';
import type { ChapterId, InquiryType } from '../../types/world';

interface ConnectChapterProps {
  onBackToTop: () => void;
  onNavigateChapter: (id: ChapterId) => void;
}

export function ConnectChapter({ onBackToTop, onNavigateChapter }: ConnectChapterProps) {
  const { connect, brand, chapters } = worldConfig;
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('Job Opportunity');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Spam honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const footerNavChapters = chapters.filter((c) => c.showInTopNav);

  const handleCopyEmail = async () => {
    if (!connect.emailAddress) return;
    try {
      await navigator.clipboard.writeText(connect.emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Ignore restricted clipboard contexts
    }
  };

  const handleFocusForm = () => {
    nameInputRef.current?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please fill out Name, Email, Subject, and Message.');
      return;
    }

    setStatus('submitting');
    setFeedback('');
    try {
      const result = await submitContactInquiry({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        inquiryType,
        message: message.trim(),
        website,
      });

      if (!result.ok) {
        setStatus('error');
        setFeedback(result.message);
        return;
      }

      setStatus('success');
      setFeedback(result.message);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        `Unable to reach contact server right now. Please email me directly at ${connect.emailAddress}.`
      );
    }
  };

  return (
    <section
      id="contact"
      data-chapter="contact"
      className="chapter-section"
      aria-label="08 Hire Me and Contact"
      style={{ paddingBottom: '5.5rem' }}
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">08 // HIRE ME &amp; CONTACT</span>
          <span>HAVE A PROJECT OR OPPORTUNITY?</span>
        </div>

        <div className="reveal-item" style={{ maxWidth: 980 }}>
          <h2 className="editorial-heading">
            LET&apos;S BUILD SOMETHING <em>Meaningful.</em>
          </h2>
          <p
            className="font-mono"
            style={{
              marginTop: '1rem',
              fontSize: '0.78rem',
              letterSpacing: '0.16em',
              color: 'var(--lime)',
              textTransform: 'uppercase',
            }}
          >
            HAVE A PROJECT OR OPPORTUNITY? — DIRECT RECRUITER &amp; CLIENT UPLINK
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginTop: '1.65rem',
            }}
          >
            <button
              type="button"
              onClick={handleFocusForm}
              className="action-btn"
              data-cursor="HIRE"
            >
              <Briefcase size={14} />
              <span>Hire Me</span>
            </button>

            <a href={connect.mailtoHref} className="action-btn action-btn-outline" data-cursor="MAIL">
              <Mail size={14} />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="action-btn action-btn-outline"
              data-cursor="COPY"
            >
              {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedEmail ? 'Email Copied' : connect.emailAddress}</span>
            </button>
          </div>
        </div>

        <div className="connect-grid">
          <div className="reveal-item" style={{ borderTop: '1px solid var(--rule-subtle)' }}>
            <a href={connect.mailtoHref} className="contact-link-row" data-cursor="EMAIL">
              <div>
                <div
                  className="font-mono"
                  style={{ fontSize: '0.62rem', letterSpacing: '0.16em', color: 'var(--lime)' }}
                >
                  DIRECT EMAIL
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 600, marginTop: '0.2rem' }}>
                  {connect.emailAddress}
                </div>
              </div>
              <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--lime)' }}>
                MAILTO →
              </span>
            </a>

            {connect.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-row"
                data-cursor="OPEN"
              >
                <div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.62rem',
                      letterSpacing: '0.16em',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {social.label}
                  </div>
                  <div style={{ fontSize: '1.02rem', marginTop: '0.2rem' }}>{social.handle}</div>
                </div>
                <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--lime)' }}>
                  VISIT ↗
                </span>
              </a>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="reveal-item"
            style={{
              padding: 'clamp(1.35rem, 3vw, 2rem)',
              border: '1px solid var(--rule-strong)',
              background: 'rgba(13, 14, 17, 0.9)',
              display: 'grid',
              gap: '0.95rem',
            }}
            noValidate
          >
            <div
              className="font-mono"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.66rem',
                letterSpacing: '0.16em',
                color: 'var(--lime)',
              }}
            >
              <span>CONTACT TRANSMISSION</span>
              <span style={{ color: 'var(--text-muted)' }}>POST // /API/CONTACT</span>
            </div>

            {/* Spam Honeypot */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '-9999px',
                width: 1,
                height: 1,
                overflow: 'hidden',
              }}
            >
              <label htmlFor="contact-website">Leave empty</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '0.9rem',
              }}
            >
              <div>
                <label htmlFor="contact-name" className="field-label">
                  Name *
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  type="text"
                  className="field-input"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="field-label">
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="field-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '0.9rem',
              }}
            >
              <div>
                <label htmlFor="contact-inquiry-type" className="field-label">
                  Type of Inquiry *
                </label>
                <select
                  id="contact-inquiry-type"
                  className="field-input"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                >
                  {INQUIRY_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-subject" className="field-label">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className="field-input"
                  placeholder="Role, project, or collaboration topic"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="field-label">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                className="field-input"
                placeholder="Share details about the opportunity or project..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.85rem',
                marginTop: '0.2rem',
              }}
            >
              <button
                type="submit"
                className="action-btn"
                disabled={status === 'submitting'}
                data-cursor="SEND"
              >
                <Send size={14} />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>

              <span className="font-mono" style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}>
                Recipient: {connect.emailAddress}
              </span>
            </div>

            {feedback ? (
              <div
                role="status"
                style={{
                  padding: '0.85rem 1rem',
                  fontSize: '0.86rem',
                  border:
                    status === 'error'
                      ? '1px solid rgba(255, 107, 107, 0.7)'
                      : '1px solid var(--lime)',
                  background:
                    status === 'error'
                      ? 'rgba(68, 15, 15, 0.5)'
                      : 'rgba(204, 255, 0, 0.08)',
                  color: 'var(--text-warm)',
                }}
              >
                {feedback}
              </div>
            ) : null}
          </form>
        </div>

        {/* Minimal Editorial Footer */}
        <footer className="editorial-footer reveal-item">
          <div className="editorial-footer-top">
            <div>
              <div
                className="font-display"
                style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.02em' }}
              >
                {brand.monogram}
              </div>
              <div
                className="font-mono"
                style={{
                  marginTop: '0.4rem',
                  fontSize: '0.72rem',
                  letterSpacing: '0.22em',
                  color: 'var(--lime)',
                }}
              >
                THINK. CREATE. EXPERIMENT. BUILD.
              </div>
            </div>

            <nav
              aria-label="Footer Navigation"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '1.1rem' }}
            >
              {footerNavChapters.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateChapter(c.id);
                  }}
                  className="font-mono"
                  style={{ fontSize: '0.66rem', letterSpacing: '0.16em', color: 'var(--text-muted)' }}
                  data-cursor={c.number}
                >
                  {c.navLabel}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="action-btn action-btn-outline"
              onClick={onBackToTop}
              data-cursor="TOP"
            >
              <ArrowUp size={14} />
              <span>Back To Top</span>
            </button>
          </div>

          <div className="editorial-footer-bottom">
            <a href={connect.mailtoHref} style={{ color: 'var(--text-warm)' }}>
              {connect.emailAddress}
            </a>

            <div style={{ display: 'flex', gap: '1.1rem' }}>
              {connect.socials.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label.toUpperCase()}
                </a>
              ))}
            </div>

            <span>© 2026 Nikita Yadav. All rights reserved.</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
