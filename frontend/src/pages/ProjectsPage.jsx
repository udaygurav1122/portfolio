import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import TiltCard from "../components/three/TiltCard";
import { projects } from "../data/portfolioData";

export default function ProjectsPage() {
  return (
    <PageTransition>
      <section className="page-shell">
        <div className="page-header">
          <div>
            <span className="page-kicker">Portfolio Showcase</span>
            <h1 className="page-title">
              Featured <span className="gradient-text">Projects</span>
            </h1>
            <p className="page-subtitle">
              Selected fullstack applications, interactive 3D web experiences, and
              automated backend pipelines.
            </p>
          </div>
          <Link to="/contact" className="btn-primary">
            Discuss a Build <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid-2">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <TiltCard className="surface-card project-card" maxTilt={6}>
                <div className="project-img-wrap">
                  <img src={project.image} alt={project.title} loading="lazy" />
                </div>
                <div className="project-body">
                  <span
                    className="font-mono"
                    style={{ fontSize: "0.78rem", color: "var(--accent-1)" }}
                  >
                    {project.category}
                  </span>
                  <h2 style={{ fontSize: "1.08rem", lineHeight: 1.3 }}>
                    {project.title}
                  </h2>
                  <p
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.85rem",
                      lineHeight: 1.5,
                    }}
                  >
                    {project.description}
                  </p>
                  <div className="project-footer-row">
                    <div className="project-tags" style={{ marginTop: 0, paddingTop: 0 }}>
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag-chip">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary"
                        style={{
                          padding: "0.4rem 0.85rem",
                          fontSize: "0.78rem",
                          borderRadius: "9px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        Live Demo <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
