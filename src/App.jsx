import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Mail,
  X,
} from "lucide-react";
import "./App.css";
import headshot from "./assets/headshot.jpg";

function GitHubLogo(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1.01.07 1.54 1.06 1.54 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.13-4.56-5.03 0-1.11.39-2.02 1.03-2.73-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.04A9.28 9.28 0 0 1 12 6.96c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.04 2.75-1.04.55 1.4.2 2.44.1 2.7.64.71 1.03 1.62 1.03 2.73 0 3.91-2.34 4.77-4.57 5.02.36.32.68.94.68 1.9 0 1.38-.01 2.49-.01 2.83 0 .27.18.59.69.49A10.13 10.13 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedInLogo(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M5.1 8.9h3.2V19H5.1V8.9Zm1.6-5A1.86 1.86 0 1 1 6.7 7.6a1.86 1.86 0 0 1 0-3.72ZM10.3 8.9h3.1v1.38h.04c.43-.82 1.49-1.68 3.06-1.68 3.27 0 3.88 2.15 3.88 4.95V19h-3.23v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.54V19h-3.22V8.9Z" />
    </svg>
  );
}

const projects = [
  {
    title: "Alternate Reality Initiative Website",
    type: "Production Website",
    tags: ["React", "Vite", "JavaScript", "CI/CD"],
    description:
      "Production website built and maintained for the University of Michigan Alternate Reality Initiative. Led frontend development, routing, accessibility improvements, deployment, DNS setup, and third-party integrations.",
    impact: "Drove 2× traffic growth and 50% membership expansion.",
    images: [
      {
        src: "/project-images/ari/home.png",
        alt: "Alternate Reality Initiative homepage hero section",
      },
      {
        src: "/project-images/ari/about.png",
        alt: "Alternate Reality Initiative about page with Reona profile",
      },
      {
        src: "/project-images/ari/projects.png",
        alt: "Alternate Reality Initiative projects page",
      },
      {
        src: "/project-images/ari/about-xr.png",
        alt: "Alternate Reality Initiative About XR section with event photos",
      },
    ],
    links: [{ label: "Live Site", href: "https://www.altrealityinitiative.com/" }],
  },
  {
    title: "Medication & Appointment Visual Scheduler",
    type: "Full-Stack / Accessibility App",
    tags: ["Python", "React", "OCR", "TestFlight"],
    description:
      "Full-stack health application with a Python backend and React frontend. Designed mobile-first scan and schedule workflows to extract medication details from pill bottle scans and reduce manual user effort.",
    impact: "Validated workflows through unit, integration, and usability testing.",
    images: [
      {
        src: "/project-images/medication/overview.png",
        alt: "Medication scheduler health assistant overview",
      },
      {
        src: "/project-images/medication/schedule.png",
        alt: "Medication scheduler daily schedule view",
      },
      {
        src: "/project-images/medication/scanner.png",
        alt: "Medication scheduler smart scanner photo screen",
      },
      {
        src: "/project-images/medication/edit-medication.png",
        alt: "Medication scheduler edit medication form",
      },
      {
        src: "/project-images/medication/interactions.png",
        alt: "Medication scheduler drug interaction check screen",
      },
    ],
    links: [{ label: "Prototype", href: "https://my-med-app-tau.vercel.app/" }],
  },
  {
    title: "CloudBlueprints: Minecraft Build Sharing",
    type: "Backend / Cloud Project",
    tags: ["Java", "AWS", "AWS S3", "Fabric API", "JSON"],
    description:
      "Java backend system that serializes Minecraft block data into lightweight JSON and stores assets through AWS S3. Includes a live preview feature so users can validate selections before upload.",
    impact:
      "Built a cloud-backed sharing workflow that made large Minecraft builds easier to save, preview, and upload.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/rpxchoudhury/CloudBlueprints-MinecraftMod",
      },
    ],
  },
  {
    title: "Emotion Detection Photo Grouping App",
    type: "AI / Full-Stack App",
    tags: ["Python", "React", "PyTorch", "Flask"],
    description:
      "AI-assisted full-stack app that groups uploaded photos by emotion. Trained and deployed a ResNet18 model with real-time inference delivered through Flask and React.",
    impact: "Achieved 85% classification accuracy on 35,000+ images.",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/rpxchoudhury/Colab-EmotionML",
      },
    ],
  },
  {
    title: "Kelsey Museum AR / Figma Project",
    type: "UX / AR Prototype",
    tags: ["Figma", "AR", "UX Design", "Accessibility"],
    description:
      "Interactive AR/UX prototype designed for the Kelsey Museum at the University of Michigan, focused on artifact discovery, accessibility, and visitor engagement.",
    impact: "Helped digitize 40+ museum artifacts for thousands of visitors.",
    images: [
      {
        src: "/project-images/kelsey/characters.png",
        alt: "Kelsey Museum prototype character selection screen",
      },
      {
        src: "/project-images/kelsey/scan-artifact.png",
        alt: "Kelsey Museum prototype scan artifact screen",
      },
      {
        src: "/project-images/kelsey/kelsey-dex.png",
        alt: "Kelsey Museum prototype Kelsey Dex artifact collection screen",
      },
      {
        src: "/project-images/kelsey/museum-info.png",
        alt: "Kelsey Museum prototype museum information screen",
      },
      {
        src: "/project-images/kelsey/menu.png",
        alt: "Kelsey Museum prototype navigation menu",
      },
    ],
    links: [
      {
        label: "Figma Prototype",
        href: "https://www.figma.com/make/0BUY3lKSC3lSQWkmW6zQxp/Museum-Artifact-Pokedex?p=f",
      },
    ],
  },
  {
    title: "CPython Open Source Contribution",
    type: "Open Source",
    tags: ["Python", "Open Source", "Code Review"],
    description:
      "Contributed to CPython by fixing inconsistent shutil return behavior using os.fspath(). Submitted the change through a pull request and completed code review.",
    impact: "Merged contribution to a large open-source codebase.",
    links: [{ label: "GitHub", href: "https://github.com/rpxchoudhury/cpython" }],
  },
];

function ProjectSlideshow({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (!isExpanded) {
      return undefined;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isExpanded]);

  if (!images?.length) {
    return null;
  }

  const activeImage = images[activeIndex];
  const hasMultipleImages = images.length > 1;

  const showPrevious = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? images.length - 1 : currentIndex - 1,
    );
  };

  const showNext = () => {
    setActiveIndex((currentIndex) =>
      currentIndex === images.length - 1 ? 0 : currentIndex + 1,
    );
  };

  const preventMouseFocus = (event) => {
    if (event.pointerType === "mouse") {
      event.preventDefault();
    }
  };

  const modal = (
    <div
      className="slideshow-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image viewer`}
    >
      <button
        type="button"
        className="modal-close"
        onClick={() => setIsExpanded(false)}
        aria-label="Close image viewer"
      >
        <X size={22} aria-hidden="true" />
      </button>

      <div className="modal-image-wrap">
        <img src={activeImage.src} alt={activeImage.alt || `${title} screenshot`} />
      </div>

      {hasMultipleImages && (
        <div className="modal-controls">
          <button
            type="button"
            className="slideshow-button slideshow-side-button previous modal-nav-button"
            onPointerDown={preventMouseFocus}
            onClick={showPrevious}
            aria-label={`Show previous ${title} image`}
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          <span className="slideshow-count">
            {activeIndex + 1} / {images.length}
          </span>

          <button
            type="button"
            className="slideshow-button slideshow-side-button next modal-nav-button"
            onPointerDown={preventMouseFocus}
            onClick={showNext}
            aria-label={`Show next ${title} image`}
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      <div className="project-slideshow">
        <button
          type="button"
          className="slideshow-image-button"
          onPointerDown={preventMouseFocus}
          onClick={() => setIsExpanded(true)}
          aria-label={`Open larger ${title} image viewer`}
        >
          <img
            className="slideshow-backdrop"
            src={activeImage.src}
            alt=""
            aria-hidden="true"
          />
          <img
            className="slideshow-foreground"
            src={activeImage.src}
            alt={activeImage.alt || `${title} screenshot`}
          />
          <span className="expand-hint">
            <Expand size={16} aria-hidden="true" />
            View larger
          </span>
        </button>

        {hasMultipleImages && (
          <div className="slideshow-controls">
            <button
              type="button"
              className="slideshow-button slideshow-side-button previous"
              onPointerDown={preventMouseFocus}
              onClick={showPrevious}
              aria-label={`Show previous ${title} image`}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <span className="slideshow-count">
              {activeIndex + 1} / {images.length}
            </span>

            <button
              type="button"
              className="slideshow-button slideshow-side-button next"
              onPointerDown={preventMouseFocus}
              onClick={showNext}
              aria-label={`Show next ${title} image`}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {isExpanded && createPortal(modal, document.body)}
    </>
  );
}

const skillGroups = [
  {
    title: "Languages",
    items: ["C++", "Python", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    items: ["React", "Vite", "Flask", "REST APIs"],
  },
  {
    title: "AI & ML",
    items: ["OCR Pipelines", "Model Deployment", "Real-Time AI Inference"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "Docker", "CI/CD", "Git", "GitHub"],
  },
  {
    title: "Product & Workflow",
    items: ["Agile Development", "Figma", "Postman"],
  },
];

function App() {
  return (
    <main className="page">
      <section className="hero">
        <div className="hero-left">
          <p className="eyebrow">Software Engineer • Full-Stack • Product-Minded</p>

          <h1>
            Reona <span>Choudhury</span>
          </h1>

          <p className="intro">
            I’m a software engineer focused on full-stack development, user-centered
            design, and building software that is practical, reliable, and ready to
            ship. My work spans C++, Python, JavaScript, React interfaces, backend
            systems, API integration, testing, and deployment.
          </p>

          <div className="quick-facts">
            <div>
              <strong>University of Michigan</strong>
              <span>B.S.E. in Computer Science</span>
            </div>
            <div>
              <strong>Full-Stack Focus</strong>
              <span>Frontend • Backend • Testing • Deployment</span>
            </div>
            <div>
              <strong>Ann Arbor / Detroit</strong>
              <span>Open to U.S. roles</span>
            </div>
          </div>

          <div className="button-row">
            <a className="button primary" href="mailto:rpxchoudhury@gmail.com">
              <Mail size={18} aria-hidden="true" />
              Email Me
            </a>
            <a
              className="button"
              href="https://github.com/rpxchoudhury"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubLogo className="button-icon" />
              GitHub
            </a>
            <a
              className="button"
              href="https://linkedin.com/in/reonachoudhury"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInLogo className="button-icon" />
              LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-panel">
          <div className="panel-header">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="photo-wrap">
            <div className="photo-frame">
              <img src={headshot} alt="Reona Choudhury" className="profile-photo" />
            </div>
          </div>

          <p className="panel-label">Profile</p>
          <h2>Full-stack software engineer focused on real user experiences.</h2>

          <p className="panel-text">
            My strongest work sits across frontend, backend, UI/UX, testing, and
            deployment, with a focus on building projects that are usable and ready to
            ship.
          </p>

          <div className="profile-list">
            <div>
              <strong>Degree</strong>
              <span>B.S.E. in Computer Science from the University of Michigan</span>
            </div>
            <div>
              <strong>Strengths</strong>
              <span>
                Full-stack development, UI/UX, React, JavaScript, Python, C++,
                backend/API integration, testing, deployment, and usability-focused
                problem solving
              </span>
            </div>
            <div>
              <strong>Interested in</strong>
              <span>
                Full-stack engineering, frontend/product engineering, AI-enabled tools,
                and software that supports real users
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section skills-section">
        <p className="section-kicker">Technical Skills</p>
        <h2>Skills I use across projects</h2>

        <div className="skill-groups">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skills">
                {group.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <p className="section-kicker">Selected work</p>
        <h2>Featured Projects</h2>

        <div className="timeline">
          {projects.map((project, index) => (
            <article key={project.title} className="case-file">
              <div className="case-number">0{index + 1}</div>

              <div className="case-content">
                <div className="case-topline">
                  <span>{project.type}</span>
                </div>

                <h3>{project.title}</h3>

                <div className="tag-row">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <ProjectSlideshow images={project.images} title={project.title} />

                <p>{project.description}</p>
                <p className="impact">{project.impact}</p>

                <div className="link-row">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      className="small-button"
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="contact-card">
          <div>
            <p className="section-kicker">Contact</p>
            <h2>Let’s connect</h2>
            <p>
              I’m looking for entry-level software engineering roles where I can
              build, test, ship, and improve real products with strong teams.
            </p>
          </div>
          <a className="button primary" href="mailto:rpxchoudhury@gmail.com">
            Contact Me
          </a>
        </div>
      </section>
    </main>
  );
}

export default App;
