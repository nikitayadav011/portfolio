import { useState } from 'react';
import { ArrowUp, Github, Instagram, Linkedin, Mail, Send } from 'lucide-react';
import { worldConfig } from '../../data/worldConfig';
import { submitContactInquiry } from '../../services/contactService';

interface ConnectChapterProps {
  onBackToTop: () => void;
}

export function ConnectChapter({ onBackToTop }: ConnectChapterProps) {
  const { connect } = worldConfig;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Spam honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const socialIcon = (id: string) => {
    if (id === 'linkedin') return <Linkedin size={16} />;
    if (id === 'github') return <Github size={16} />;
    return <Instagram size={16} />;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please complete name, email, subject, and message before sending.');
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
        'Could not reach the contact backend API. Ensure the backend server is running or use the social links.'
      );
    }
  };

  return (
    <section
      id="contact"
      data-chapter="contact"
      className="chapter-section"
      aria-label="Section 08: Contact"
      style={{ paddingBottom: '5.5rem' }}
    >
      <div className="chapter-inner">
        <div className="reveal-item" style={{ maxWidth: 820 }}>
          <span className="eyebrow">SEC.08 // DIRECT TRANSMISSION</span>
          <h2 className="chapter-heading">
            Every Great Connection <em>Starts Somewhere.</em>
          </h2>
          <p style={{ marginTop: '0.9rem', color: 'var(--text-secondary)', maxWidth: 600 }}>
            Open to conversations around Artificial Intelligence, XR learning, creative web
            experiences, and building meaningful ideas together.
          </p>
        </div>

        <div className="connect-grid">
          <div className="reveal-item" style={{ display: 'grid', gap: '0.85rem' }}>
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

            {connect.emailAddress ? (
              <a
                href={`mailto:${connect.emailAddress}`}
                className="hud-panel hud-panel-interactive"
                style={{
                  padding: '1.1rem 1.35rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
                data-cursor="EMAIL"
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
                    <Mail size={16} />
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
                      Direct Email
                    </div>
                    <div style={{ color: 'var(--text-primary)', fontSize: '0.94rem' }}>
                      {connect.emailAddress}
                    </div>
                  </div>
                </div>
                <span
                  className="font-mono"
                  style={{ fontSize: '0.66rem', letterSpacing: '0.14em', color: 'var(--acid)' }}
                >
                  MAILTO →
                </span>
              </a>
            ) : (
              <div
                className="hud-panel"
                style={{
                  padding: '1.1rem 1.35rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                }}
              >
                <span
                  style={{
                    width: 36,
                    height: 36,
                    display: 'grid',
                    placeItems: 'center',
                    border: '1px solid var(--line-strong)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Mail size={16} />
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
                    Clickable Email Slot
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                    {connect.emailPlaceholder}
                  </div>
                </div>
              </div>
            )}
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
              <span>Initiate Contact</span>
              <span style={{ color: 'var(--text-secondary)' }}>API // POST</span>
            </div>

            {/* Spam Honeypot Field — hidden visually and from keyboard focus */}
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
                Name *
              </label>
              <input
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

            <div>
              <label htmlFor="contact-subject" className="field-label">
                Subject *
              </label>
              <input
                id="contact-subject"
                type="text"
                className="field-input"
                placeholder="Project collaboration, opportunity, or inquiry"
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
                placeholder="Write your message..."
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
                <span>{status === 'submitting' ? 'Transmitting...' : 'Send Message'}</span>
              </button>

              <span className="font-mono" style={{ fontSize: '0.64rem', color: 'var(--text-secondary)' }}>
                Protected by rate limit &amp; validation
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
