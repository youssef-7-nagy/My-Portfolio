import { useState, useEffect, useRef } from 'react';
import { projects } from '../../data/portfolioData';
import { ExternalLink, RotateCw, X, Maximize2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

/**
 * MacBookDisplay
 * Renders the MacBook hardware mockup with crisp native-resolution live iframe
 * embedding (single-pass 2D scaling, zero nested 3D/transform rasterization),
 * viewport-aware lazy mounting, and high-res fallback support for blocked hosts.
 */
function MacBookDisplay({ project, index, onOpenModal, isExpanded = false, iframeKey = 0 }) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [iframeFailed, setIframeFailed] = useState(false);
  const [shouldMountIframe, setShouldMountIframe] = useState(index === 0 || isExpanded);
  const [iframeMetrics, setIframeMetrics] = useState({ scale: 0.3890625, height: 725 });
  const stageRef = useRef(null);
  const frameRef = useRef(null);

  const hasEmbed = Boolean(project.hasLiveEmbed && project.embedUrl);
  const effectiveUrl = isExpanded ? (project.embedUrl || project.liveUrl) : project.embedUrl;
  const canRenderIframe = isExpanded ? Boolean(effectiveUrl) : hasEmbed;
  const fallbackSrc = project.fallbackImage || project.image || null;

  // Lazy-mount offscreen iframes once near viewport; keep mounted to prevent scroll reloads
  useEffect(() => {
    if (!canRenderIframe || shouldMountIframe) return;
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldMountIframe(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMountIframe(true);
          observer.disconnect();
        }
      },
      { rootMargin: '320px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [canRenderIframe, shouldMountIframe]);

  // Timeout guard if a host silently blocks embedding or fails to respond
  useEffect(() => {
    if (!shouldMountIframe || !canRenderIframe || iframeLoaded || iframeFailed) return;
    const timer = setTimeout(() => {
      setIframeFailed(true);
    }, 15000);
    return () => clearTimeout(timer);
  }, [shouldMountIframe, canRenderIframe, iframeLoaded, iframeFailed]);

  // Measure un-transformed screen frame and compute exact 1280px desktop scale
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const DESKTOP_VIEWPORT_WIDTH = 1280;

    const measureFrame = () => {
      const width = el.clientWidth;
      const height = el.clientHeight;
      if (width > 20 && height > 20) {
        const scale = width / DESKTOP_VIEWPORT_WIDTH;
        const scaledHeight = Math.ceil(height / scale);
        setIframeMetrics((prev) =>
          Math.abs(prev.scale - scale) < 0.0005 && prev.height === scaledHeight
            ? prev
            : { scale, height: scaledHeight }
        );
      }
    };

    measureFrame();

    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measureFrame);
      observer.observe(el);
    }
    window.addEventListener('resize', measureFrame);

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('resize', measureFrame);
    };
  }, []);

  const showFallback = !canRenderIframe || iframeFailed;

  return (
    <div
      className={`project-laptop-wrapper ${isExpanded ? 'project-laptop-wrapper--expanded' : ''}`}
      style={{
        '--project-accent': project.accent || 'var(--color-ocean-teal)'
      }}
    >
      {/* Ambient Radial Color Glow behind the MacBook */}
      <div className="laptop-ambient-glow" aria-hidden="true" />

      {/* Fluid Container-Query Scaled Laptop Stage (Zero nested CSS scale transforms) */}
      <div ref={stageRef} className="laptop-stage">
        <div className="laptop-scaler">
          <div className="laptop">
            {/* Screen Lid */}
            <div className="screen">
              {/* Active Screen Viewport */}
              <div className="macbook-screen-viewport">
                <div
                  ref={frameRef}
                  className="macbook-screen-frame"
                  onClick={() => !isExpanded && hasEmbed && onOpenModal(project)}
                  style={{ cursor: !isExpanded && hasEmbed ? 'pointer' : 'default' }}
                  title={!isExpanded && hasEmbed ? 'Click to open interactive preview' : project.title}
                >
                  {/* High-Resolution Fallback Screenshot / Blocked Host View */}
                  {showFallback && (
                    <div className="macbook-screen-fallback">
                      {fallbackSrc ? (
                        <img
                          src={fallbackSrc}
                          alt={`${project.title} Preview`}
                          className="macbook-preview-fallback"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="macbook-fallback-card">
                          <span className="macbook-fallback-title">{project.title}</span>
                          <span className="macbook-fallback-subtitle">
                            {project.embedBlockedReason || 'Preview unavailable in embedded frame'}
                          </span>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="macbook-fallback-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink size={12} />
                            <span>Open Live Website</span>
                          </a>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Loading indicator while iframe is loading */}
                  {canRenderIframe && !iframeLoaded && !iframeFailed && (
                    <div className="macbook-screen-loading">
                      {fallbackSrc && (
                        <img
                          src={fallbackSrc}
                          alt=""
                          aria-hidden="true"
                          className="macbook-preview-fallback"
                        />
                      )}
                      <div className="macbook-loading-indicator">
                        <span className="macbook-spinner" />
                        <span>Loading live app...</span>
                      </div>
                    </div>
                  )}

                  {/* Live Injected Iframe (Mounted when near viewport, kept alive) */}
                  {canRenderIframe && shouldMountIframe && !iframeFailed && (
                    <iframe
                      key={iframeKey}
                      src={effectiveUrl}
                      title={`${project.title} Live Preview`}
                      className={`macbook-live-iframe ${iframeLoaded ? 'macbook-live-iframe--loaded' : 'macbook-live-iframe--loading'} ${isExpanded ? 'is-interactive' : ''}`}
                      loading={index === 0 || isExpanded ? 'eager' : 'lazy'}
                      scrolling={isExpanded ? 'yes' : 'no'}
                      onLoad={() => setIframeLoaded(true)}
                      onError={() => setIframeFailed(true)}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      style={{
                        width: '1280px',
                        height: `${iframeMetrics.height}px`,
                        transform: `scale(${iframeMetrics.scale})`,
                        transformOrigin: '0 0'
                      }}
                    />
                  )}
                </div>

                {/* Realistic Anti-Reflective Glass Glare */}
                <div className="macbook-screen-glare" />
              </div>
            </div>

            {/* Aluminum Keyboard Base Chassis */}
            <div className="keyboard" />
          </div>
        </div>
      </div>

      {/* Desk Ambient Reflection & Shadow */}
      <div className="laptop-desk-shadow" />
    </div>
  );
}

/**
 * ProjectDetailsCard
 * Renders the prominent number, bold title, readable description,
 * customized tech stack pills, and action button row with staggered delays.
 */
function ProjectDetailsCard({ project, onOpenModal }) {
  return (
    <div className="project-details-card">
      {/* 1. Bold High-Contrast Title & Subtitle */}
      <h3 className="project-title-large">{project.title}</h3>
      <p className="project-subtitle-lead">{project.subtitle}</p>

      {/* 3. Highly Readable Long Description */}
      <p className="project-description-text">{project.description}</p>

      {/* 4. Tech Stack Badges with pure White background & Light Gray border */}
      <div className="project-tech-badges">
        {project.tags.map((tag) => (
          <span key={tag} className="tech-badge-item">
            {tag}
          </span>
        ))}
      </div>

      {/* 5. Bottom Action Buttons Row */}
      <div className="project-actions-row">
        {project.hasLiveEmbed ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-action-btn project-action-btn--primary"
          >
            <ExternalLink size={14} />
            <span>Live Website</span>
          </a>
        ) : (
          <a
            href={project.liveUrl !== '#' ? project.liveUrl : project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-action-btn project-action-btn--primary"
          >
            <ExternalLink size={14} />
            <span>Explore Demo</span>
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-action-btn"
            title="View Source Code on GitHub"
          >
            <FaGithub size={15} />
            <span>GitHub</span>
          </a>
        )}

        {project.hasLiveEmbed && (
          <button
            type="button"
            className="project-action-btn project-action-btn--expand"
            onClick={() => onOpenModal(project)}
            title="Open Fullscreen Interactive Viewer"
          >
            <Maximize2 size={14} />
            <span>Expand</span>
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * AlternatingProjectRow
 * Represents a single stacked full-width project row in the zig-zag layout.
 * Even rows (index 0, 2...): Details on Left, MacBook on Right.
 * Odd rows (index 1, 3...): MacBook on Left, Details on Right.
 */
function AlternatingProjectRow({ project, index, onOpenModal }) {
  const rowRef = useRef(null);
  const [inView, setInView] = useState(false);

  // Trigger GPU-accelerated scroll-entry animation as each individual row scrolls into view
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Zig-zag assignment: index 0 (even) => laptop right / text left
  // index 1 (odd) => laptop left / text right
  const isLaptopRight = index % 2 === 0;

  return (
    <div
      ref={rowRef}
      className={`project-zigzag-row ${isLaptopRight ? 'row--laptop-right' : 'row--laptop-left'} ${inView ? 'is-in-view' : ''}`}
    >
      {/* Central Tracking Line Node Dot */}
      <div className="zigzag-track-node" aria-hidden="true">
        <span className="track-node-dot" />
      </div>

      {/* Column 1: Details for even rows, MacBook for odd rows */}
      <div className="zigzag-col zigzag-col--text">
        <ProjectDetailsCard project={project} onOpenModal={onOpenModal} />
      </div>

      {/* Column 2: MacBook for even rows, Details for odd rows */}
      <div className="zigzag-col zigzag-col--media">
        <MacBookDisplay project={project} index={index} onOpenModal={onOpenModal} />
      </div>
    </div>
  );
}

export default function Projects() {
  const [liveModalProject, setLiveModalProject] = useState(null);
  const [iframeKey, setIframeKey] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Trigger smooth one-time opening animation when Projects section enters view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Avoid re-triggering or layout shifts on subsequent scrolls
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const openLiveModal = (project) => {
    setLiveModalProject(project);
  };

  const closeLiveModal = () => {
    setLiveModalProject(null);
  };

  const reloadModalIframe = () => {
    setIframeKey((prev) => prev + 1);
  };

  // Prevent background page scrolling while modal is open & listen for Escape key
  useEffect(() => {
    if (!liveModalProject) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLiveModal();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [liveModalProject]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`section projects-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container projects-container">
        {/* Section Header */}
        <div className="projects-header">
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Explore interactive production web platforms running live inside realistic 3D MacBook displays.
          </p>
        </div>

        {/* =======================================================
            ALTERNATING ZIG-ZAG INTERACTIVE PROJECTS TIMELINE
            With Central Vertical Tracking Spine & Cinematic Entrance
            ======================================================= */}
        <div className="projects-zigzag-timeline">
          {/* Faint elegant vertical tracking line down the center */}
          <div className="zigzag-center-spine" aria-hidden="true" />

          {/* Alternating Project Rows */}
          {projects.slice(0, 3).map((project, index) => (
            <AlternatingProjectRow
              key={project.id}
              project={project}
              index={index}
              onOpenModal={openLiveModal}
            />
          ))}
        </div>
      </div>

      {/* =======================================================
          EXPANDED LAPTOP INTERACTIVE MODAL VIEWER
          Reuses the exact same MacBookDisplay hardware scaled up
          ======================================================= */}
      {liveModalProject && (
        <div
          className="live-modal-backdrop"
          onClick={closeLiveModal}
          role="dialog"
          aria-modal="true"
          aria-label={`${liveModalProject.title} Interactive Laptop Preview`}
        >
          {/* Discreet Floating Controls Outside the Laptop Frame */}
          <div
            className="modal-floating-controls"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-floating-btn"
              onClick={reloadModalIframe}
              title="Reload preview"
            >
              <RotateCw size={14} />
              <span>Reload</span>
            </button>
            <a
              href={liveModalProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-floating-btn modal-floating-btn--primary"
              title="Open live website in new tab"
            >
              <ExternalLink size={14} />
              <span>Open Site</span>
            </a>
            <button
              type="button"
              className="modal-floating-btn modal-floating-btn--close"
              onClick={closeLiveModal}
              aria-label="Close modal"
              title="Close (Esc)"
            >
              <X size={16} />
            </button>
          </div>

          {/* Enlarged Original MacBook Hardware */}
          <div
            className="modal-laptop-shell"
            onClick={(e) => e.stopPropagation()}
          >
            <MacBookDisplay
              project={liveModalProject}
              index={0}
              onOpenModal={openLiveModal}
              isExpanded={true}
              iframeKey={iframeKey}
            />
          </div>
        </div>
      )}
    </section>
  );
}
