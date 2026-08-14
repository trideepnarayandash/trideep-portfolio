import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./ProjectsCarousel.css";

const projects = [
  {
    title: "VisionGuard AI",
    category: "AI / COMPUTER VISION",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    github: "#",
    demo: "#",
    description:
      "An AI-powered attendance system that uses face recognition to identify students and automatically maintain attendance records.",
    tech: ["Python", "OpenCV", "TensorFlow", "React"],
  },

  {
    title: "NutriVision AI",
    category: "AI / HEALTHCARE",
    image:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80",
    github: "#",
    demo: "#",
    description:
      "A computer-vision nutrition assistant that analyzes food images and estimates calories and nutritional information.",
    tech: ["Python", "AI", "Computer Vision", "React"],
  },

  {
    title: "StudyPilot AI",
    category: "GENERATIVE AI",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80",
    github: "#",
    demo: "#",
    description:
      "An AI study companion that helps students summarize material, generate questions and organize their revision.",
    tech: ["React", "Node.js", "AI", "MongoDB"],
  },

  {
    title: "SmartHealth Analytics",
    category: "AI / DATA",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    github: "#",
    demo: "#",
    description:
      "A health analytics dashboard that visualizes personal health data and generates intelligent insights from collected metrics.",
    tech: ["React", "Python", "Pandas", "Charts"],
  },

  {
    title: "Smart Home Hub",
    category: "HARDWARE / IoT",
    image:
      "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=1200&q=80",
    github: "#",
    demo: "#",
    description:
      "An IoT-based home automation system connecting sensors and appliances for centralized smart control.",
    tech: ["Arduino", "ESP32", "C++", "IoT"],
  },
];

export default function ProjectsCarousel() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextProject = () => {
    setDirection(1);

    setActive((current) => (current + 1) % projects.length);
  };

  const previousProject = () => {
    setDirection(-1);

    setActive(
      (current) =>
        (current - 1 + projects.length) % projects.length
    );
  };

  /*
   * KEYBOARD CONTROLS
   */
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        nextProject();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previousProject();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  /*
   * Returns the circular position of a project
   *
   * -1 = previous
   *  0 = current
   * +1 = next
   *
   * Everything else stays hidden.
   */
  const getRelativePosition = (index) => {
    let difference = index - active;

    if (difference > projects.length / 2) {
      difference -= projects.length;
    }

    if (difference < -projects.length / 2) {
      difference += projects.length;
    }

    return difference;
  };

  return (
    <div className="projects-carousel">

      {/* ========================= */}
      {/* CAROUSEL */}
      {/* ========================= */}
      <div className="projects-title">
        <div className="projects-title-eyebrow">
          TND // DIGITAL UNIVERSE
        </div>

        <h1>PROJECT ARCHIVE</h1>

        <div className="projects-title-line">
          <span />
          <small>SELECTED WORK &amp; EXPERIMENTS</small>
          <span />
        </div>
      </div>

      <div className="carousel-track">

        {projects.map((project, index) => {
          const position = getRelativePosition(index);

          /*
           * Only show:
           *
           * previous
           * current
           * next
           */

          if (position < -1 || position > 1) {
            return null;
          }

          const isCenter = position === 0;

          return (
            <motion.div
              key={project.title}
              className={`project-card ${
                isCenter
                  ? "center-card"
                  : "side-card"
              }`}
              animate={{
                x:
                  position === -1
                    ? "-64%"
                    : position === 1
                    ? "64%"
                    : "0%",

                scale: isCenter ? 1 : 0.72,

                opacity: isCenter ? 1 : 0.22,

                filter: isCenter
                  ? "blur(0px)"
                  : "blur(6px)",

                zIndex: isCenter ? 10 : 2,
              }}
              transition={{
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
              }}
              
            >
              <ProjectCard
                project={project}
                side={!isCenter}
              />
            </motion.div>
          );
        })}

      </div>

      {/* ========================= */}
      {/* LEFT ARROW */}
      {/* ========================= */}

      <button
        className="carousel-arrow carousel-arrow-left"
        onClick={previousProject}
        aria-label="Previous project"
      >
        ‹
      </button>

      {/* ========================= */}
      {/* RIGHT ARROW */}
      {/* ========================= */}

      <button
        className="carousel-arrow carousel-arrow-right"
        onClick={nextProject}
        aria-label="Next project"
      >
        ›
      </button>

      {/* ========================= */}
      {/* COUNTER */}
      {/* ========================= */}

      <div className="project-counter">
        <span>
          {String(active + 1).padStart(2, "0")}
        </span>

        <div className="counter-line" />

        <span>
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* ========================= */}
      {/* KEYBOARD HINT */}
      {/* ========================= */}

      <div className="keyboard-hint">
        <span>←</span>
        <span>→</span>
        <small>NAVIGATE</small>
      </div>

    </div>
  );
}


/* ================================= */
/* PROJECT CARD */
/* ================================= */

function ProjectCard({ project, side }) {
  return (
    <div
      className={`project-card-inner ${
        side ? "is-side" : ""
      }`}
    >

      {/* IMAGE */}

      <div className="project-image-wrapper">

        <img
          src={project.image}
          alt={project.title}
          className="project-image"
        />

        <div className="image-overlay" />

        <span className="project-category">
          {project.category}
        </span>

      </div>

      {/* CONTENT */}

      <div className="project-content">

        <h2>{project.title}</h2>

        {!side && (
          <>
           <div className="project-links">

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              Live Demo ↗
            </a>

          </div>

          <div className="project-tech">

            {project.tech.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}

          </div>

          <p>
            {project.description}
          </p>
          </>
        )}

      </div>

    </div>
  );
}