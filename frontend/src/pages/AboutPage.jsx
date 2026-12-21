import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, GraduationCap } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import { education, experiences, personalInfo } from "../data/portfolioData";

export default function AboutPage() {
  const infoItems = [
    { label: "Location", value: personalInfo.location },
    { label: "Email", value: personalInfo.email },
    { label: "Phone", value: personalInfo.phone },
    { label: "Degree", value: personalInfo.degree },
    { label: "Birthday", value: personalInfo.birthday },
    { label: "Availability", value: personalInfo.availability },
  ];

  return (
    <PageTransition>
      <section className="page-shell">
        <div className="page-header">
          <div>
            <span className="page-kicker">About &amp; Experience</span>
            <h1 className="page-title">
              Engineering <span className="gradient-text">Fullstack</span> Systems
            </h1>
            <p className="page-subtitle">
              From Mechanical Engineering to building production web applications in
              Java, Spring Boot, React.js, and Django.
            </p>
          </div>
          <Link to="/contact" className="btn-primary">
            Get In Touch <ArrowRight size={17} />
          </Link>
        </div>

        <div className="surface-card card-pad" style={{ marginBottom: "1.75rem" }}>
          <h2 style={{ fontSize: "1.55rem", marginBottom: "0.85rem" }}>
            I&apos;m {personalInfo.name}
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem" }}>
            {personalInfo.aboutBio}
          </p>

          <div className="info-grid">
            {infoItems.map((item) => (
              <div key={item.label} className="info-item">
                <div className="info-label">{item.label}</div>
                <div className="info-val">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid-2">
          <div>
            <h2
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                fontSize: "1.35rem",
                marginBottom: "1.15rem",
              }}
            >
              <Briefcase size={20} style={{ color: "var(--accent-1)" }} /> Work Experience
            </h2>
            <div className="timeline-list">
              {experiences.map((exp) => (
                <div key={exp.company} className="surface-card card-pad">
                  <span className="timeline-period">{exp.period}</span>
                  <h3 style={{ fontSize: "1.2rem" }}>{exp.role}</h3>
                  <p style={{ color: "var(--text-secondary)", marginTop: "0.2rem" }}>
                    {exp.company} &bull; {exp.location}
                  </p>
                  <ul className="timeline-bullets">
                    {exp.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                fontSize: "1.35rem",
                marginBottom: "1.15rem",
              }}
            >
              <GraduationCap size={20} style={{ color: "var(--accent-2)" }} /> Education
            </h2>
            <div className="timeline-list">
              {education.map((edu) => (
                <div key={edu.degree} className="surface-card card-pad">
                  <span className="timeline-period">{edu.period}</span>
                  <h3 style={{ fontSize: "1.2rem" }}>
                    {edu.degree} — {edu.field}
                  </h3>
                  <p style={{ color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                    {edu.institution}
                  </p>
                  <p style={{ color: "var(--text-muted)", marginTop: "0.35rem" }}>
                    {edu.university}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
