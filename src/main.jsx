import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import CircularGallery from './CircularGallery';
import Certificates from './Certificates';
import Contact, { github } from './Contact';
import tallBridgeImage from './assets/tallbridge-home.webp';
import portrait from './assets/daniel-portrait.webp';
import workingPhoto from './assets/daniel-at-work.webp';
import languageScreen from './assets/tallbridge-language.webp';
import roleScreen from './assets/tallbridge-roles.webp';
import tutorScreen from './assets/tallbridge-tutor.webp';
import verificationScreen from './assets/tallbridge-verification.webp';
import excelerateImage from './assets/excelerate.png';
import complaintsImage from './assets/complaints-hq.png';
import anglesImage from './assets/angles.png';
import riderImage from './assets/where-is-my-rider.png';


const androidBuild = 'mailto:johnsonakinkmi@gmail.com?subject=Excelerate%20Talent%20Hub%20demo%20request';

function Header({ theme, onThemeChange }) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = ['work', 'about', 'certificates', 'contact'].map(id => document.getElementById(id));
    const update = () => {
      const section = [...sections].reverse().find(item => item.getBoundingClientRect().top <= window.innerHeight * .4);
      setActive(section?.id || '');
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header className="header shell hero-header">
    <a className="monogram" href="#main" aria-label="Daniel Johnson home">DJ<span>.</span></a>
    <nav aria-label="Main navigation">
      {['work', 'about', 'certificates', 'contact'].map(id =>
        <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
          {id[0].toUpperCase() + id.slice(1)}
        </a>)}
    </nav>
    <button className="theme-toggle" type="button" onClick={onThemeChange}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        {theme === 'dark' ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" /></>
          : <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />}
      </svg>
    </button>
  </header>;
}

const projects = [
  {
    name: 'Tall Bridge Institute',
    type: 'Freelance · Full-stack web development',
    image: tallBridgeImage,
    alt: 'Tall Bridge Education redesigned homepage with learner imagery and lime green highlights',
    description: 'A platform that connects English as a Second Language teachers with clients and gives learners a path into ESL teaching, project management, and voice-over work.',
    contribution: 'I drafted the user stories before writing code, then used them to guide the frontend and backend implementation. I also integrated Paystack for payments.',
    tools: ['React', 'TypeScript', 'JavaScript', 'Bootstrap', 'Node.js', 'Supabase', 'Paystack'],
    href: 'https://www.tallbridgeinstitute.com/',
  },
  {
    name: 'Excelerate Talent Hub',
    type: 'Team project · Flutter development',
    image: excelerateImage,
    alt: 'Excelerate mobile dashboard showing the learning journey and programs navigation',
    portrait: true,
    description: 'An app where university students can complete courses, earn badges, and apply for jobs. Recruiters can review that learning history alongside applications.',
    contribution: 'I set up the Flutter project structure, worked on registration and both dashboards, and integrated Firebase to replace local JSON data. I worked with an international team across five one-week sprints.',
    tools: ['Flutter', 'Dart', 'Firebase'],
    href: androidBuild,
    linkLabel: 'Request an app demo',
  },
  {
    name: 'ComplaintsHQ',
    type: 'TS Academy capstone · Frontend development',
    image: complaintsImage,
    alt: 'ComplaintsHQ homepage with a blue Get started button',
    description: 'A complaint management portal where users can report issues and teams can track them through resolution.',
    contribution: 'I worked with a teammate on the landing page, user and admin dashboards, authentication screens, and loading states. I also integrated frontend calls to the backend.',
    href: 'https://ts-capstone-project.vercel.app/',
  },
  {
    name: 'Angles Communication Ventures',
    type: 'Client website',
    image: anglesImage,
    alt: 'Angles Communication Ventures homepage with installation services and a contact button',
    description: 'A website for a technical services business covering CCTV, power, networking, home automation, and entertainment installations.',
    contribution: 'I organized the site around services, past projects, and a direct WhatsApp contact path so visitors can explore the work and request a quote.',
    href: 'https://angles-communication.vercel.app/',
  },
  {
    name: 'Where Is My Rider',
    type: 'Hackathon · Team project',
    image: riderImage,
    alt: 'Where Is My Rider homepage with a waybill search and a delivery status preview',
    description: 'A delivery tracking prototype that lets customers look up a waybill and see their delivery status and estimated arrival time.',
    contribution: 'I worked on the frontend and pitch deck as part of a three-person team during a one-day hackathon.',
    href: 'https://where-is-my-rider.vercel.app/',
    linkLabel: 'Try the live demo',
  },
];

const caseStudies = [
  {
    heading: 'From an idea to a learning platform.',
    problem: 'Tall Bridge needed a clear way for learners to register and prospective tutors to apply, so the team could collect the right information and connect learners with teachers.',
    decision: 'I mapped the user stories before implementation, then built separate learner and tutor journeys. With payments becoming part of the platform, backend security was one of the areas I spent the most time working through.',
    result: 'The platform includes registration, tutor applications, email verification, and payment integration. I am now migrating it into a new design while preserving the existing functionality. The redesign is in progress.',
    lesson: 'A redesign reaches beyond the interface: account flows, integrations, and existing behavior need to remain connected as the presentation changes.',
    screens: [{image: roleScreen, caption: 'Separate entry points for learners and prospective tutors.'}, {image: tutorScreen, caption: 'Tutor applications collect the information needed for onboarding.'}, {image: verificationScreen, caption: 'Email verification sits within the application journey.'}, {image: languageScreen, caption: 'Language selection supports a broader audience.'}],
  },
  {
    heading: 'Learning that connects to opportunity.',
    problem: 'Students need a route from acquiring skills to finding places to use them. Recruiters need context about what an applicant has actually learned.',
    decision: 'I created the Flutter foundation, worked on registration and student/admin dashboards, and integrated Firebase to move the app from local JSON to connected data. I contributed these features within an international team across five weekly sprints.',
    result: 'The app brings courses, learning progress, badges, and job applications into one experience. Students see openings and apply; admins or partners can review their course history to inform assessments and interviews.',
    lesson: 'Moving beyond local data means thinking about how the same learning and application records appear to students and administrators.',
    screens: [],
  },
  {
    heading: 'Every complaint needs a clear next step.',
    problem: 'Users need to raise a concern and follow its progress. Administrators need an ordered queue and a reliable way to identify the complaint they are responding to.',
    decision: 'Working with my teammates, I helped connect the user and admin workflows. Timestamp ordering places the oldest complaints first. Reference IDs distinguish each complaint, and admin responses and status changes are reflected on the user side.',
    result: 'Users can submit a complaint and follow its status, including pending and resolved states. Administrators can work through the queue from oldest to newest and respond to the correct ticket.',
    lesson: 'Small data decisions—ordering, identifiers, and shared status—make a large difference to how understandable a workflow feels.',
    screens: [],
  },
];

const galleryItems = projects.map(({ image, name, alt }) => ({ image, text: name, alt }));

function ProjectGallery({ theme }) {
  const [active, setActive] = useState(0);
  const track = useRef(null);
  const gallery = useRef(null);
  const [opened, setOpened] = useState(null);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const dialog = useRef(null);
  const opener = useRef(null);
  const project = opened === null ? null : projects[opened];
  const story = opened === null ? null : caseStudies[opened];
  const autoplay = !paused && !interacting && !project && !reducedMotion;

  function openProject(index, trigger) {
    const button = trigger || (gallery.current
      ? track.current.parentElement.querySelectorAll('[data-gallery-list] button')[index] : null);
    opener.current = button || track.current.querySelectorAll('.gallery-card')[index];
    opener.current.focus({ preventScroll: true });
    setOpened(index);
  }

  function syncFallbackSelection(event) {
    const viewport = event.currentTarget;
    const cards = [...viewport.children];
    const center = viewport.scrollLeft + viewport.clientWidth / 2;
    const index = viewport.scrollLeft <= 1 ? 0
      : viewport.scrollWidth - viewport.clientWidth - viewport.scrollLeft <= 1 ? cards.length - 1
      : cards.reduce((best, card, index) =>
        Math.abs(card.offsetLeft + card.offsetWidth / 2 - center)
          < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - center) ? index : best, 0);
    setActive(index);
  }

  function select(index) {
    const next = (index + projects.length) % projects.length;
    if (gallery.current) {
      gallery.current.select(next);
      return;
    }
    const card = track.current.children[next];
    const viewport = track.current;
    setActive(next);
    viewport.scrollTo({
      left: card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  }

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (opened !== null && !dialog.current.open) dialog.current.showModal();
  }, [opened]);

  useEffect(() => {
    if (!autoplay || gallery.current) return;
    const timer = window.setInterval(() => {
      const viewport = track.current;
      if (!viewport || document.hidden || gallery.current) return;
      const bounds = viewport.getBoundingClientRect();
      if (bounds.bottom > 0 && bounds.top < window.innerHeight) select(active + 1);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [active, autoplay]);

  return <section className="shell section" id="work" aria-labelledby="work-title"
    onMouseEnter={() => setInteracting(true)}
    onMouseLeave={event => setInteracting(event.currentTarget.contains(document.activeElement))}
    onFocus={() => setInteracting(true)}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false);
    }}>
    <div className="work-heading">
      <div><p className="eyebrow">Web · Mobile · Full stack</p><h2 id="work-title">Ideas, made usable.</h2><p className="work-description">Client platforms, team builds, and experiments. Select a project to explore the problem and my part in solving it.</p></div>
      <div className="gallery-controls">
        {!reducedMotion && <button type="button" className="autoplay-toggle"
          onClick={() => setPaused(value => !value)}>{paused ? 'Play' : 'Pause'}</button>}
        <button type="button" onClick={() => select(active - 1)} aria-label="Previous project">←</button>
        <button type="button" onClick={() => select(active + 1)} aria-label="Next project">→</button>
      </div>
    </div>
    <div className="project-gallery">
      <CircularGallery items={galleryItems} apiRef={gallery} onActiveChange={setActive}
        aria-label="Featured projects" textColor={theme === 'dark' ? '#f5e8db' : '#24251c'} font="bold 30px Arial"
        bend={2.2} wave={0.35} itemAspect={1.65} itemSize={0.9}
        onItemClick={(_, index) => openProject(index)}
        openOnClick={false} intro={false} autoScroll={autoplay ? 1 : 0} />
      <div className="gallery-track" ref={track} onScroll={syncFallbackSelection}
        onKeyDown={event => {
          const steps = { ArrowLeft: -1, ArrowRight: 1 };
          if (!(event.key in steps) && event.key !== 'Home' && event.key !== 'End') return;
          event.preventDefault();
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? projects.length - 1
            : (active + steps[event.key] + projects.length) % projects.length;
          select(next);
          track.current.querySelectorAll('.gallery-card')[next].focus({ preventScroll: true });
        }}>
        {projects.map((item, index) => <div className="gallery-slide" key={item.name}>
          <button type="button" aria-pressed={index === active} aria-haspopup="dialog"
            className="gallery-card" onClick={event => { select(index); openProject(index, event.currentTarget); }}>
            <span className={item.portrait ? 'gallery-image portrait' : 'gallery-image'}>
              <img src={item.image} alt={item.alt} decoding="async" loading="lazy" />
            </span>
            <span className="gallery-title">{item.name}</span>
          </button>
        </div>)}
      </div>
    </div>
    <dialog className="project-dialog" ref={dialog} aria-labelledby="project-title"
      onKeyDown={event => {
        if (event.key !== 'Tab') return;
        const controls = event.currentTarget.querySelectorAll('button, a[href]');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}
      onClose={() => {
        setOpened(null);
        opener.current?.focus({ preventScroll: true });
      }}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      {project && <article className="project-overlay">
        <button className="project-close" type="button" autoFocus
          onClick={() => dialog.current.close()} aria-label="Close project">×</button>
        <div className="project-preview">
          <img src={project.image} alt={project.alt} />
        </div>
        <div className="project-copy">
          <p className="eyebrow">{project.type}</p>
          <h3 id="project-title">{project.name}</h3>
          <p>{project.description}</p>
          <h4>My role</h4>
          <p>{project.contribution}</p>
          {story && <div className="case-narrative">
            <h4>The problem</h4><p>{story.problem}</p>
            <h4>Engineering decisions</h4><p>{story.decision}</p>
            <h4>Result & current stage</h4><p>{story.result}</p>
            <h4>What I took from it</h4><p>{story.lesson}</p>
          </div>}
          {project.tools && <p className="stack">{project.tools.join(' / ')}</p>}
          <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
            {project.linkLabel || 'Try the live project'} ↗
          </a>
          {project.access && <small className="build-access">{project.access}</small>}
        </div>
        {story?.screens.length > 0 && <div className="case-screens"><h4>Inside the experience</h4><p className="demo-note">Screenshots use demonstration data.</p>{story.screens.map(screen => <figure key={screen.caption}><img src={screen.image} alt={screen.caption} loading="lazy" /><figcaption>{screen.caption}</figcaption></figure>)}</div>}
      </article>}
    </dialog>
    <div className="featured-stories">{caseStudies.map((story, index) => <button className="story-card" key={story.heading} onClick={event => openProject(index, event.currentTarget)} aria-haspopup="dialog"><span className="story-image"><img src={projects[index].image} alt={projects[index].alt} loading="lazy" /></span><span className="eyebrow">{projects[index].type}</span><h3>{projects[index].name}</h3><p>{story.heading}</p><span className="story-action">Read the case study</span></button>)}</div>
  </section>;
}

const treePositions = [1, 5, 8, 12, 16, 20, 24, 29, 34, 40, 60, 66, 71, 76, 81, 85, 89, 94, 98];

const workCameraPosition = 0.58;

function SunsetJourney({ theme }) {
  const journey = useRef(null);

  useEffect(() => {
    const element = journey.current;
    const stage = element.firstElementChild;
    const work = element.querySelector('#work');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function draw() {
      frame = 0;
      const stageHeight = stage.offsetHeight;
      const workBounds = work.getBoundingClientRect();
      const journeyBounds = element.getBoundingClientRect();
      // Reach the hold position as Work enters and resume as it leaves.
      const entryDistance = workBounds.top - journeyBounds.top - stageHeight;
      const entry = Math.min(1, Math.max(0, -journeyBounds.top / Math.max(1, entryDistance)));
      const exitStart = stageHeight * 0.35;
      const exitDistance = Math.max(1, exitStart + stageHeight - (journeyBounds.bottom - workBounds.bottom));
      const exit = Math.min(1, Math.max(0, (exitStart - workBounds.bottom) / exitDistance));
      const progress = motion.matches ? 0 : entry * workCameraPosition + exit * (1 - workCameraPosition);
      element.style.setProperty('--journey', progress);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', schedule);
    };
  }, []);

  return <div className="hero-journey" ref={journey}>
    <section className="hero" aria-labelledby="intro">
      <div className="sunset-scene" aria-hidden="true">
        <div className="sunset-sky"><i className="sunset-sun" /></div>
        <div className="sunset-range distant-range" />
        <div className="sunset-range near-range"><i /></div>
        <div className="sunset-valley" />
        <div className="sunset-forest">
          {treePositions.map((left, index) => <i key={left} style={{
            '--tree-left': `${left}%`,
            '--tree-size': `${[1, .64, .81, .53, .75][index % 5]}`,
          }} />)}
        </div>
      </div>
      <div className="hero-content shell">
        <h1 id="intro">Daniel Johnson</h1>
        <p className="hero-role">Software engineer</p>
        <p className="hero-tagline">I build solutions<span>.</span></p>
        <p className="hero-description">From a user story to a working product. Web, mobile, and everything that connects them.</p>
        <div className="hero-actions">
          <a className="button" href="#work">Explore my work</a>
          <a className="button cv-button" href="/documents/Daniel_Johnson_CV.pdf" download>Download CV</a>
        </div>
      </div>
    </section>
    <ProjectGallery theme={theme} />
  </div>;
}

const workingPractices = [
  {
    title: 'Start with the user',
    detail: 'For Tall Bridge Institute, I mapped what teachers, clients, and learners needed to do before I built the platform.',
    tools: 'User stories and product requirements',
  },
  {
    title: 'Build across the stack',
    detail: 'I integrated Paystack on Tall Bridge and helped move the Excelerate mobile app from local JSON to Firebase.',
    tools: 'React, TypeScript, Node.js, Supabase, Flutter, and Firebase',
  },
  {
    title: 'Test what can go wrong',
    detail: 'I use unit, system, and negative testing to check the expected flow and see what happens when something fails.',
    tools: 'Quality assurance',
  },
];

function About() {
  return <section className="about-section" id="about" aria-labelledby="about-title">
    <div className="shell about-content">
      <div className="about-portrait-layout"><figure className="portrait-frame"><img src={portrait} alt="Daniel Johnson wearing a navy suit" loading="lazy" /><figcaption>Daniel Akinkunmi Johnson · Software engineer</figcaption></figure><div>
      <div className="about-intro">
        <h2 id="about-title">About me<span>.</span></h2>
        <p>I’m Daniel Akinkunmi Johnson, a software engineering student at Miva Open University in Nigeria. I like being the bridge between an idea and something people can use. That has taken me from building Tall Bridge independently to shipping Flutter features with an international team across five weekly sprints.</p>
      </div>
      <div className="about-education">
        <h3>Education</h3>
        <p><strong>Miva Open University</strong><br />Software Engineering undergraduate</p>
      </div>
      </div></div>
      <div className="experience-strip"><div><span className="eyebrow">Independent development</span><h3>Tall Bridge</h3><p>User stories, full-stack implementation, payments, and an ongoing redesign.</p></div><div><span className="eyebrow">International collaboration</span><h3>Excelerate</h3><p>Flutter and Firebase contributions across five weekly sprints.</p></div><div><span className="eyebrow">Team delivery</span><h3>Capstone & hackathons</h3><p>Complaint workflows, frontend development, and communicating a product through a pitch.</p></div></div>
      <div className="process-intro"><div><p className="eyebrow">From understanding to implementation</p><h3 className="practice-heading">How I work</h3><p>A working product starts with understanding what someone needs to do—and what happens when things go wrong.</p></div><img src={workingPhoto} alt="Daniel seated at a table, listening attentively" loading="lazy" /></div>
      <div className="practice-grid">
        {workingPractices.map(practice => <article className="practice" key={practice.title}>
          <h4>{practice.title}</h4>
          <p>{practice.detail}</p>
          <p className="practice-tools">{practice.tools}</p>
        </article>)}
      </div>
      <div className="working-note">
        <h3>Building with AI, thinking for myself.</h3>
        <p>I use Codex and Claude to explore ideas and move through implementation. I review the code, trace integration issues, and test the result. In a team, I work through Git branches, sprint discussions, and shared API contracts.</p>
      </div>
      <div className="credential-path">
        <a className="project-link" href="#certificates">Explore my certificates ↓</a>
        <span aria-hidden="true" />
      </div>
    </div>
  </section>;
}

function Home({ theme }) {
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
  }, []);

  return <main id="main">
    <SunsetJourney theme={theme} />
    <About />
    <Certificates />
    <Contact />
  </main>;
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function changeTheme() {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try { localStorage.setItem('portfolio-theme', next); } catch {}
  }

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08 });
    document.querySelectorAll('.practice, .about-intro, .working-note, .contact-layout, .story-card, .experience-strip').forEach(el => {
      if (!reduced.matches) { el.classList.add('reveal'); observer.observe(el); }
    });
    return () => observer.disconnect();
  }, []);

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header theme={theme} onThemeChange={changeTheme} />
    <Home theme={theme} />
    <footer className="footer shell"><span>Daniel Akinkunmi Johnson</span><a href={github}>GitHub ↗</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
