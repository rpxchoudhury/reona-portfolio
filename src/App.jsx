import React from "react";
import "./App.css";
import headshot from "./assets/headshot.jpg";

const projects = [
  {
    title: "Alternate Reality Initiative Website",
    type: "Production Website",
    tags: ["React", "Vite", "JavaScript", "CI/CD"],
    description:
      "Production website built and maintained for the University of Michigan Alternate Reality Initiative. Led frontend development, routing, accessibility improvements, deployment, DNS setup, and third-party integrations.",
    impact: "Drove 2× traffic growth and 50% membership expansion.",
    links: [{ label: "Live Site", href: "https://www.altrealityinitiative.com/" }],
  },
  {
    title: "Medication & Appointment Visual Scheduler",
    type: "Full-Stack / Accessibility App",
    tags: ["Python", "React", "OCR", "TestFlight"],
    description:
      "Full-stack health application with a Python backend and React frontend. Designed mobile-first scan and schedule workflows to extract medication details from pill bottle scans and reduce manual user effort.",
    impact: "Validated workflows through unit, integration, and usability testing.",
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

const skillGroups = [
  {
    title: "Languages",
    items: ["C++", "Python", "JavaScript", "Java", "C", "C#", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    items: ["React", "Vite", "Flask", "Django", "PyTorch", "Pandas", "REST APIs"],
  },
  {
    title: "AI & ML",
    items: ["OCR Pipelines", "Model Deployment", "Real-Time AI Inference"],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "AWS S3", "Docker", "CI/CD", "Git", "GitHub"],
  },
  {
    title: "Tools",
    items: ["Postman", "Figma", "Google Colab", "ngrok", "Wireshark", "Valgrind"],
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
              <strong>Michigan Based</strong>
              <span>Ann Arbor / Detroit</span>
            </div>
          </div>

          <div className="button-row">
            <a className="button primary" href="mailto:rpxchoudhury@gmail.com">
              Email Me
            </a>
            <a
              className="button"
              href="https://github.com/rpxchoudhury"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="button"
              href="https://linkedin.com/in/reonachoudhury"
              target="_blank"
              rel="noreferrer"
            >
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