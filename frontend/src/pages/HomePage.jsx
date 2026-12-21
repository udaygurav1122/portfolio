import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Code2, ExternalLink, Layers, User } from "lucide-react";
import HeroCanvas from "../components/three/HeroCanvas";
import AnchorAvatar from "../components/common/AnchorAvatar";
import PageTransition from "../components/common/PageTransition";
import { currentExperience, personalInfo, stats } from "../data/portfolioData";

export default function HomePage({ theme }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = personalInfo.roles[roleIdx];
    const speed = deleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!deleting && displayText.length < currentRole.length) {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      } else if (!deleting && displayText.length === currentRole.length) {
        setTimeout(() => setDeleting(true), 1400);
      } else if (deleting && displayText.length > 0) {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      } else if (deleting && displayText.length === 0) {
        setDeleting(false);
        setRoleIdx((prev) => (prev + 1) % personalInfo.roles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, deleting, roleIdx]);

  return (
    <PageTransition>
      <section className="hero-full">
        <HeroCanvas theme={theme} />

        <div className="hero-layout">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="hero-badge">
              <span className="pulse-dot" />
              <span>{personalInfo.availability}</span>
            </div>

            <h1 className="hero-title">
              Hi, I&apos;m <span className="gradient-text">{personalInfo.name}</span>
            </h1>

            <p className="hero-role">
              I&apos;m a <span className="gradient-text">{displayText}</span>
              <span className="font-mono" style={{ color: "var(--accent-1)" }}>
                |
              </span>
            </p>

            <p className="hero-desc">{personalInfo.tagline}</p>

            <div className="hero-cta">
              <Link to="/contact" className="btn-primary">
                Hire Me <ArrowRight size={17} />
              </Link>
              <Link to="/projects" className="btn-outline">
                <Layers size={17} /> Explore Projects
              </Link>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                LinkedIn <ExternalLink size={16} />
              </a>
            </div>

            <div className="hero-stats-row">
              {stats.map((item) => (
                <div key={item.label} className="stat-tile">
                  <div className="stat-value">{item.value}</div>
                  <div className="stat-label">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <AnchorAvatar />
          </motion.div>
        </div>
      </section>

      {/* More About Me Section on Home Page */}
      <section className="home-about-section">
        <div className="surface-card card-pad">
          <div className="home-about-header">
            <div>
              <span className="page-kicker">
                <User size={13} style={{ display: "inline", marginRight: 6 }} />
                More About Me
              </span>
              <h2 style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)" }}>
                Building Scalable <span className="gradient-text">Full-Stack</span>{" "}
                Products
              </h2>
            </div>
            <Link to="/about" className="btn-outline">
              Full Journey &amp; Resume <ArrowRight size={16} />
            </Link>
          </div>

          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.98rem",
              marginBottom: "1.5rem",
            }}
          >
            {personalInfo.aboutBio}
          </p>

          <div className="grid-3">
            <div className="info-item">
              <div className="info-label" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Briefcase size={13} style={{ color: "var(--accent-1)" }} /> Current Role
              </div>
              <div className="info-val" style={{ marginTop: "0.3rem" }}>
                Full Stack Developer @ NewTechSpot ({currentExperience.formatted})
              </div>
            </div>

            <div className="info-item">
              <div className="info-label" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Code2 size={13} style={{ color: "var(--accent-2)" }} /> Specialization
              </div>
              <div className="info-val" style={{ marginTop: "0.3rem" }}>
                React.js, Django REST APIs, JWT Auth, Celery, Redis &amp; MySQL
              </div>
            </div>

            <div className="info-item">
              <div className="info-label" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Layers size={13} style={{ color: "#f59e0b" }} /> Key Deliverables
              </div>
              <div className="info-val" style={{ marginTop: "0.3rem" }}>
                15+ Module School ERP, HRMS Platform &amp; 3+ Corporate Sites
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
