import React, { useRef } from 'react';

const email = 'johnsonakinkmi@gmail.com';
export const github = 'https://github.com/Danotech-int?tab=repositories';

const contactLinks = [
  { label: 'Email', value: email, href: `mailto:${email}`, icon: '✉' },
  { label: 'Phone', value: '+234 805 247 6117', href: 'tel:+2348052476117', icon: '☎' },
  { label: 'GitHub', value: 'Danotech-int repositories', href: github },
  { label: 'Instagram', value: '@d_astronaut001', href: 'https://www.instagram.com/d_astronaut001/' },
  { label: 'LinkedIn', value: 'Daniel Johnson', href: 'https://www.linkedin.com/in/daniel-johnson-360087297' },
  { label: 'X', value: '@DanielJohn78975', href: 'https://x.com/DanielJohn78975' },
];

function compose(event) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const draft = new URL('https://mail.google.com/mail/');
  draft.search = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: email,
    su: fields.get('subject'),
    body: `${fields.get('message')}\n\nReply email: ${fields.get('email')}`,
  });
  window.open(draft.href, '_blank', 'noopener,noreferrer');
}

export default function Contact() {
  const sender = useRef(null);

  return <section className="contact-section" id="contact" aria-labelledby="contact-title">
    <div className="shell contact-layout">
      <div>
        <h2 id="contact-title">Get in touch<span>.</span></h2>
        <ul className="contact-links">
          {contactLinks.map(link => <li key={link.label}>
            <a href={link.href}>
              <span className="contact-icon" aria-hidden="true">
                {link.label === 'Instagram' && <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>}
                {link.label === 'LinkedIn' && <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
                  <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3ZM6.5 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5.4c0-1.3-.5-2-1.5-2s-1.5.8-1.5 2V19h-3V9h2.9v1.3c.6-1 1.6-1.6 2.9-1.6 2.1 0 3.2 1.3 3.2 3.8Z" />
                </svg>}
                {link.label === 'X' && <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
                  <path d="M18.9 2H22l-6.8 7.8L23.2 22H17l-4.9-7.4L5.6 22H2.4l7.3-8.4L1 2h6.4l4.5 6.8L18.9 2Zm-1.1 18h1.7L6.4 4H4.6Z" />
                </svg>}
                {link.icon}
                {link.label === 'GitHub' && <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54l-.02-2.1c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.64 1.22 3.28.93.1-.73.4-1.22.72-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.8 10.8 0 0 1 5.63 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />
                </svg>}
              </span>
              <span><strong>{link.label}</strong><span>{link.value}</span></span>
            </a>
          </li>)}
        </ul>
      </div>
      <div className="mail-workspace">
        <div className="mail-top">
          <svg viewBox="0 0 24 18" width="27" height="21" aria-hidden="true">
            <path fill="#4285F4" d="M0 4.5 4.5 8v10H1a1 1 0 0 1-1-1Z" />
            <path fill="#34A853" d="M24 4.5 19.5 8v10H23a1 1 0 0 0 1-1Z" />
            <path fill="#EA4335" d="M4.5 2 12 7.5 19.5 2v6L12 13.5 4.5 8Z" />
            <path fill="#C5221F" d="M0 2a2 2 0 0 1 3.2-1.6L4.5 2v6L0 4.5Z" />
            <path fill="#FBBC04" d="M24 2a2 2 0 0 0-3.2-1.6L19.5 2v6L24 4.5Z" />
          </svg>
          <span>Gmail</span>
        </div>
        <div className="mail-layout">
          <aside className="mail-sidebar" aria-label="Message actions">
            <button type="button" onClick={() => sender.current.focus()}><span aria-hidden="true">✎</span> Compose</button>
          </aside>
          <form className="contact-compose" onSubmit={compose} aria-describedby="compose-note">
            <h3>New message</h3>
            <div className="compose-row"><span>To</span><span>{email}</span></div>
            <label className="compose-row">Your email<input ref={sender} type="email" name="email" autoComplete="email" required /></label>
            <label className="compose-row">Subject<input name="subject" maxLength={150} required /></label>
            <label className="compose-body">Message<textarea name="message" rows={6} maxLength={3000} required /></label>
            <div className="compose-actions">
              <button type="submit">Continue in Gmail ↗</button>
              <p id="compose-note">Gmail opens with your draft. Review it and send from your account.</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>;
}
