import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initHeroCanvas } from './webgl/heroCanvas';
import {
  EDUCATION,
  ENGINEERING_NOTES,
  EXPERIENCES,
  formatMonthsDuration,
  getRoleMonths,
  getSkillExperienceLabel,
  KEY_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_STACK_LAYERS,
  SKILLS,
  type EducationItem,
  type EngineeringNote,
  type ExperienceItem,
  type ProjectItem,
  type SkillCategory,
  type SkillDepth,
  type SkillItem,
} from './data/portfolioData';
import { RESUME_PDF_BASE64 } from './data/resumePdfData';
import { ProjectVisual } from './components/ProjectVisual';

gsap.registerPlugin(ScrollTrigger);

function createFallbackPdfBlob(): Blob {
  const binary = window.atob(RESUME_PDF_BASE64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: 'application/pdf' });
}

async function fetchValidPdfBlob(url: string): Promise<Blob> {
  try {
    const res = await fetch(url, { credentials: 'include' });
    if (res.ok) {
      const buf = await res.arrayBuffer();
      const head = new Uint8Array(buf.slice(0, 5));
      if (
        buf.byteLength > 200 &&
        head[0] === 0x25 &&
        head[1] === 0x50 &&
        head[2] === 0x44 &&
        head[3] === 0x46
      ) {
        return new Blob([buf], { type: 'application/pdf' });
      }
    }
  } catch {
    // Fall back to bundled original PDF bytes below
  }
  return createFallbackPdfBlob();
}

type ProjectFilter = 'all' | 'enterprise' | 'fintech' | 'commerce';
type ResumeFilter = 'all' | 'experience' | 'education' | 'pdf';
type SkillFilter = 'All' | SkillCategory;
type DepthFilter = 'All Levels' | SkillDepth;
type NoteFilter = 'All' | EngineeringNote['category'];

type UnifiedResumeEntry =
  | { kind: 'experience'; id: string; item: ExperienceItem }
  | { kind: 'education'; id: string; item: EducationItem };

interface ContactMessage {
  name: string;
  email: string;
  topic: string;
  message: string;
  sentAt: string;
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Projects state
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  // Unified Interactive Resume state
  const [resumeFilter, setResumeFilter] = useState<ResumeFilter>('all');
  const [resumeQuery, setResumeQuery] = useState<string>('');
  const [selectedResumeId, setSelectedResumeId] = useState<string>(
    EXPERIENCES[0].id
  );
  const [showAllRoles, setShowAllRoles] = useState<boolean>(false);

  // Skills Matrix Table + Depth Filter + Accordion state
  const [skillFilter, setSkillFilter] = useState<SkillFilter>('All');
  const [depthFilter, setDepthFilter] = useState<DepthFilter>('All Levels');
  const [skillQuery, setSkillQuery] = useState<string>('');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('reactjs');
  const [openLayerId, setOpenLayerId] = useState<string>('');

  // Engineering Notes state
  const [noteFilter, setNoteFilter] = useState<NoteFilter>('All');
  const [noteQuery, setNoteQuery] = useState<string>('');
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  // Contact Form state
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [contactName, setContactName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [contactTopic, setContactTopic] = useState<string>(
    'Full Stack Developer Role'
  );
  const [contactBody, setContactBody] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [sentMessage, setSentMessage] = useState<ContactMessage | null>(null);

  const [pdfBlobUrl, setPdfBlobUrl] = useState<string>('');
  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const projectsGridRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    let active = true;
    let createdUrl = '';
    fetchValidPdfBlob(PROFILE.resumePdfSrc).then((blob) => {
      if (!active) return;
      createdUrl = URL.createObjectURL(blob);
      setPdfBlobUrl(createdUrl);
    });
    return () => {
      active = false;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleDownloadResume = async () => {
    const blob = await fetchValidPdfBlob(PROFILE.resumePdfSrc);
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'Shivam_Tiwari_Resume.pdf';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1500);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const cleanupHeroGl = initHeroCanvas(heroCanvasRef.current);

    let lenis: InstanceType<typeof Lenis> | null = null;
    let lenisTicker: ((time: number) => void) | null = null;
    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.0,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on('scroll', ScrollTrigger.update);
      lenisTicker = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(lenisTicker);
      gsap.ticker.lagSmoothing(0);
    }

    const gsapCtx = gsap.context(() => {
      if (prefersReduced) return;
      if (projectsGridRef.current) {
        gsap.from('.reveal-tile', {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: projectsGridRef.current,
            start: 'top 86%',
            once: true,
          },
        });
      }
    });

    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      cleanupHeroGl();
      gsapCtx.revert();
      if (lenisTicker) gsap.ticker.remove(lenisTicker);
      lenis?.destroy();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeProjectId) setActiveProjectId(null);
        if (activeNoteId) setActiveNoteId(null);
        if (mobileMenuOpen) setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeNoteId, activeProjectId, mobileMenuOpen]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const activeProject: ProjectItem | null = useMemo(() => {
    if (!activeProjectId) return null;
    return PROJECTS.find((p) => p.id === activeProjectId) ?? null;
  }, [activeProjectId]);

  const unifiedResumeEntries: UnifiedResumeEntry[] = useMemo(() => {
    const expEntries: UnifiedResumeEntry[] = EXPERIENCES.map((item) => ({
      kind: 'experience',
      id: item.id,
      item,
    }));
    const eduEntries: UnifiedResumeEntry[] = EDUCATION.map((item) => ({
      kind: 'education',
      id: item.id,
      item,
    }));

    let combined: UnifiedResumeEntry[] = [];
    if (resumeFilter === 'experience') combined = expEntries;
    else if (resumeFilter === 'education') combined = eduEntries;
    else combined = [...expEntries, ...eduEntries];

    const q = resumeQuery.trim().toLowerCase();
    if (!q) return combined;

    return combined.filter((entry) => {
      if (entry.kind === 'experience') {
        const exp = entry.item;
        return (
          exp.role.toLowerCase().includes(q) ||
          exp.company.toLowerCase().includes(q) ||
          exp.stack.some((s) => s.toLowerCase().includes(q)) ||
          exp.highlights.some((h) => h.toLowerCase().includes(q))
        );
      }
      const edu = entry.item;
      return (
        edu.degree.toLowerCase().includes(q) ||
        edu.institution.toLowerCase().includes(q) ||
        edu.location.toLowerCase().includes(q)
      );
    });
  }, [resumeFilter, resumeQuery]);

  const selectedResumeEntry: UnifiedResumeEntry | null = useMemo(() => {
    return (
      unifiedResumeEntries.find((entry) => entry.id === selectedResumeId) ??
      unifiedResumeEntries[0] ??
      null
    );
  }, [selectedResumeId, unifiedResumeEntries]);

  const filteredSkills = useMemo(() => {
    const q = skillQuery.trim().toLowerCase();
    return SKILLS.filter((skill) => {
      const catMatch =
        skillFilter === 'All' || skill.category === skillFilter;
      const depthMatch =
        depthFilter === 'All Levels' || skill.depth === depthFilter;
      const textMatch =
        !q ||
        skill.name.toLowerCase().includes(q) ||
        skill.context.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q);
      return catMatch && depthMatch && textMatch;
    });
  }, [depthFilter, skillFilter, skillQuery]);

  const selectedSkill: SkillItem = useMemo(
    () =>
      SKILLS.find((s) => s.id === selectedSkillId) ??
      filteredSkills[0] ??
      SKILLS[0],
    [selectedSkillId, filteredSkills]
  );

  const filteredNotes = useMemo(() => {
    const q = noteQuery.trim().toLowerCase();
    return ENGINEERING_NOTES.filter((note) => {
      const catMatch = noteFilter === 'All' || note.category === noteFilter;
      const textMatch =
        !q ||
        note.title.toLowerCase().includes(q) ||
        note.summary.toLowerCase().includes(q) ||
        note.keyInsight.toLowerCase().includes(q) ||
        note.stack.some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [noteFilter, noteQuery]);

  const activeNote: EngineeringNote | null = useMemo(() => {
    if (!activeNoteId) return null;
    return ENGINEERING_NOTES.find((n) => n.id === activeNoteId) ?? null;
  }, [activeNoteId]);

  const navigateProject = (direction: -1 | 1) => {
    if (!activeProject) return;
    const idx = PROJECTS.findIndex((p) => p.id === activeProject.id);
    const nextIdx = (idx + direction + PROJECTS.length) % PROJECTS.length;
    setActiveProjectId(PROJECTS[nextIdx].id);
  };

  const jumpToRole = (roleId: string) => {
    setResumeFilter('all');
    setResumeQuery('');
    setSelectedResumeId(roleId);
    setShowAllRoles(false);
    document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' });
  };

  const jumpToSkill = (techName: string) => {
    const normalized = techName.trim().toLowerCase();
    const match = SKILLS.find(
      (s) =>
        s.name.toLowerCase() === normalized ||
        s.name.toLowerCase().includes(normalized) ||
        normalized.includes(s.name.toLowerCase())
    );
    if (match) {
      setSkillFilter('All');
      setDepthFilter('All Levels');
      setSkillQuery('');
      setSelectedSkillId(match.id);
    } else {
      setSkillFilter('All');
      setDepthFilter('All Levels');
      setSkillQuery(techName);
    }
    document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
  };

  const viewSkillProjects = (skill: SkillItem) => {
    if (skill.usedInProjects.length > 0) {
      const firstProj = PROJECTS.find((p) => p.id === skill.usedInProjects[0]);
      if (firstProj) {
        setProjectFilter('all');
        setActiveProjectId(firstProj.id);
        return;
      }
    }
    setProjectFilter('all');
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
      }, 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handlePrintResume = () => {
    setResumeFilter('all');
    setShowAllRoles(true);
    window.setTimeout(() => {
      window.print();
    }, 80);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedBody = contactBody.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (trimmedBody.length < 10) {
      setFormError('Please include a brief message (at least 10 characters).');
      return;
    }

    setFormError('');
    setSentMessage({
      name: trimmedName,
      email: trimmedEmail,
      topic: contactTopic,
      message: trimmedBody,
      sentAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setContactName('');
    setContactEmail('');
    setContactBody('');
  };

  const mailtoHref = useMemo(() => {
    const topic = sentMessage?.topic ?? contactTopic;
    const subject = encodeURIComponent(`Portfolio Inquiry: ${topic}`);
    const bodyText = sentMessage
      ? `Hi Shivam,\n\n${sentMessage.message}\n\nBest,\n${sentMessage.name} (${sentMessage.email})`
      : contactBody
      ? `Hi Shivam,\n\n${contactBody}\n\nBest,\n${contactName}`
      : 'Hi Shivam,\n\nI came across your portfolio and would like to connect.';
    return `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(
      bodyText
    )}`;
  }, [contactBody, contactName, contactTopic, sentMessage]);

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      {/* Strict 3-Zone Top Bar */}
      <header className="site-header" id="site-header">
        <div className="container header-inner">
          <a
            href="#hero"
            className="brand-lockup"
            aria-label="Shivam Tiwari Home"
          >
            Shivam Tiwari
          </a>

          <nav className="header-nav" aria-label="Primary">
            <a href="#projects" className="nav-link">
              Projects
            </a>
            <a href="#resume" className="nav-link">
              Resume
            </a>
            <a href="#skills" className="nav-link">
              Skills
            </a>
            <a href="#notes" className="nav-link">
              Articles
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>

          <div className="header-cta-wrap">
            <a href="#contact" className="btn btn-primary btn-sm">
              Get in Touch
            </a>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-nav-panel"
            className="mobile-nav-panel"
            aria-label="Mobile Navigation"
          >
            <div className="container mobile-nav-links">
              <a
                href="#projects"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Projects
              </a>
              <a
                href="#resume"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Resume
              </a>
              <a
                href="#skills"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Skills
              </a>
              <a
                href="#notes"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Articles
              </a>
              <a
                href="#contact"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* HERO SECTION: Clean 2-Column Split + Pure Framed 3:4 Laptop Portrait + 4-Card KPI Strip */}
        <section id="hero" className="hero">
          <canvas
            ref={heroCanvasRef}
            id="hero-gl-canvas"
            className="hero-canvas"
            aria-hidden="true"
          />

          <div className="container hero-container">
            <div className="hero-split">
              <div className="hero-left">
                <p className="hero-kicker">{PROFILE.availabilityStatus}</p>

                <h1 className="hero-title">
                  Building full-stack web apps &amp; enterprise platforms.
                </h1>

                <p className="hero-sub">{PROFILE.summary}</p>

                <p className="hero-location-line">
                  {PROFILE.location}
                  <span aria-hidden="true"> · </span>
                  {PROFILE.role} at {PROFILE.currentCompany}
                  <span aria-hidden="true"> · </span>
                  Sept 2025 – Present
                </p>

                <div className="hero-actions">
                  <a href="#projects" className="btn btn-primary">
                    View Projects
                  </a>
                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    className="btn btn-ghost"
                  >
                    Download Resume
                  </button>
                  <button
                    type="button"
                    className="theme-switch-btn"
                    aria-label={`Switch to ${
                      theme === 'light' ? 'dark' : 'light'
                    } theme`}
                    onClick={handleToggleTheme}
                  >
                    {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                  </button>
                </div>
              </div>

              <div className="hero-right">
                <div className="hero-portrait-card">
                  <div className="hero-portrait-media">
                    <img
                      src={PROFILE.portraitLightSrc}
                      alt="Shivam Tiwari working on his laptop in a sunlit IT software studio"
                      referrerPolicy="no-referrer"
                      className={`hero-portrait-img${
                        theme === 'light' ? ' is-active' : ''
                      }`}
                    />
                    <img
                      src={PROFILE.portraitDarkSrc}
                      alt="Shivam Tiwari working on his laptop in an evening IT software studio"
                      referrerPolicy="no-referrer"
                      className={`hero-portrait-img${
                        theme === 'dark' ? ' is-active' : ''
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4-Card KPI Strip directly below Hero matching CV calculations */}
            <div className="hero-metrics-strip" aria-label="Verified CV highlights">
              {KEY_METRICS.map((metric) => (
                <div key={metric.label} className="hero-metric-card">
                  <span className="hero-metric-value">{metric.value}</span>
                  <span className="hero-metric-label">{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 01: Selected Works — 3-Column Projects Showcase */}
        <section id="projects" className="projects-section">
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="section-kicker">01 · Selected Works</p>
                <h2 className="section-title">Projects Showcase</h2>
                <p className="section-sub">
                  Full-stack React, Angular, PHP, Laravel, and MySQL web
                  platforms delivered across enterprise CRM, insurance
                  brokerage, finance, casting, and healthcare.
                </p>
              </div>

              <div
                className="segmented-control"
                role="tablist"
                aria-label="Filter projects by domain"
              >
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'enterprise', label: 'Enterprise CRM' },
                    { id: 'fintech', label: 'FinTech & Insurance' },
                    { id: 'commerce', label: 'Health & Media' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={projectFilter === tab.id}
                    className={`seg-btn${
                      projectFilter === tab.id ? ' is-active' : ''
                    }`}
                    onClick={() => setProjectFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="projects-grid-3" ref={projectsGridRef}>
              {filteredProjects.map((project) => (
                <article key={project.id} className="project-card-3 reveal-tile">
                  <div className="project-media-frame">
                    <ProjectVisual variant={project.visualVariant} compact />
                  </div>

                  <div className="project-card-3-body">
                    <div className="project-card-head">
                      <span className="project-client tabular-nums">
                        {project.year} · {project.domain}
                      </span>
                      <span className="project-index">{project.client}</span>
                    </div>

                    <h3 className="project-card-title">{project.title}</h3>
                    <p className="project-card-summary">
                      {project.architectureSummary}
                    </p>

                    <p className="project-stack-line">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="project-pair-row">
                      {project.highlightPairs.map((pair) => (
                        <div key={pair.label} className="project-pair-cell">
                          <span className="pair-label">{pair.label}</span>
                          <span className="pair-detail">{pair.detail}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="btn btn-ghost btn-full project-case-btn"
                      onClick={() => setActiveProjectId(project.id)}
                    >
                      Case Study
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 02: Experience & Education — Interactive CV */}
        <section id="resume" className="resume-section band-tinted">
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="section-kicker">02 · Interactive Resume</p>
                <h2 className="section-title">Experience &amp; Education</h2>
                <p className="section-sub">
                  Verified roles at Peocit Technology, Quantique Metadata Pvt
                  Ltd., and Primary Key Technology Pvt Ltd., plus B.Tech in
                  Computer Science.
                </p>
              </div>

              <div className="resume-top-actions">
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="btn btn-primary btn-sm"
                >
                  Download Resume
                </button>
                <button
                  type="button"
                  onClick={handlePrintResume}
                  className="btn btn-ghost btn-sm"
                >
                  Print Page
                </button>
              </div>
            </div>

            <div className="resume-controls-bar">
              <div
                className="segmented-control"
                role="tablist"
                aria-label="Filter career and academic record"
              >
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'experience', label: 'Experience' },
                    { id: 'education', label: 'Education' },
                    { id: 'pdf', label: 'PDF Viewer' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={resumeFilter === tab.id}
                    className={`seg-btn${
                      resumeFilter === tab.id ? ' is-active' : ''
                    }`}
                    onClick={() => {
                      setResumeFilter(tab.id);
                      setShowAllRoles(false);
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {resumeFilter !== 'pdf' && (
                <div className="resume-search-actions">
                  <div className="inline-search-wrap">
                    <label htmlFor="resume-search" className="sr-only">
                      Filter by role, company, or tech
                    </label>
                    <input
                      id="resume-search"
                      type="search"
                      value={resumeQuery}
                      onChange={(e) => setResumeQuery(e.target.value)}
                      placeholder="Filter by role, company, or tech..."
                      className="compact-search-input"
                    />
                  </div>
                  <button
                    type="button"
                    className="btn-text-action"
                    onClick={() => setShowAllRoles((prev) => !prev)}
                  >
                    {showAllRoles ? 'Inspector View' : 'Full Timeline'}
                  </button>
                </div>
              )}
            </div>

            {resumeFilter === 'pdf' ? (
              <div className="pdf-viewer-card">
                <div className="pdf-viewer-bar">
                  <span className="pdf-viewer-title">
                    Shivam_Tiwari_Resume.pdf — Verified Document
                  </span>
                  <div className="pdf-viewer-actions">
                    <a
                      href={pdfBlobUrl || PROFILE.resumePdfSrc}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-text-action"
                    >
                      Open in New Tab ↗
                    </a>
                    <button
                      type="button"
                      onClick={handleDownloadResume}
                      className="btn btn-primary btn-sm"
                    >
                      Download PDF
                    </button>
                  </div>
                </div>
                <iframe
                  src={pdfBlobUrl || PROFILE.resumePdfSrc}
                  title="Shivam Tiwari Resume PDF"
                  className="pdf-iframe"
                />
              </div>
            ) : showAllRoles ? (
              <div className="resume-all-grid">
                {unifiedResumeEntries.map((entry) =>
                  entry.kind === 'experience' ? (
                    <article key={entry.id} className="resume-all-card">
                      <div className="resume-detail-header">
                        <div>
                          <p className="resume-detail-meta">
                            <span>{entry.item.period}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {formatMonthsDuration(getRoleMonths(entry.item))}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{entry.item.location}</span>
                          </p>
                          <h3 className="resume-detail-role">
                            {entry.item.role}
                          </h3>
                          <p className="resume-detail-company">
                            {entry.item.company}
                          </p>
                        </div>
                      </div>

                      <ul className="resume-highlights">
                        {entry.item.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>

                      <div className="resume-detail-stack">
                        <span className="resume-detail-label">Stack:</span>
                        <span className="resume-detail-stack-list">
                          {entry.item.stack.join(' · ')}
                        </span>
                      </div>
                    </article>
                  ) : (
                    <article key={entry.id} className="resume-all-card">
                      <div className="resume-detail-header">
                        <div>
                          <p className="resume-detail-meta">
                            <span>{entry.item.period}</span>
                            <span aria-hidden="true">·</span>
                            <span>{entry.item.score}</span>
                            <span aria-hidden="true">·</span>
                            <span>{entry.item.location}</span>
                          </p>
                          <h3 className="resume-detail-role">
                            {entry.item.degree}
                          </h3>
                          <p className="resume-detail-company">
                            {entry.item.institution}
                          </p>
                        </div>
                      </div>
                      <ul className="resume-highlights">
                        {entry.item.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </article>
                  )
                )}
              </div>
            ) : (
              <div className="resume-split">
                <div
                  className="resume-timeline-list"
                  role="tablist"
                  aria-label="Resume timeline entries"
                >
                  {unifiedResumeEntries.length === 0 ? (
                    <div className="resume-empty-box">
                      <p>No records match "{resumeQuery}".</p>
                      <button
                        type="button"
                        className="btn-text-action"
                        onClick={() => {
                          setResumeFilter('all');
                          setResumeQuery('');
                        }}
                      >
                        Reset Filter
                      </button>
                    </div>
                  ) : (
                    unifiedResumeEntries.map((entry) => {
                      const isSelected = selectedResumeEntry?.id === entry.id;
                      if (entry.kind === 'experience') {
                        const exp = entry.item;
                        const computedDur = formatMonthsDuration(
                          getRoleMonths(exp)
                        );
                        return (
                          <button
                            key={entry.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            className={`timeline-item${
                              isSelected ? ' is-active' : ''
                            }`}
                            onClick={() => setSelectedResumeId(entry.id)}
                          >
                            <div className="timeline-item-top">
                              <span>
                                {exp.period} · Experience ({computedDur})
                              </span>
                            </div>
                            <span className="timeline-role">{exp.role}</span>
                            <span className="timeline-company">
                              {exp.company} · {exp.location}
                            </span>
                          </button>
                        );
                      }

                      const edu = entry.item;
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          className={`timeline-item${
                            isSelected ? ' is-active' : ''
                          }`}
                          onClick={() => setSelectedResumeId(entry.id)}
                        >
                          <div className="timeline-item-top">
                            <span>
                              {edu.period} · Education ({edu.score})
                            </span>
                          </div>
                          <span className="timeline-role">{edu.degree}</span>
                          <span className="timeline-company">
                            {edu.institution} · {edu.location}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>

                {selectedResumeEntry && (
                  <article className="resume-detail-panel" aria-live="polite">
                    {selectedResumeEntry.kind === 'experience' ? (
                      <>
                        <div className="resume-detail-header">
                          <div>
                            <p className="resume-detail-meta">
                              <span>{selectedResumeEntry.item.period}</span>
                              <span aria-hidden="true">·</span>
                              <span>
                                Experience (
                                {formatMonthsDuration(
                                  getRoleMonths(selectedResumeEntry.item)
                                )}
                                )
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{selectedResumeEntry.item.location}</span>
                            </p>
                            <h3 className="resume-detail-role">
                              {selectedResumeEntry.item.role}
                            </h3>
                            <p className="resume-detail-company">
                              {selectedResumeEntry.item.company}
                            </p>
                          </div>
                        </div>

                        <div className="resume-section-group">
                          <h4 className="resume-group-title">
                            Key Deliverables &amp; Impact
                          </h4>
                          <ul className="resume-highlights">
                            {selectedResumeEntry.item.highlights.map(
                              (bullet) => (
                                <li key={bullet}>{bullet}</li>
                              )
                            )}
                          </ul>
                        </div>

                        <div className="resume-section-group">
                          <h4 className="resume-group-title">
                            Technologies Applied
                          </h4>
                          <p className="resume-tech-string">
                            {selectedResumeEntry.item.stack.join(' · ')}
                          </p>
                          <div className="resume-inspect-row">
                            <span className="resume-inspect-label">
                              Inspect in Skills Matrix:
                            </span>
                            {selectedResumeEntry.item.stack.map((tech) => (
                              <button
                                key={tech}
                                type="button"
                                className="btn-inline-underline"
                                onClick={() => jumpToSkill(tech)}
                              >
                                {tech}
                              </button>
                            ))}
                          </div>
                        </div>

                        {selectedResumeEntry.item.relatedProjects.length >
                          0 && (
                          <div className="resume-related">
                            <span className="resume-detail-label">
                              Related Projects:
                            </span>
                            <div className="resume-related-links">
                              {selectedResumeEntry.item.relatedProjects.map(
                                (pid) => {
                                  const proj = PROJECTS.find(
                                    (p) => p.id === pid
                                  );
                                  if (!proj) return null;
                                  return (
                                    <button
                                      key={pid}
                                      type="button"
                                      className="btn-inline-link"
                                      onClick={() => setActiveProjectId(proj.id)}
                                    >
                                      {proj.title} →
                                    </button>
                                  );
                                }
                              )}
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="resume-detail-header">
                          <div>
                            <p className="resume-detail-meta">
                              <span>{selectedResumeEntry.item.period}</span>
                              <span aria-hidden="true">·</span>
                              <span>Education</span>
                              <span aria-hidden="true">·</span>
                              <span>{selectedResumeEntry.item.location}</span>
                            </p>
                            <h3 className="resume-detail-role">
                              {selectedResumeEntry.item.degree}
                            </h3>
                            <p className="resume-detail-company">
                              {selectedResumeEntry.item.institution}
                            </p>
                          </div>
                        </div>

                        <div className="resume-detail-stack">
                          <span className="resume-detail-label">
                            Academic Score:
                          </span>
                          <span className="resume-detail-stack-list tabular-nums">
                            {selectedResumeEntry.item.score}
                          </span>
                        </div>

                        <ul className="resume-highlights">
                          {selectedResumeEntry.item.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </article>
                )}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 03: Technical Capabilities — Skills Matrix */}
        <section id="skills" className="skills-section">
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="section-kicker">03 · Technical Capabilities</p>
                <h2 className="section-title">Skills Matrix</h2>
                <p className="section-sub">
                  Filter by engineering domain or depth level, then select any
                  capability to inspect real CV-calculated experience and
                  project usage.
                </p>
              </div>
            </div>

            <div className="skills-controls-row">
              <div
                className="segmented-control"
                role="tablist"
                aria-label="Filter skills by domain"
              >
                {(
                  [
                    'All',
                    'Languages',
                    'Frameworks & Runtime',
                    'Databases',
                    'Tools & Environment',
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={skillFilter === cat}
                    className={`seg-btn${
                      skillFilter === cat ? ' is-active' : ''
                    }`}
                    onClick={() => setSkillFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="skills-right-controls">
                <div
                  className="segmented-control"
                  role="tablist"
                  aria-label="Filter skills by depth level"
                >
                  {(
                    ['All Levels', 'Core', 'Production', 'Tooling'] as const
                  ).map((level) => (
                    <button
                      key={level}
                      type="button"
                      role="tab"
                      aria-selected={depthFilter === level}
                      className={`seg-btn${
                        depthFilter === level ? ' is-active' : ''
                      }`}
                      onClick={() => setDepthFilter(level)}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="skills-table-layout">
              {/* Clean 4-Column Interactive Table with Dynamic CV Durations */}
              <div className="skills-table-card">
                <div className="skills-table-searchbar">
                  <label htmlFor="skill-search" className="sr-only">
                    Search capability
                  </label>
                  <input
                    id="skill-search"
                    type="search"
                    value={skillQuery}
                    onChange={(e) => setSkillQuery(e.target.value)}
                    placeholder="Filter technology (React, Angular, Laravel, MongoDB, MySQL)..."
                    className="table-search-input"
                  />
                </div>
                <div className="skills-table-scroll">
                  <table className="skills-table">
                    <thead>
                      <tr>
                        <th scope="col">Capability</th>
                        <th scope="col">Domain</th>
                        <th scope="col">Depth</th>
                        <th scope="col">Experience</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredSkills.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="skills-table-empty">
                            <p>No capabilities match the current filter.</p>
                            <button
                              type="button"
                              className="btn-text-action"
                              onClick={() => {
                                setSkillFilter('All');
                                setDepthFilter('All Levels');
                                setSkillQuery('');
                              }}
                            >
                              Reset Filters
                            </button>
                          </td>
                        </tr>
                      ) : (
                        filteredSkills.map((skill) => {
                          const isSelected = selectedSkill.id === skill.id;
                          const expLabel = getSkillExperienceLabel(
                            skill.usedInRoles
                          );
                          return (
                            <tr
                              key={skill.id}
                              tabIndex={0}
                              aria-selected={isSelected}
                              className={`skills-row${
                                isSelected ? ' is-active' : ''
                              }`}
                              onClick={() => setSelectedSkillId(skill.id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setSelectedSkillId(skill.id);
                                }
                              }}
                            >
                              <td className="skill-td-name">
                                <span className="skill-row-name">
                                  {skill.name}
                                </span>
                              </td>
                              <td className="skill-td-cat">{skill.category}</td>
                              <td className="skill-td-scope">{skill.depth}</td>
                              <td className="skill-td-usage tabular-nums">
                                {expLabel}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Column: Stack Layer Accordion + Sticky Inspector */}
              <div className="skills-sidebar-col">
                <div className="stack-accordion-card">
                  <div className="stack-accordion-list">
                    {SKILL_STACK_LAYERS.map((layer) => {
                      const isOpen = openLayerId === layer.id;
                      return (
                        <div key={layer.id} className="stack-accordion-item">
                          <button
                            type="button"
                            className="stack-accordion-trigger"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setOpenLayerId(isOpen ? '' : layer.id)
                            }
                          >
                            <span>
                              {layer.index} {layer.title}
                            </span>
                            <span className="accordion-sign">
                              {isOpen ? '−' : '+'}
                            </span>
                          </button>
                          {isOpen && (
                            <div className="stack-accordion-panel">
                              <p className="accordion-summary">
                                {layer.summary}
                              </p>
                              <p className="accordion-techs">
                                {layer.technologies.join(' · ')}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <aside
                  className="skill-inspector"
                  aria-label="Selected skill inspector"
                >
                  <p className="inspector-kicker">
                    {selectedSkill.category} · {selectedSkill.depth} ·{' '}
                    {getSkillExperienceLabel(selectedSkill.usedInRoles)}
                  </p>
                  <h3 className="inspector-title">{selectedSkill.name}</h3>
                  <p className="inspector-desc">{selectedSkill.context}</p>

                  <div className="inspector-group">
                    <span className="inspector-label">
                      Applied in Projects ({selectedSkill.usedInProjects.length}
                      )
                    </span>
                    {selectedSkill.usedInProjects.length > 0 ? (
                      <div className="inspector-links">
                        {selectedSkill.usedInProjects.map((pid) => {
                          const proj = PROJECTS.find((p) => p.id === pid);
                          if (!proj) return null;
                          return (
                            <button
                              key={pid}
                              type="button"
                              className="inspector-link-row"
                              onClick={() => setActiveProjectId(proj.id)}
                            >
                              <span>
                                {proj.title} — {proj.client}
                              </span>
                              <span className="tabular-nums">{proj.year}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="inspector-empty">
                        Applied across MERN stack web applications and APIs at
                        Peocit Technology.
                      </p>
                    )}
                  </div>

                  <div className="inspector-group">
                    <span className="inspector-label">
                      Career Roles ({selectedSkill.usedInRoles.length})
                    </span>
                    <div className="inspector-links">
                      {selectedSkill.usedInRoles.map((rid) => {
                        const role = EXPERIENCES.find((r) => r.id === rid);
                        if (!role) return null;
                        return (
                          <button
                            key={rid}
                            type="button"
                            className="inspector-link-row"
                            onClick={() => jumpToRole(role.id)}
                          >
                            <span>
                              {role.role} · {role.company}
                            </span>
                            <span>→</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    onClick={() => viewSkillProjects(selectedSkill)}
                  >
                    View {selectedSkill.name} Projects
                  </button>
                </aside>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Technical Writing — Architecture & Optimization Notes */}
        <section id="notes" className="notes-section band-tinted">
          <div className="container">
            <div className="section-header-row">
              <div>
                <p className="section-kicker">04 · Technical Writing</p>
                <h2 className="section-title">
                  Full-Stack &amp; Architecture Notes
                </h2>
                <p className="section-sub">
                  Practical engineering notes from building React, Angular,
                  Node.js/Express, PHP/Laravel systems, and optimizing MongoDB
                  &amp; MySQL databases.
                </p>
              </div>
            </div>

            <div className="skills-controls-row">
              <div
                className="segmented-control"
                role="tablist"
                aria-label="Filter technical notes"
              >
                {(
                  [
                    'All',
                    'Backend & Security',
                    'Databases',
                    'Frontend & Workflow',
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={noteFilter === cat}
                    className={`seg-btn${
                      noteFilter === cat ? ' is-active' : ''
                    }`}
                    onClick={() => setNoteFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="inline-search-wrap">
                <label htmlFor="notes-search" className="sr-only">
                  Search React, Angular, Laravel, MongoDB, MySQL
                </label>
                <input
                  id="notes-search"
                  type="search"
                  value={noteQuery}
                  onChange={(e) => setNoteQuery(e.target.value)}
                  placeholder="Search Laravel, MongoDB, MySQL, Angular..."
                  className="compact-search-input"
                />
              </div>
            </div>

            <div className="notes-grid-2">
              {filteredNotes.length === 0 ? (
                <div className="resume-empty-box notes-empty">
                  <p>No engineering notes match "{noteQuery}".</p>
                  <button
                    type="button"
                    className="btn-text-action"
                    onClick={() => {
                      setNoteFilter('All');
                      setNoteQuery('');
                    }}
                  >
                    Reset Filter
                  </button>
                </div>
              ) : (
                filteredNotes.map((note) => (
                  <article key={note.id} className="note-card">
                    <div className="note-card-top">
                      <span className="note-meta tabular-nums">
                        {note.category} · {note.year} · {note.readTime}
                      </span>
                    </div>
                    <h3 className="note-card-title">{note.title}</h3>
                    <p className="note-card-summary">{note.summary}</p>
                    <p className="note-insight-box">
                      <strong>Key insight:</strong> {note.keyInsight}
                    </p>
                    <div className="note-card-foot">
                      <span className="note-stack-inline">
                        {note.stack.join(' · ')}
                      </span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setActiveNoteId(note.id)}
                      >
                        Read Article
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>

        {/* SECTION 05: Get in Touch — Start a Conversation */}
        <section id="contact" className="contact-section">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-left-panel">
                <div>
                  <p className="section-kicker">05 · Get in Touch</p>
                  <h2 className="section-title">Start a Conversation</h2>
                  <p className="section-sub">
                    Full Stack Developer building scalable web applications
                    across MongoDB, Express.js, React.js, Node.js, Angular, PHP,
                    and Laravel.
                  </p>
                </div>

                <div className="contact-mini-card">
                  <img
                    src={
                      theme === 'dark'
                        ? PROFILE.portraitDarkSrc
                        : PROFILE.portraitLightSrc
                    }
                    alt={PROFILE.name}
                    className="contact-avatar"
                  />
                  <div>
                    <h3 className="contact-mini-name">{PROFILE.name}</h3>
                    <p className="contact-mini-role">
                      {PROFILE.role} at {PROFILE.currentCompany} · Sept 2025 –
                      Present
                    </p>
                  </div>
                </div>

                <div className="contact-list">
                  <div className="contact-row">
                    <div>
                      <span className="contact-key">Direct Email</span>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="contact-val-link"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      className="btn-inline-copy"
                      onClick={handleCopyEmail}
                    >
                      {copiedEmail ? 'Copied' : 'Copy Email'}
                    </button>
                  </div>

                  <div className="contact-row">
                    <div>
                      <span className="contact-key">Phone</span>
                      <a
                        href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                        className="contact-val-link tabular-nums"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>

                  <div className="contact-row">
                    <div>
                      <span className="contact-key">Location</span>
                      <span className="contact-val">{PROFILE.location}</span>
                    </div>
                  </div>
                </div>

                <div className="contact-channels-section">
                  <span className="contact-key">Direct Accounts</span>
                  <div className="contact-channels-grid">
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="channel-card"
                    >
                      <span className="channel-name">LinkedIn</span>
                      <span className="channel-sub">
                        {PROFILE.linkedinDisplay}
                      </span>
                    </a>
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="channel-card"
                    >
                      <span className="channel-name">WhatsApp</span>
                      <span className="channel-sub tabular-nums">
                        {PROFILE.phone}
                      </span>
                    </a>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="channel-card"
                    >
                      <span className="channel-name">Email</span>
                      <span className="channel-sub">{PROFILE.email}</span>
                    </a>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                      className="channel-card"
                    >
                      <span className="channel-name">Call</span>
                      <span className="channel-sub tabular-nums">
                        {PROFILE.phone}
                      </span>
                    </a>
                  </div>
                </div>

                <div className="contact-utility-links">
                  <span>{PROFILE.languagesSpoken}</span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    className="btn-inline-underline"
                  >
                    Download Resume (PDF)
                  </button>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={handlePrintResume}
                    className="btn-inline-underline"
                  >
                    Print Page
                  </button>
                </div>
              </div>

              <div className="contact-form-card">
                {sentMessage ? (
                  <div className="contact-success" role="status">
                    <p className="success-kicker">
                      Message Prepared · {sentMessage.sentAt}
                    </p>
                    <h3 className="success-title">
                      Thank you, {sentMessage.name}.
                    </h3>
                    <p className="success-copy">
                      Your inquiry regarding <strong>{sentMessage.topic}</strong>{' '}
                      has been prepared for {sentMessage.email}. Send it
                      directly via your email client below or compose another
                      note.
                    </p>
                    <div className="success-preview">
                      <p>{sentMessage.message}</p>
                    </div>
                    <div className="success-actions">
                      <a href={mailtoHref} className="btn btn-primary">
                        Open in Email App ↗
                      </a>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => setSentMessage(null)}
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    className="contact-form"
                    onSubmit={handleContactSubmit}
                    noValidate
                  >
                    <div className="form-field">
                      <label htmlFor="contact-name" className="form-label">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your full name"
                        className="form-input"
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-email" className="form-label">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="form-input"
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-topic" className="form-label">
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={contactTopic}
                        onChange={(e) => setContactTopic(e.target.value)}
                        className="form-input"
                      >
                        <option value="Full Stack Developer Role">
                          Full Stack Developer Role
                        </option>
                        <option value="MERN / Laravel Architecture Consulting">
                          MERN / Laravel Architecture Consulting
                        </option>
                        <option value="Project Collaboration">
                          Project Collaboration
                        </option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>

                    <div className="form-field">
                      <label htmlFor="contact-message" className="form-label">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={contactBody}
                        onChange={(e) => setContactBody(e.target.value)}
                        placeholder="Share context about the role, project scope, or timeline..."
                        className="form-input form-textarea"
                      />
                    </div>

                    {formError && (
                      <p className="form-error" role="alert">
                        {formError}
                      </p>
                    )}

                    <div className="form-submit-row">
                      <button type="submit" className="btn btn-primary btn-full">
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <span className="footer-brand">{PROFILE.name}</span>
            <span className="footer-tag">
              Full Stack Developer · MERN Stack &amp; Laravel
            </span>
          </div>
          <div className="footer-links">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-link-chip"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-link-chip"
            >
              WhatsApp
            </a>
            <a href={`mailto:${PROFILE.email}`} className="footer-link-chip">
              Email
            </a>
            <button
              type="button"
              onClick={handleDownloadResume}
              className="footer-link-chip footer-link-btn"
            >
              Resume PDF
            </button>
          </div>
          <span className="footer-copy">© 2026 {PROFILE.name}</span>
        </div>
      </footer>

      {/* Project Architecture Modal */}
      {activeProject && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setActiveProjectId(null)}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p className="modal-meta">
                  <span>{activeProject.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProject.domain}</span>
                </p>
                <h2 id="modal-project-title" className="modal-title">
                  {activeProject.title}
                </h2>
              </div>

              <button
                type="button"
                className="icon-btn"
                aria-label="Close project details"
                onClick={() => setActiveProjectId(null)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-visual">
                <ProjectVisual variant={activeProject.visualVariant} />
              </div>

              <div className="modal-stack-row">
                <span className="modal-label">Technologies:</span>
                <span>{activeProject.stack.join(' · ')}</span>
              </div>

              <p className="modal-summary">{activeProject.summary}</p>

              <div className="modal-columns">
                <div>
                  <h3 className="modal-subhead">Key Deliverables</h3>
                  <ul className="resume-highlights">
                    {activeProject.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="modal-subhead">System Architecture</h3>
                  <div className="arch-list">
                    {activeProject.architectureNotes.map((note) => (
                      <div key={note.label} className="arch-item">
                        <span className="arch-label">{note.label}</span>
                        <span className="arch-detail">{note.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => navigateProject(-1)}
              >
                ← Previous Project
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => navigateProject(1)}
              >
                Next Project →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Engineering Note Reader Modal */}
      {activeNote && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setActiveNoteId(null)}
        >
          <div
            className="project-modal note-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-note-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p className="modal-meta">
                  <span>{activeNote.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeNote.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeNote.readTime}</span>
                </p>
                <h2 id="modal-note-title" className="modal-title">
                  {activeNote.title}
                </h2>
              </div>

              <button
                type="button"
                className="icon-btn"
                aria-label="Close article"
                onClick={() => setActiveNoteId(null)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-stack-row">
                <span className="modal-label">Stack:</span>
                <span>{activeNote.stack.join(' · ')}</span>
              </div>

              <p className="modal-summary">{activeNote.summary}</p>

              <div className="note-sections-list">
                {activeNote.sections.map((sec) => (
                  <div key={sec.heading} className="note-section-block">
                    <h3 className="modal-subhead">{sec.heading}</h3>
                    <p className="note-section-body">{sec.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="modal-footer">
              {activeNote.relatedProjectId ? (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    const pid = activeNote.relatedProjectId;
                    setActiveNoteId(null);
                    if (pid) setActiveProjectId(pid);
                  }}
                >
                  Inspect Related Project →
                </button>
              ) : (
                <span className="modal-meta">Peocit Technology Production</span>
              )}
              {activeNote.relatedRoleId && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    const rid = activeNote.relatedRoleId;
                    setActiveNoteId(null);
                    if (rid) jumpToRole(rid);
                  }}
                >
                  View Career Role →
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
