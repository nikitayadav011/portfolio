import { useRef, useState } from 'react';
import { ArrowUp, Briefcase, Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { INQUIRY_CATEGORIES, worldConfig } from '../../data/worldConfig';
import { submitContactInquiry } from '../../services/contactService';
import type { ChapterId, InquiryType } from '../../types/world';

interface ConnectChapterProps {
  onBackToTop: () => void;
  onNavigateChapter: (id: ChapterId) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ConnectChapter({ onBackToTop, onNavigateChapter }: ConnectChapterProps) {
  const { connect, brand, chapters } = worldConfig;
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  // Form starts strictly empty for every visitor
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType | ''>('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Spam honeypot

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!connect.emailAddress) return;
    try {
      await navigator.clipboard.writeText(connect.emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Ignore clipboard permission restrictions
    }
  };

  const handleFocusForm = () => {
    nameInputRef.current?.focus();
  };

  const buildPrefilledMailto = (): string => {
    const cleanSubject = subject.trim() || 'Portfolio Inquiry - Nikita Yadav';
    const subjectLine = inquiryType ? `[${inquiryType}] ${cleanSubject}` : cleanSubject;
    const bodyLines = [
      name.trim() ? `From: ${name.trim()}` : '',
      email.trim() ? `Reply Email: ${email.trim()}` : '',
      inquiryType ? `Inquiry Type: ${inquiryType}` : '',
      '',
      message.trim(),
    ]
      .filter((line, index, arr) => line !== '' || (index > 0 && arr[index - 1] !== ''))
      .join('\n');

    return `mailto:${connect.emailAddress}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    setShowMailtoFallback(false);

    if (cleanName.length < 2) {
      setStatus('error');
      setFeedback('Please enter your name (at least 2 characters).');
      return;
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address so Nikita can reply.');
      return;
    }
    if (!inquiryType) {
      setStatus('error');
      setFeedback('Please choose a type of inquiry before sending.');
      return;
    }
    if (cleanSubject.length < 3) {
      setStatus('error');
      setFeedback('Please enter a clear subject (at least 3 characters).');
      return;
    }
    if (cleanMessage.length < 10) {
      setStatus('error');
      setFeedback('Please include a brief message (at least 10 characters).');
      return;
    }

    setStatus('submitting');
    setFeedback('');
    try {
      const result = await submitContactInquiry({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        inquiryType,
        message: cleanMessage,
        website,
      });

      if (!result.ok) {
        setStatus('error');
        setFeedback(result.message);
        if (result.fallbackAvailable) {
          setShowMailtoFallback(true);
        }
        return;
      }

      setStatus('success');
      setFeedback(result.message);
      setShowMailtoFallback(false);
      setName('');
      setEmail('');
      setSubject('');
      setInquiryType('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        'Direct web delivery is temporarily unavailable. Use your email app below to send this message directly.'
      );
      setShowMailtoFallback(true);
    }
  };

  return (
    <section
      id="contact"
      data-chapter="contact"
      className="chapter-section"
      aria-label="06 Contact and Hire Me"
    >
      <div className="chapter-inner">
        <div className="section-meta-bar">
          <span className="section-meta-index">06 // CONTACT &amp; HIRE ME</span>
          <span>{brand.fullName} // DIRECT CHANNEL</span>
        </div>

        <div className="reveal-item" style={{ maxWidth: 980 }}>
          <div
            className="font-mono"
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.18em',
              color: 'var(--cyan)',
              marginBottom: '0.6rem',
            }}
          >
            {brand.fullName}
          </div>

          <h2 className="editorial-heading">
            LET&apos;S BUILD SOMETHING <em>Meaningful.</em>
          </h2>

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
                  style={{ fontSize: '0.62rem', letterSpacing: '0.16em', color: 'var(--cyan)' }}
                >
                  DIRECT EMAIL
                </div>
                <div style={{ fontSize: '1.08rem', fontWeight: 600, marginTop: '0.2rem' }}>
                  {connect.emailAddress}
                </div>
              </div>
              <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--cyan)' }}>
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
                  <div
                    style={{
                      fontSize: 'clamp(0.82rem, 2.4vw, 1rem)',
                      marginTop: '0.2rem',
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {social.handle}
                  </div>
                </div>
                <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--cyan)' }}>
                  VISIT ↗
                </span>
              </a>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="tech-panel reveal-item"
            style={{
              padding: 'clamp(1.2rem, 3vw, 2rem)',
              display: 'grid',
              gap: '0.95rem',
            }}
            noValidate
          >
            <div
              className="font-mono"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '0.4rem',
                fontSize: '0.66rem',
                letterSpacing: '0.15em',
                color: 'var(--cyan)',
              }}
            >
              <span>DIRECT TRANSMISSION</span>
              <span style={{ color: 'var(--text-muted)' }}>INQUIRY CHANNEL</span>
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

            <div className="contact-field-pair">
              <div>
                <label htmlFor="contact-name" className="field-label">
                  Name *
                </label>
                <input
                  ref={nameInputRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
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
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="field-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="contact-field-pair">
              <div>
                <label htmlFor="contact-inquiry-type" className="field-label">
                  Type of Inquiry *
                </label>
                <select
                  id="contact-inquiry-type"
                  name="inquiryType"
                  className="field-input"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value as InquiryType | '')}
                  required
                >
                  <option value="">Select inquiry type</option>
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
                  name="subject"
                  type="text"
                  className="field-input"
                  placeholder="Role, project, or inquiry topic"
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
                name="message"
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
                aria-live="polite"
                style={{
                  padding: '0.95rem 1rem',
                  fontSize: '0.88rem',
                  border:
                    status === 'error'
                      ? '1px solid rgba(255, 132, 132, 0.72)'
                      : '1px solid var(--cyan)',
                  background:
                    status === 'error'
                      ? 'rgba(64, 16, 36, 0.56)'
                      : 'rgba(14, 34, 68, 0.65)',
                  color: 'var(--white)',
                  display: 'grid',
                  gap: '0.75rem',
                }}
              >
                <span>{feedback}</span>

                {showMailtoFallback ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
                    <a
                      href={buildPrefilledMailto()}
                      className="action-btn action-btn-outline"
                      data-cursor="MAIL"
                    >
                      <Mail size={14} />
                      <span>Open in Your Email App</span>
                      <ExternalLink size={13} />
                    </a>
                    <span
                      className="font-mono"
                      style={{ fontSize: '0.62rem', color: 'var(--text-muted)' }}
                    >
                      Opens your mail client with your draft pre-filled (not sent automatically).
                    </span>
                  </div>
                ) : null}
              </div>
            ) : null}
          </form>
        </div>

        <footer className="editorial-footer reveal-item">
          <div className="editorial-footer-top">
            <div>
              <div
                className="font-display"
                style={{
                  fontSize: 'clamp(1.65rem, 3.5vw, 2.7rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                }}
              >
                {brand.monogram}
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: '0.66rem',
                  letterSpacing: '0.16em',
                  color: 'var(--cyan)',
                  marginTop: '0.35rem',
                }}
              >
                {brand.motto.toUpperCase()}
              </div>
            </div>

            <nav className="editorial-footer-nav" aria-label="Footer Section Navigation">
              {chapters.map((chapter) => (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateChapter(chapter.id);
                  }}
                  className="font-mono"
                  style={{
                    fontSize: '0.66rem',
                    letterSpacing: '0.14em',
                    color: 'var(--text-muted)',
                  }}
                >
                  {chapter.number} {chapter.navLabel}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={onBackToTop}
              className="action-btn action-btn-outline"
              data-cursor="TOP"
            >
              <ArrowUp size={14} />
              <span>Back to Top</span>
            </button>
          </div>

          <div className="editorial-footer-bottom">
            <span>
              {brand.fullName} · BCA Artificial Intelligence (2025) · Jaipur, India
            </span>
            <span>{connect.emailAddress}</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
