import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ExternalLink, ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import GithubIcon from "@/components/GithubIcon/GithubIcon.jsx";
import { getProjectImages } from "@/data/portfolio.js";
import "./ProjectModal.css";

function DialogLayer({ onDismiss, children, ...props }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    dialog.querySelector("button")?.focus({ preventScroll: true });
    return () => dialog.close();
  }, []);

  return (
    <motion.dialog
      {...props}
      ref={ref}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
    >
      {children}
    </motion.dialog>
  );
}

function StoryBlock({ title, children }) {
  return (
    <section className="project-modal__block">
      <h4>{title}</h4>
      {children}
    </section>
  );
}

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? "100%" : direction < 0 ? "-100%" : 0,
    opacity: 0.3,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? "-100%" : direction < 0 ? "100%" : 0,
    opacity: 0.3,
  }),
};

const slideTransition = {
  x: { duration: 0.24, ease: [0.16, 1, 0.3, 1] },
  opacity: { duration: 0.18, ease: "linear" },
};

export default function ProjectModal({ project, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const swipeStart = useRef(null);
  const didSwipe = useRef(false);

  const caseStudy = project.featuredCaseStudy;
  const images = getProjectImages(project);
  const currentImage = images[currentIndex];
  const isFeaturedCover = caseStudy && currentImage === caseStudy.image;
  const caption = isFeaturedCover ? caseStudy.caption : project.imageAlts?.[currentImage];
  const imageAlt = (isFeaturedCover ? caseStudy.alt : caption) || `${project.title} preview ${currentIndex + 1}`;
  const resultLabel = caseStudy?.result || project.badge;
  const summary = caseStudy?.summary || project.summary;

  useEffect(() => {
    setCurrentIndex(0);
    setDirection(0);
    setIsLightboxOpen(false);
  }, [project]);

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      if (newDirection === 1) {
        return prev === images.length - 1 ? 0 : prev + 1;
      }
      return prev === 0 ? images.length - 1 : prev - 1;
    });
  };

  const goToSlide = (idx) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  useLayoutEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const handleKeyDown = (event) => {
    if (images.length < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    paginate(event.key === "ArrowLeft" ? -1 : 1);
  };

  const handlePrev = (event) => {
    event.stopPropagation();
    paginate(-1);
  };

  const handleNext = (event) => {
    event.stopPropagation();
    paginate(1);
  };

  const swipeHandlers = {
    onPointerDown(event) {
      if (!event.isPrimary) return;
      didSwipe.current = false;
      if (event.pointerType === "touch" && images.length > 1) {
        swipeStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      }
    },
    onPointerUp(event) {
      const start = swipeStart.current;
      if (!start || start.id !== event.pointerId) return;
      swipeStart.current = null;

      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;

      didSwipe.current = true;
      paginate(dx < 0 ? 1 : -1);
    },
    onPointerCancel(event) {
      if (swipeStart.current?.id === event.pointerId) swipeStart.current = null;
    },
  };

  const openCurrentImage = () => {
    if (didSwipe.current) {
      didSwipe.current = false;
      return;
    }
    setIsLightboxOpen(true);
  };

  return (
    <>
      <DialogLayer
        className="project-modal"
        aria-label={project.title}
        onDismiss={onClose}
        onKeyDown={handleKeyDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <motion.div
          className="project-modal__panel"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <button className="project-modal__close" type="button" onClick={onClose} aria-label="Close project story">
            <X size={18} />
          </button>

          <header className="project-modal__intro">
            <h3>{project.title}</h3>
            {resultLabel ? <p className="project-modal__result">{resultLabel}</p> : null}
            {summary ? <p className="project-modal__summary">{summary}</p> : null}
            {caseStudy?.contribution ? <p className="project-modal__summary">{caseStudy.contribution}</p> : null}
          </header>

          {images.length > 0 ? (
            <div className="project-modal__media-wrapper">
              <div
                className="project-modal__media project-modal__media--interactive"
                {...swipeHandlers}
                onClick={openCurrentImage}
              >
                <AnimatePresence initial={false} custom={direction}>
                  <motion.img
                    key={currentImage}
                    src={currentImage}
                    alt={imageAlt}
                    style={{ objectFit: project.imageFit }}
                    draggable={false}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={slideTransition}
                  />
                </AnimatePresence>
              </div>

              <div className="project-modal__gallery-toolbar">
                {caption ? <span>{caption}</span> : null}
                <div className="project-modal__gallery-controls">
                  {images.length > 1 ? (
                    <>
                      <button type="button" onClick={handlePrev} aria-label="Previous image">
                        <ChevronLeft size={18} aria-hidden="true" />
                      </button>
                      <span aria-live="polite">{currentIndex + 1} / {images.length}</span>
                      <button type="button" onClick={handleNext} aria-label="Next image">
                        <ChevronRight size={18} aria-hidden="true" />
                      </button>
                    </>
                  ) : null}
                  <button type="button" onClick={() => setIsLightboxOpen(true)} aria-label="View larger image">
                    <Maximize2 size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ) : null}

          <div className="project-modal__body">
            {project.star ? (
              <div className="project-modal__story">
                <StoryBlock title="Context">
                  <p>{project.star.situation}</p>
                  {project.star.task ? <p>{project.star.task}</p> : null}
                </StoryBlock>
                <StoryBlock title="What we built">
                  <ul>
                    {project.star.action.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </StoryBlock>
                <StoryBlock title="Outcome">
                  <p>{project.star.result}</p>
                  {project.resultSource ? (
                    <p>
                      <a
                        className="project-modal__source"
                        href={project.resultSource.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {project.resultSource.label}
                      </a>
                    </p>
                  ) : null}
                </StoryBlock>
              </div>
            ) : null}

            {project.stack?.length ? (
              <div className="project-modal__stack">
                <span className="project-modal__label">Stack</span>
                <div className="stack-list">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="project-modal__actions">
              {project.demo ? (
                <a className="repo-link" href={project.demo} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} />
                  View Live Dashboard
                  <ArrowUpRight size={16} />
                </a>
              ) : null}
              {project.link ? (
                <a className="repo-link" href={project.link} target="_blank" rel="noreferrer">
                  <GithubIcon />
                  View Details on GitHub
                  <ArrowUpRight size={16} />
                </a>
              ) : (
                <span className="repo-link repo-link--muted" aria-disabled="true">
                  <GithubIcon />
                  Repository unavailable
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </DialogLayer>

      {/* Lightbox Fullscreen Preview */}
      <AnimatePresence>
        {isLightboxOpen && images.length > 0 ? (
          <DialogLayer
            className="project-lightbox"
            aria-label="Expanded image preview"
            onDismiss={() => setIsLightboxOpen(false)}
            onKeyDown={handleKeyDown}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              className="project-lightbox__close"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsLightboxOpen(false);
              }}
              aria-label="Close enlarged view"
            >
              <X size={22} />
            </button>

            <div
              className="project-lightbox__content"
              {...swipeHandlers}
              onClick={(event) => event.stopPropagation()}
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.img
                  key={currentImage}
                  src={currentImage}
                  alt={imageAlt}
                  className="project-lightbox__img"
                  draggable={false}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={slideTransition}
                />
              </AnimatePresence>
            </div>

            {images.length > 1 ? (
              <>
                <button
                  className="project-lightbox__nav-btn project-lightbox__nav-btn--prev"
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={28} />
                </button>
                <button
                  className="project-lightbox__nav-btn project-lightbox__nav-btn--next"
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                >
                  <ChevronRight size={28} />
                </button>

                <div className="project-lightbox__footer">
                  <div className="project-modal__dots">
                    {images.map((img, idx) => (
                      <button
                        key={img || idx}
                        type="button"
                        className={`project-modal__dot ${idx === currentIndex ? "is-active" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          goToSlide(idx);
                        }}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                  <span className="project-modal__counter" aria-live="polite">
                    {currentIndex + 1} / {images.length}
                  </span>
                </div>
              </>
            ) : null}
          </DialogLayer>
        ) : null}
      </AnimatePresence>
    </>
  );
}
