import { useRef, useState } from 'react';
import {
  ArrowUp,
  Briefcase,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';
import { submitContactInquiry } from '../../services/contactService';

interface ConnectChapterProps {
  onBackToTop: () => void;
}

export function ConnectChapter({ onBackToTop }: ConnectChapterProps) {
  const { connect } = worldConfig;
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Spam honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const socialIcon = (id: string) => {
    if (id === 'linkedin') return <Linkedin size={16} />;
    if (id === 'github') return <Github size={16} />;
    return <Instagram size={16} />;
  };

  const handleCopyEmail = async () => {
    if (!connect.emailAddress) return;
    try {
      await navigator.clipboard.writeText(connect.emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  const handleFocusForm = () => {
    nameInputRef.current?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please complete Full Name, Email Address, Subject, and Message.');
      return;
    }

    setStatus('submitting');
    setFeedback('');
    try {
      const result = await submitContactInquiry({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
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
        `Could not reach the contact backend API. You can email me directly at ${connect.emailAddress}.`
      );
    }
  };

  return (
    <section
      id="contact"
      data-chapter="contact"
      className="chapter-section"
      aria-label="Section 08: Hire Me and Contact"
      style={{ paddingBottom: '5.5rem' }}
    >
      <div className="chapter-inner">
        <div className="reveal-item" style={{ maxWidth: 880 }}>
          <span className="eyebrow">SEC.08 // HIRE ME &amp; DIRECT CONTACT</span>
          <h2 className="chapter-heading">
            Let&apos;s Work <em>Together.</em>
          </h2>
          <p style={{ marginTop: '0.9rem', color: 'var(--text-secondary)', maxWidth: 640 }}>
            Available for internships, full-time roles, creative web builds, AI/Python exploration,
            and immersive XR projects. Reach out directly by email or send a message below.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginTop: '1.5rem',
            }}
          >
            <a
              href={connect.mailtoHref}
              className="action-btn"
              data-cursor="EMAIL"
            >
              <Mail size={15} />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={handleFocusForm}
              className="action-btn action-btn-secondary"
              data-cursor="FORM"
            >
              <Briefcase size={15} />
              <span>Contact Me</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="action-btn action-btn-secondary"
              data-cursor="COPY"
            >
              {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedEmail ? 'Copied Email' : connect.emailAddress}</span>
            </button>
          </div>
        </div>

        <div className="connect-grid">
          <div className="reveal-item" style={{ display: 'grid', gap: '0.85rem' }}>
            <a
              href={connect.mailtoHref}
              className="hud-panel hud-panel-interactive"
              style={{
                padding: '1.2rem 1.35rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderColor: 'var(--acid-border)',
              }}
              data-cursor="MAILTO"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                <span
                  style={{
                    width: 38,
                    height: 38,
                    display: 'grid',
                    placeItems: 'center',
                    border: '1px solid var(--acid)',
                    background: 'var(--acid)',
                    color: '#050506',
                  }}
                >
                  <Mail size={17} />
                </span>
                <div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.62rem',
                      letterSpacing: '0.14em',
                      color: 'var(--acid)',
                      textTransform: 'uppercase',
                    }}
                  >
                    Direct Hire &amp; Inquiry Email
                  </div>
                  <div style={{ color: 'var(--text-primary)', fontSize: '0.98rem', fontWeight: 600 }}>
                    {connect.emailAddress}
                  </div>
                </div>
              </div>
              <span
                className="font-mono"
                style={{ fontSize: '0.66rem', letterSpacing: '0.14em', color: 'var(--acid)' }}
              >
                EMAIL ME →
              </span>
            </a>

            {connect.socials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hud-panel hud-panel-interactive"
                style={{
                  padding: '1.1rem 1.35rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
                data-cursor="OPEN"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      display: 'grid',
                      placeItems: 'center',
                      border: '1px solid var(--acid-border)',
                      background: 'rgba(215, 255, 0, 0.08)',
                      color: 'var(--acid)',
                    }}
                  >
                    {socialIcon(social.id)}
                  </span>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                      {social.label}
                    </div>
                    <div
                      className="font-mono"
                      style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}
                    >
                      {social.handle}
                    </div>
                  </div>
                </div>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.66rem',
                    letterSpacing: '0.14em',
                    color: 'var(--acid)',
                  }}
                >
                  OPEN →
                </span>
              </a>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="hud-panel reveal-item"
            style={{
              padding: 'clamp(1.35rem, 3vw, 2.1rem)',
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
                fontSize: '0.68rem',
                letterSpacing: '0.16em',
                color: 'var(--acid)',
                textTransform: 'uppercase',
              }}
            >
              <span>Hire Me // Let&apos;s Work Together</span>
              <span style={{ color: 'var(--text-secondary)' }}>API // POST</span>
            </div>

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
              <label htmlFor="contact-website">Leave this field empty</label>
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

            <div>
              <label htmlFor="contact-name" className="field-label">
                Full Name *
              </label>
              <input
                ref={nameInputRef}
                id="contact-name"
                type="text"
                className="field-input"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="field-label">
                Email Address *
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

            <div>
              <label htmlFor="contact-subject" className="field-label">
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                className="field-input"
                placeholder="Hiring inquiry, collaboration, or project"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="field-label">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                className="field-input"
                placeholder="Tell me about the role, project, or idea..."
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
                marginTop: '0.25rem',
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

              <span className="font-mono" style={{ fontSize: '0.64rem', color: 'var(--text-secondary)' }}>
                Delivers to {connect.emailAddress}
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
                      ? '1px solid rgba(255, 102, 102, 0.6)'
                      : '1px solid var(--acid)',
                  background:
                    status === 'error'
                      ? 'rgba(70, 14, 14, 0.45)'
                      : 'rgba(215, 255, 0, 0.08)',
                  color: 'var(--text-primary)',
                }}
              >
                {feedback}
              </div>
            ) : null}
          </form>
        </div>

        <footer
          className="reveal-item"
          style={{
            marginTop: '4.5rem',
            paddingTop: '2.5rem',
            borderTop: '1px solid var(--line-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
          }}
        >
          <div>
            <p
              className="font-serif"
              style={{
                fontSize: 'clamp(1.45rem, 2.8vw, 2.15rem)',
                lineHeight: 1.35,
                margin: 0,
                color: 'var(--text-primary)',
              }}
            >
              {connect.closingMessage[0]}
              <br />
              <span style={{ color: 'var(--text-secondary)' }}>{connect.closingMessage[1]}</span>
              <br />
              <em style={{ color: 'var(--acid)' }}>{connect.closingMessage[2]}</em>
            </p>
            <div
              className="font-mono"
              style={{
                marginTop: '1rem',
                fontSize: '0.68rem',
                letterSpacing: '0.16em',
                color: 'var(--text-secondary)',
              }}
            >
              {worldConfig.brand.worldName} · {worldConfig.profile.fullName}
            </div>
          </div>

          <button
            type="button"
            className="action-btn action-btn-secondary"
            onClick={onBackToTop}
            data-cursor="TOP"
          >
            <ArrowUp size={14} />
            <span>Back To Top</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
