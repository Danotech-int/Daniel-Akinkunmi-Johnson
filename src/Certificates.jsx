import React, { useEffect, useRef, useState } from 'react';

const credentials = [
  { title: 'Software Development', issuer: 'TS Academy', date: 'October 2026', file: 'ts-academy' },
  { title: 'AI Data Harness Solution Developer', issuer: 'Zetaris · Open Agent Hackathon', date: '2026', file: 'zetaris-badge', badge: true },
  { title: 'Understanding Artificial Intelligence', issuer: 'DataCamp', date: 'September 2026', file: 'datacamp-ai' },
  { title: 'Basics of Python', issuer: 'UniAthena · Cambridge International Qualifications', date: 'March 2026', file: 'uniathena-python' },
  { title: '10Alytics Global Hackathon', issuer: '10Alytics · Certificate of participation', date: 'November 2025', file: '10alytics-hackathon' },
];

const formatNumber = number => String(number).padStart(2, '0');

export default function Certificates() {
  const gallery = useRef(null);
  const stage = useRef(null);
  const [active, setActive] = useState(0);
  const last = credentials.length - 1;
  const credential = credentials[active];

  useEffect(() => {
    const section = gallery.current;
    const panel = stage.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function render() {
      frame = 0;
      const distance = section.offsetHeight - panel.offsetHeight;
      const progress = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / Math.max(1, distance))) * last;
      const index = Math.round(progress);
      section.style.setProperty('--certificate-offset', `${(motion.matches ? index : progress) * 100}%`);
      setActive(index);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render);
    }

    const resize = new ResizeObserver(schedule);
    resize.observe(section);
    resize.observe(panel);
    window.addEventListener('scroll', schedule, { passive: true });
    motion.addEventListener('change', schedule);
    render();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, [last]);

  function show(index) {
    const section = gallery.current;
    const start = window.scrollY + section.getBoundingClientRect().top;
    const distance = section.offsetHeight - stage.current.offsetHeight;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: start + distance * index / last, behavior: reduced ? 'instant' : 'smooth' });
  }

  return <div id="certificates" ref={gallery} className="credential-gallery" style={{ '--certificate-steps': last }}>
    <section className="credential-stage" ref={stage} aria-labelledby="certificates-title">
      <div className="shell credential-layout">
        <div className="credential-info">
          <h2 id="certificates-title">Certificates<span>.</span></h2>
          <div className="credential-details" aria-live="polite" aria-atomic="true">
            <p className="credential-count" aria-label={`Credential ${active + 1} of ${credentials.length}`}>
              <strong>{formatNumber(active + 1)}</strong><span> / {formatNumber(credentials.length)}</span>
            </p>
            <h3>{credential.title}</h3>
            <p className="credential-byline">{credential.issuer} · {credential.date}</p>
            <a className="project-link" href={`/credentials/${credential.file}.${credential.badge ? 'png' : 'pdf'}`}
              target="_blank" rel="noreferrer">{credential.badge ? 'Open badge' : 'Open certificate PDF'} ↗</a>
          </div>
          <div className="gallery-controls credential-controls">
            <button type="button" aria-disabled={active === 0}
              onClick={() => active > 0 && show(active - 1)} aria-label="Previous certificate">↑</button>
            <button type="button" aria-disabled={active === last}
              onClick={() => active < last && show(active + 1)} aria-label="Next certificate">↓</button>
          </div>
        </div>
        <div className="credential-window" aria-hidden="true">
          <div className="credential-strip">
            {credentials.map(item => <div className="credential-slide" key={item.file}>
              <img src={`/credentials/${item.file}.${item.badge ? 'png' : 'jpg'}`} alt="" decoding="async" />
            </div>)}
          </div>
        </div>
      </div>
    </section>
  </div>;
}
