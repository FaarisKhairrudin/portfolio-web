import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Images,
  Mail,
  MapPin,
  Moon,
  PencilLine,
  RefreshCcw,
  Save,
  Sun,
  X,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import BounceCards from "@/components/BounceCards/BounceCards.jsx";
import GithubIcon from "@/components/GithubIcon/GithubIcon.jsx";
import LogoLoop from "@/components/LogoLoop/LogoLoop.jsx";
import PillNav from "@/components/PillNav/PillNav.jsx";
import ProjectModal from "@/components/ProjectModal/ProjectModal.jsx";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal.jsx";
import { getProjectImages, portfolioData } from "./data/portfolio.js";

const STORAGE_KEY = "faaris-portfolio-data";

function normalizeMetrics(savedMetrics) {
  const defaults = portfolioData.metrics;

  if (!Array.isArray(savedMetrics)) {
    return {
      gpa: { ...defaults.gpa, ...savedMetrics?.gpa },
      competitions: Array.isArray(savedMetrics?.competitions)
        ? savedMetrics.competitions.map((competition) => {
            const event = competition.event === "Datathon UI 2025" ? "Datathon 2025" : competition.event;
            const defaultCompetition = defaults.competitions.find((item) => item.event === event);
            return { ...defaultCompetition, ...competition, event };
          })
        : defaults.competitions,
    };
  }

  const legacyValue = (label) => {
    const metric = savedMetrics.find((item) => item?.label === label);
    if (!metric) return undefined;
    if (typeof metric.countTo !== "number") return metric.value;
    return `${metric.prefix || ""}${metric.countTo}${metric.suffix || ""}`;
  };
  const legacyRanks = {
    "Satria Data 2025": legacyValue("National rank, Satria Data"),
    "Datathon 2025": legacyValue("Datathon UI national finalist"),
  };

  return {
    gpa: { ...defaults.gpa, value: legacyValue("GPA / 4.00") ?? defaults.gpa.value },
    competitions: defaults.competitions.map((competition) => ({
      ...competition,
      rank: legacyRanks[competition.event] ?? competition.rank,
    })),
  };
}

function normalizePortfolioData(data) {
  return {
    ...portfolioData,
    ...data,
    profile: { ...portfolioData.profile, ...data.profile },
    metrics: normalizeMetrics(data.metrics),
    focusAreas: data.focusAreas || portfolioData.focusAreas,
    profileImages: portfolioData.profileImages,
    projects: portfolioData.projects.map((project) => {
      const savedProject = (data.projects || []).find((item) => item.title === project.title);
      return {
        ...project,
        ...savedProject,
        image: project.image,
        images: project.images,
        categories: project.categories,
        featuredCaseStudy: project.featuredCaseStudy,
      };
    }),
    experience: data.experience || portfolioData.experience,
    skills: data.skills || portfolioData.skills,
  };
}

function useEditablePortfolio() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? normalizePortfolioData(JSON.parse(saved)) : portfolioData;
    } catch {
      return portfolioData;
    }
  });

  const saveData = (nextData) => {
    setData(normalizePortfolioData(nextData));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
  };

  const resetData = () => {
    setData(portfolioData);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { data, saveData, resetData };
}

function Section({ eyebrow, title, children, className = "", id }) {
  return (
    <section id={id} className={`section ${className}`}>
      <ScrollReveal className="section__heading">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </ScrollReveal>
      {children}
    </section>
  );
}

function Pill({ children }) {
  return <span className="pill">{children}</span>;
}

function Header({ onAdmin, theme, onToggleTheme }) {
  const isDev = import.meta.env.DEV;
  const navItems = [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="site-header">
      <PillNav items={navItems} />

      <div className="header-actions">
        <button className="icon-button" type="button" onClick={onToggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {isDev ? (
          <button className="icon-button" type="button" onClick={onAdmin} aria-label="Open admin mode">
            <PencilLine size={16} />
          </button>
        ) : null}
      </div>
    </header>
  );
}

function Hero({ data }) {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  return (
    <main id="top" className="hero" ref={heroRef} onMouseMove={handleMouseMove}>
      <div
        className="hero-glow"
        style={{ "--mx": mousePos.x, "--my": mousePos.y }}
        aria-hidden="true"
      />
      <motion.div
        className="hero__content"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1>{data.profile.name}</h1>
        <p className="hero__role">{data.profile.role}</p>
        <p className="hero__blurb">{data.profile.headline}</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#projects">
            View Projects
          </a>
          <a className="button button--ghost" href={data.profile.cv} target="_blank" rel="noreferrer">
            Download CV
          </a>
        </div>
        <ul className="hero__focus" aria-label="Focus areas">
          {data.focusAreas.slice(0, 4).map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
      </motion.div>
      <aside className="hero__photo-col">
        <img className="hero__photo" src={data.profile.image} alt={data.profile.name} />
      </aside>
    </main>
  );
}

function Metrics({ metrics }) {
  const { gpa, competitions } = metrics;

  return (
    <section className="metrics" aria-label="Portfolio highlights">
      <div className="metrics__gpa">
        <p className="metrics__gpa-value">
          <strong>{gpa.value}</strong> <span>/ {gpa.scale}</span>
        </p>
        <p className="metrics__gpa-label">GPA · {gpa.institution}</p>
      </div>

      <div className="metrics__competitions">
        <h2>Competition results</h2>
        <dl className="metrics__results">
          {competitions.map(({ event, organizer, rank, qualifier }) => (
            <div key={event}>
              <dt>
                {event}
                {organizer && <small>by {organizer}</small>}
              </dt>
              <dd>{rank} {qualifier}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function About({ data }) {
  return (
    <Section eyebrow="About" title="Shaped by competitions, research, and production systems.">
      <div className="about-layout">
        <div className="about-copy">
          <ScrollReveal as="p">
            I build AI that ships: models connected to data pipelines, dashboards, APIs, and
            decision workflows, shaped by national competitions, research projects, and Big
            Data Lab leadership at Telkom University.
          </ScrollReveal>
          <div className="focus-grid">
            {data.focusAreas.map((area, index) => (
              <ScrollReveal as="span" className="pill-reveal" delay={index * 45} key={area}>
                <Pill>{area}</Pill>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <ScrollReveal className="profile-moments" delay={120}>
          <BounceCards
            className="profile-bounceCards"
            images={data.profileImages || []}
            containerWidth={500}
            containerHeight={250}
            animationDelay={0.2}
            animationStagger={0.08}
            easeType="elastic.out(1, 0.5)"
            transformStyles={[
              "rotate(5deg) translate(-150px)",
              "rotate(0deg) translate(-70px)",
              "rotate(-5deg)",
              "rotate(5deg) translate(70px)",
              "rotate(-5deg) translate(150px)",
            ]}
            enableHover
          />
        </ScrollReveal>
      </div>
    </Section>
  );
}

export const PROJECT_GROUP_SLUGS = {
  "all-projects": "All",
  "ai-deep-learning": "AI & Deep Learning",
  "forecasting-machine-learning": "Forecasting & Machine Learning",
  "ai-automation": "AI Automation",
  "data-engineering-analytics": "Data Engineering & Analytics",
};

const PROJECT_GROUPS = Object.values(PROJECT_GROUP_SLUGS);
const GALLERY_PREVIEW_SIZE = 6;

export function slugifyProjectGroup(group) {
  return Object.keys(PROJECT_GROUP_SLUGS).find(
    (slug) => PROJECT_GROUP_SLUGS[slug] === group
  ) || "all-projects";
}

function projectGroupFromHash() {
  const slug = window.location.hash.slice(1).toLowerCase();
  return Object.hasOwn(PROJECT_GROUP_SLUGS, slug) ? PROJECT_GROUP_SLUGS[slug] : "All";
}

function ProjectImageCount({ count }) {
  if (count < 2) return null;

  return (
    <span className="project-image-count" aria-hidden="true">
      <Images size={13} />
      {count}
    </span>
  );
}

function projectActionLabel(project, imageCount) {
  return `View project ${project.title}${imageCount > 1 ? `, ${imageCount} images` : ""}`;
}

function FeaturedProject({ project, active, onOpen }) {
  const caseStudy = project.featuredCaseStudy;
  const imageCount = getProjectImages(project).length;

  return (
    <article className="featured-project" aria-hidden={!active} inert={!active}>
      <figure>
        <div className="project-cover">
          <img
            src={caseStudy.image}
            alt={caseStudy.alt}
            width={caseStudy.width}
            height={caseStudy.height}
            loading={active ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
          />
          <ProjectImageCount count={imageCount} />
        </div>
        <figcaption>{caseStudy.caption}</figcaption>
      </figure>

      <div className="featured-project__copy">
        <h3>{project.title}</h3>
        <p>{caseStudy.summary}</p>
        <p className="featured-project__result">{caseStudy.result}</p>
        <button
          className="featured-project__action"
          type="button"
          aria-haspopup="dialog"
          aria-label={projectActionLabel(project, imageCount)}
          onClick={onOpen}
        >
          View project
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function FeaturedCarousel({ projects, onOpen }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef(null);
  const didSwipe = useRef(false);
  const lastIndex = projects.length - 1;

  const move = (step) => {
    setActiveIndex((index) => Math.max(0, Math.min(index + step, lastIndex)));
  };

  const startSwipe = (event) => {
    didSwipe.current = false;
    touchStart.current = event.touches.length === 1 ? event.touches[0] : null;
  };

  const finishSwipe = (event) => {
    const start = touchStart.current;
    const end = event.changedTouches[0];
    touchStart.current = null;
    if (!start || end.identifier !== start.identifier) return;

    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      didSwipe.current = true;
      move(dx < 0 ? 1 : -1);
    }
  };

  const handleSlideClick = (event, project) => {
    if (didSwipe.current && event.detail > 0) return;
    onOpen(event, project);
  };

  const handleNavigationKey = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    move(event.key === "ArrowLeft" ? -1 : 1);
  };

  return (
    <section id="featured" className="featured-work" aria-labelledby="featured-heading">
      <div className="projects-heading featured-work__heading">
        <h2 id="featured-heading">Featured Work</h2>
        <div className="featured-work__toolbar">
          <a className="projects-jump" href="#all-projects">
            All Projects
            <ArrowDown size={16} aria-hidden="true" />
          </a>
          <div
            className="featured-carousel__navigation"
            role="group"
            aria-label="Featured project navigation"
            onKeyDown={handleNavigationKey}
          >
            <button
              className="featured-carousel__arrow"
              type="button"
              aria-label="Previous featured project"
              aria-controls="featured-slides"
              aria-disabled={activeIndex === 0}
              onClick={() => move(-1)}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <span className="featured-carousel__count" role="status">
              {activeIndex + 1} / {projects.length}
            </span>
            <button
              className="featured-carousel__arrow"
              type="button"
              aria-label="Next featured project"
              aria-controls="featured-slides"
              aria-disabled={activeIndex === lastIndex}
              onClick={() => move(1)}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        id="featured-slides"
        className="featured-carousel__viewport"
        onPointerDown={(event) => {
          if (event.pointerType !== "touch") didSwipe.current = false;
        }}
        onTouchStart={startSwipe}
        onTouchEnd={finishSwipe}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        <div className="featured-carousel__track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          {projects.map((project, index) => (
            <FeaturedProject
              key={project.title}
              project={project}
              active={activeIndex === index}
              onOpen={(event) => handleSlideClick(event, project)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects({ projects }) {
  const [activeGroup, setActiveGroup] = useState(projectGroupFromHash);
  const [activeProject, setActiveProject] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const firstExpandedProject = useRef(null);
  const featuredProjects = projects
    .filter((project) => project.featuredCaseStudy)
    .sort((a, b) => a.featuredCaseStudy.order - b.featuredCaseStudy.order);
  const galleryProjects = [
    ...projects.filter((project) => !project.featuredCaseStudy),
    ...featuredProjects,
  ];
  const projectsByGroup = Object.fromEntries(PROJECT_GROUPS.map((group) => [
    group,
    group === "All" ? galleryProjects : galleryProjects.filter((project) => project.categories?.includes(group)),
  ]));
  const groupProjects = projectsByGroup[activeGroup];
  const visibleProjects = showAll ? groupProjects : groupProjects.slice(0, GALLERY_PREVIEW_SIZE);

  const selectGroup = (group) => {
    setActiveGroup(group);
    setShowAll(false);
    window.history.replaceState(null, "", `#${slugifyProjectGroup(group)}`);
  };

  const openProject = (event, project) => {
    event.currentTarget.focus({ preventScroll: true });
    setActiveProject(project);
  };

  useEffect(() => {
    const scrollToCategory = () => {
      const slug = window.location.hash.slice(1).toLowerCase();
      if (!Object.hasOwn(PROJECT_GROUP_SLUGS, slug)) return;

      setActiveGroup(projectGroupFromHash());
      setShowAll(false);
      document.getElementById("all-projects")?.scrollIntoView({ behavior: "instant" });
    };

    scrollToCategory();
    window.addEventListener("hashchange", scrollToCategory);
    return () => window.removeEventListener("hashchange", scrollToCategory);
  }, []);

  useLayoutEffect(() => {
    if (showAll) firstExpandedProject.current?.focus();
  }, [showAll]);

  return (
    <div id="projects" className="section section--wide">
      <div className="projects-panel">
        <FeaturedCarousel projects={featuredProjects} onOpen={openProject} />

        <section id="all-projects" className="projects-archive" aria-labelledby="all-projects-heading">
          <div className="projects-heading">
            <h2 id="all-projects-heading">All Projects</h2>
            <span className="projects-count" aria-live="polite">
              {groupProjects.length} {groupProjects.length === 1 ? "project" : "projects"}
            </span>
          </div>

          <div className="project-tabs" role="group" aria-label="Filter projects by category">
            {PROJECT_GROUPS.map((group) => (
              <button
                className="project-tab"
                type="button"
                aria-pressed={activeGroup === group}
                aria-controls="project-gallery"
                onClick={() => selectGroup(group)}
                key={group}
              >
                {group === "Forecasting & Machine Learning" ? "Forecasting & ML" : group}
              </button>
            ))}
          </div>

          <ul id="project-gallery" className="project-grid">
            {visibleProjects.map((project, index) => {
              const imageCount = getProjectImages(project).length;
              const resultId = project.resultHighlight ? `project-result-${index}` : undefined;

              return (
                <li key={project.title}>
                  <button
                    className="project-gallery-card"
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={projectActionLabel(project, imageCount)}
                    aria-describedby={resultId}
                    onClick={(event) => openProject(event, project)}
                    ref={index === GALLERY_PREVIEW_SIZE ? firstExpandedProject : undefined}
                  >
                    <span className="project-cover">
                      <img
                        src={project.featuredCaseStudy?.image || project.image || "/assets/project/project-placeholder.svg"}
                        alt=""
                        style={{ objectFit: project.imageFit }}
                        width="480"
                        height="270"
                        loading="lazy"
                        decoding="async"
                      />
                      <ProjectImageCount count={imageCount} />
                    </span>
                    <span className="project-gallery-card__label">
                      <strong>{project.title}</strong>
                      {project.resultHighlight ? (
                        <span className="project-gallery-card__result" id={resultId}>
                          {project.resultHighlight}
                        </span>
                      ) : null}
                      <span className="project-gallery-card__meta">
                        {project.showBadgeInGallery ? project.badge : project.type}
                      </span>
                      <span className="project-gallery-card__action">
                        View project
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {visibleProjects.length < groupProjects.length ? (
            <button className="button button--ghost projects-show-all" type="button" onClick={() => setShowAll(true)}>
              Show all {groupProjects.length} projects
            </button>
          ) : null}
        </section>
      </div>

      <ScrollReveal className="projects-cta">
        <a
          className="projects-cta__link"
          href="https://github.com/FaarisKhairrudin"
          target="_blank"
          rel="noreferrer"
        >
          <span>More projects on</span>
          <GithubIcon />
        </a>
      </ScrollReveal>

      <AnimatePresence>
        {activeProject ? (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Experience({ experience }) {
  const timelineRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const rect = el.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const visibleTop = Math.max(0, -rect.top);
          const totalHeight = rect.height;
          const visibleHeight = windowHeight - rect.top;
          const pct = Math.min(1, Math.max(0, (visibleTop + visibleHeight * 0.5) / totalHeight));
          setProgress(pct);
        }
      },
      { threshold: Array.from({ length: 20 }, (_, i) => i / 20) }
    );

    observer.observe(el);

    const handleScroll = () => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const visibleTop = Math.max(0, -rect.top);
      const totalHeight = rect.height;
      const visibleHeight = windowHeight - rect.top;
      const pct = Math.min(1, Math.max(0, (visibleTop + visibleHeight * 0.5) / totalHeight));
      setProgress(pct);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Section id="experience" eyebrow="Experience" title="Academic, research, and leadership.">
      <div className="timeline" ref={timelineRef}>
        <div className="timeline-progress" style={{ '--progress': progress }} />
        {experience.map((item, index) => (
          <ScrollReveal
            as="article"
            className="timeline-item"
            delay={index * 100}
            key={`${item.title}-${item.period}`}
          >
            <div className="timeline-item__marker" />
            <div>
              <span>{item.period}</span>
              <h3>{item.title}</h3>
              <p className="timeline-item__org">{item.org}</p>
              <p>{item.details}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

function Skills({ skills, techLogos }) {
  return (
    <Section id="skills" eyebrow="Stack" title="Tools I reach for daily.">
      <div className="skills-grid">
        {Object.entries(skills).map(([group, items], index) => (
          <ScrollReveal as="article" className="skill-card" delay={100 + index * 80} key={group}>
            <div className="skill-card__icon">
              <Code2 size={20} />
            </div>
            <h3>{group}</h3>
            <div className="stack-list">
              {items.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal className="logo-loop-panel">
        <LogoLoop logos={techLogos} speed={34} logoHeight={26} gap={14} />
      </ScrollReveal>
    </Section>
  );
}

function Contact({ data }) {
  return (
    <ScrollReveal as="section" id="contact" className="contact">
      <div className="contact__copy">
        <span className="eyebrow">Contact</span>
        <h2>Got a data problem? Let&apos;s solve it.</h2>
        <p>
          Open to AI Engineer, Data Scientist, Data Analyst, and Data Engineer roles,
          plus freelance AI and data projects.
        </p>
      </div>
      <div className="contact__actions">
        <a className="contact-link contact-link--primary" href={`mailto:${data.profile.email}`}>
          <span className="contact-link__icon">
            <Mail size={18} />
          </span>
          <span>
            <strong>Email</strong>
            <small>{data.profile.email}</small>
          </span>
        </a>
        <a className="contact-link" href={data.profile.github} target="_blank" rel="noreferrer">
          <span className="contact-link__icon">
            <GithubIcon />
          </span>
          <span>
            <strong>GitHub</strong>
            <small>Explore repositories</small>
          </span>
        </a>
        <a className="contact-link" href={data.profile.linkedin} target="_blank" rel="noreferrer">
          <span className="contact-link__icon">
            <BriefcaseBusiness size={18} />
          </span>
          <span>
            <strong>LinkedIn</strong>
            <small>Connect professionally</small>
          </span>
        </a>
      </div>
      <div className="contact__meta">
        <span>
          <MapPin size={16} />
          {data.profile.location}
        </span>
        <span>
          <span className="status-dot" aria-hidden="true" />
          Open to opportunities
        </span>
      </div>
    </ScrollReveal>
  );
}

function AdminPanel({ data, onClose, onSave, onReset }) {
  const [draft, setDraft] = useState(() => JSON.stringify(data, null, 2));
  const [status, setStatus] = useState("");

  const isValidJson = useMemo(() => {
    try {
      JSON.parse(draft);
      return true;
    } catch {
      return false;
    }
  }, [draft]);

  const save = () => {
    try {
      onSave(JSON.parse(draft));
      setStatus("Saved to this browser.");
    } catch {
      setStatus("Invalid JSON.");
    }
  };

  const reset = () => {
    onReset();
    setDraft(JSON.stringify(portfolioData, null, 2));
    setStatus("Restored default content.");
  };

  return (
    <div className="admin-drawer" role="dialog" aria-modal="true" aria-label="Admin mode">
      <div className="admin-drawer__header">
        <div>
          <span className="eyebrow">Admin Mode</span>
          <h2>Portfolio content</h2>
        </div>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Close admin mode">
          <X size={18} />
        </button>
      </div>
      <textarea
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        spellCheck="false"
        aria-label="Portfolio JSON content"
      />
      <div className="admin-drawer__footer">
        <div className={isValidJson ? "admin-status admin-status--ok" : "admin-status"}>
          {isValidJson ? <Check size={16} /> : <X size={16} />}
          {status || (isValidJson ? "Valid JSON" : "Invalid JSON")}
        </div>
        <div className="admin-drawer__actions">
          <button className="button button--ghost" type="button" onClick={reset}>
            <RefreshCcw size={18} />
            Reset
          </button>
          <button className="button button--primary" type="button" onClick={save} disabled={!isValidJson}>
            <Save size={18} />
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { data, saveData, resetData } = useEditablePortfolio();
  const [adminOpen, setAdminOpen] = useState(false);
  const isDev = import.meta.env.DEV;

  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem("faaris-theme");
      if (stored === "light" || stored === "dark") return stored;
    } catch {}
    if (window.matchMedia?.("(prefers-color-scheme: light)").matches) return "light";
    return "dark";
  });

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      try { localStorage.setItem("faaris-theme", next); } catch {}
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "instant" });
    } else if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, []);

  return (
    <>
      <Header onAdmin={() => setAdminOpen(true)} theme={theme} onToggleTheme={toggleTheme} />
      <Hero data={data} />
      <Metrics metrics={data.metrics} />
      <About data={data} />
      <Projects projects={data.projects} />
      <Experience experience={data.experience} />
      <Skills skills={data.skills} techLogos={data.techLogos || portfolioData.techLogos} />
      <Contact data={data} />
      <footer className="footer">Built by Faaris Khairrudin. AI systems, research, and competition wins.</footer>
      {isDev && adminOpen ? (
        <AdminPanel
          data={data}
          onClose={() => setAdminOpen(false)}
          onSave={saveData}
          onReset={resetData}
        />
      ) : null}
    </>
  );
}
