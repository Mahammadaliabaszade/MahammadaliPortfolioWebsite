"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
    </main>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 2rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: scrolled ? "rgba(250,250,250,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.3s ease",
      }}
    >
      <span
        style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "1.1rem",
          color: "var(--text)",
        }}
      >
        MA.
      </span>
      <div style={{ display: "flex", gap: "2rem" }}>
        {["About", "Projects", "Education", "Certifications", "Contact"].map((item) => (
          <Link
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              fontSize: "0.875rem",
              fontWeight: 500,
              color: "var(--text-muted)",
              textDecoration: "none",
            }}
          >
            {item}
          </Link>
        ))}
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "0 2rem",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <div>
        <h1
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(3rem, 8vw, 5.5rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            marginBottom: "1rem",
          }}
        >
          Mahammadali Abaszada
        </h1>

        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "1.1rem",
            color: "var(--text-muted)",
            marginBottom: "1.5rem",
          }}
        >
          Software Engineer
        </p>

        <p
          style={{
            fontSize: "1.05rem",
            color: "var(--text-muted)",
            maxWidth: "520px",
            lineHeight: 1.7,
            marginBottom: "2.5rem",
          }}
        >
          
        </p>

        <div style={{ display: "flex", gap: "1rem" }}>
          <Link
            href="https://www.linkedin.com/in/mahammadali-abaszada-60998220a"
            target="_blank"
            rel="noreferrer"
            style={{
              padding: "0.75rem 1.75rem",
              backgroundColor: "var(--accent)",
              color: "#fff",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontWeight: 500,
            }}
          >
            LinkedIn
          </Link>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      style={{
        padding: "6rem 2rem",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.75rem",
          color: "var(--accent)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: "1rem",
        }}
      >
        About
      </p>

      <h2
        style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "2.25rem",
          letterSpacing: "-0.01em",
          marginBottom: "1.5rem",
        }}
      >
        Who I am.
      </h2>

      <p
        style={{
          fontSize: "1.05rem",
          color: "var(--text-muted)",
          maxWidth: "640px",
          lineHeight: 1.8,
        }}
      >
        A software engineer based in Riga, Latvia, holding a Master of Science in
        Computer Science. With a strong focus on backend development and software
        architecture, particularly interested in the design and analysis of complex
        systems — how architectural decisions impact performance, scalability, and
        maintainability. Alongside engineering work, actively engaged in academic
        research, exploring software development strategies and contributing to the
        broader knowledge in the field.
      </p>
    </section>
  );
}

const projectsData = [
  {
    title: "LiveMatch",
    description: "Full-stack web application displaying match results and fixtures from Europe's top 5 football leagues.",
    tags: ["ASP.NET Core", "Clean Architecture", "Next.js", "PostgreSQL"],
    live: "https://livematch-client.vercel.app",
  },
  {
    title: "AI Integration in Education",
    description: "Government-scale initiative with the Azerbaijan Ministry of Education to integrate AI into the national education system.",
    tags: ["Artificial Intelligence"],
    live: "https://report.az/en/education-and-science/project-on-application-of-ai-in-education-presented-in-baku",
  },
  {
    title: "Real-time Chat Application",
    description: "Real-time chat app where users pick a username, join a room, and exchange messages instantly.",
    tags: ["Node.js", "Express", "Socket.io"],
    live: "https://realtimechat-node-js.onrender.com",
  },
  {
    title: "Personal Portfolio Website",
    description: "Responsive personal portfolio website built with HTML, CSS, and JavaScript. Deployed via GitHub Pages.",
    tags: ["HTML", "CSS", "JavaScript"],
    live: "https://mahammadaliabaszade.github.io/Jonyproject/",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "6rem 2rem",
        backgroundColor: "var(--surface)",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.75rem",
            color: "var(--accent)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          Projects
        </p>

        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "2.25rem",
            letterSpacing: "-0.01em",
            marginBottom: "3rem",
          }}
        >
          Projects.
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
            gap: "1.5rem",
            marginBottom: "2.5rem",
          }}
        >
          {projectsData.map((project, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#fff",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "1.75rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    marginBottom: "0.5rem",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.65,
                  }}
                >
                  {project.description}
                </p>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: "0.75rem",
                      fontFamily: "'JetBrains Mono', monospace",
                      backgroundColor: "var(--accent-light)",
                      color: "var(--accent)",
                      padding: "0.25rem 0.6rem",
                      borderRadius: "4px",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: "auto" }}>
                <Link
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--accent)",
                    textDecoration: "none",
                    fontWeight: 500,
                  }}
                >
                  Live Demo →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <Link
            href="https://github.com/Mahammadaliabaszade"
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              padding: "0.75rem 1.75rem",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontWeight: 500,
              color: "var(--text)",
            }}
          >
            More on GitHub →
          </Link>
        </div>
      </div>
    </section>
  );
}

const educationData = [
  {
    school: "Riga Technical University",
    degree: "Master of Science, Computer Systems",
    period: "Sep 2023 – Jan 2026",
    thesis: "Effective Development Strategies for Intensive Software Systems using C#",
  },
  {
    school: "Baku State University",
    degree: "Bachelor's degree, Computer Science",
    period: "Sep 2019 – Jul 2023",
    thesis: null,
  },
  {
    school: "Code Academy",
    degree: "Network and System Administration",
    period: "Sep 2022 – Jan 2023",
    thesis: null,
  },
  {
    school: "Code Academy",
    degree: "Software Development",
    period: "Jul 2020 – Apr 2021",
    thesis: null,
  },
];

function Education() {
  return (
    <section
      id="education"
      style={{
        padding: "6rem 2rem",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.75rem",
          color: "var(--accent)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: "1rem",
        }}
      >
        Education
      </p>

      <h2
        style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "2.25rem",
          letterSpacing: "-0.01em",
          marginBottom: "3rem",
        }}
      >
        Academic background.
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        {educationData.map((item, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#fff",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "1.75rem",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "0.5rem",
              }}
            >
              <h3
                style={{
                  fontSize: "1.05rem",
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                }}
              >
                {item.school}
              </h3>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                }}
              >
                {item.period}
              </span>
            </div>
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--text-muted)",
                marginBottom: item.thesis ? "0.75rem" : 0,
              }}
            >
              {item.degree}
            </p>
            {item.thesis && (
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  fontStyle: "italic",
                }}
              >
                Thesis: {item.thesis}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const certificationData = [
  {
    name: "Foundational C# with Microsoft",
    issuer: "Microsoft",
    issued: "Jun 2026",
    credentialId: "fccf96b9c1b-3cc0-4c22-a884-cec0005a983b-fcswm",
    score: null,
  },
  {
    name: "Microsoft and .NET Technologies",
    issuer: "Accenture",
    issued: "Sep 2024",
    credentialId: null,
    score: null,
  },
  {
    name: "CompTIA A+ Core 2",
    issuer: "CompTIA",
    issued: "Nov 2022",
    credentialId: "COMP001022151532",
    score: "753",
  },
  {
    name: "CompTIA A+ Core 1",
    issuer: "CompTIA",
    issued: "Nov 2022",
    credentialId: "COMP001022151532",
    score: "704",
  },
];

function Certifications() {
  return (
    <section
      id="certifications"
      style={{
        padding: "6rem 2rem",
        backgroundColor: "var(--surface)",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.75rem",
            color: "var(--accent)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "1rem",
          }}
        >
          Certifications
        </p>

        <h2
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "2.25rem",
            letterSpacing: "-0.01em",
            marginBottom: "3rem",
          }}
        >
          Certifications.
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {certificationData.map((cert, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "#fff",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "1.5rem 1.75rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: "1rem",
                    fontWeight: 600,
                    marginBottom: "0.3rem",
                  }}
                >
                  {cert.name}
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-muted)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {cert.issuer}
                </p>
                {cert.credentialId && (
                  <p
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.75rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    ID: {cert.credentialId}
                  </p>
                )}
                {cert.score && (
                  <p
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.75rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    Score: {cert.score}
                  </p>
                )}
              </div>
              <div style={{ textAlign: "right" }}>
                <p
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.75rem",
                    color: "var(--text-muted)",
                  }}
                >
                  Issued: {cert.issued}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "6rem 2rem",
        maxWidth: "900px",
        margin: "0 auto",
      }}
    >
      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.75rem",
          color: "var(--accent)",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          marginBottom: "1rem",
        }}
      >
        Contact
      </p>

      <h2
        style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: "2.25rem",
          letterSpacing: "-0.01em",
          marginBottom: "2rem",
        }}
      >
        Get in touch.
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            fontSize: "0.95rem",
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.75rem",
              backgroundColor: "var(--accent-light)",
              color: "var(--accent)",
              padding: "0.25rem 0.6rem",
              borderRadius: "4px",
            }}
          >
            @
          </span>
          <Link
            href="mailto:mahammadaliar@code.edu.az"
            style={{
              color: "var(--text-muted)",
              textDecoration: "none",
            }}
          >
            mahammadaliar@code.edu.az
          </Link>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            fontSize: "0.95rem",
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.75rem",
              backgroundColor: "var(--accent-light)",
              color: "var(--accent)",
              padding: "0.25rem 0.6rem",
              borderRadius: "4px",
            }}
          >
            in
          </span>
          <Link
            href="https://www.linkedin.com/in/mahammadali-abaszada-60998220a"
            target="_blank"
            rel="noreferrer"
            style={{
              color: "var(--text-muted)",
              textDecoration: "none",
            }}
          >
            linkedin.com/in/mahammadali-abaszada
          </Link>
        </div>
      </div>
    </section>
  );
}