import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Database, Layers, Server, Sparkles, Terminal } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import TiltCard from "../components/three/TiltCard";
import { skills } from "../data/portfolioData";

const categories = ["All", "Frontend", "Backend", "Tools & DB"];

const categoryMeta = {
  Frontend: { color: "#00e5ff", icon: Code2 },
  Backend: { color: "#8b5cf6", icon: Server },
  "Tools & DB": { color: "#f59e0b", icon: Database },
};

function SkillRing({ level, color }) {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (level / 100) * circumference;

  return (
    <div className="skill-ring-wrap">
      <svg width="80" height="80" viewBox="0 0 80 80" className="skill-ring-svg">
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeWidth="6"
        />
        <motion.circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          style={{
            filter: `drop-shadow(0 0 8px ${color}66)`,
          }}
        />
      </svg>
      <span className="skill-ring-pct font-mono" style={{ color }}>
        {level}%
      </span>
    </div>
  );
}

export default function SkillsPage() {
  const [activeCat, setActiveCat] = useState("All");

  const filtered =
    activeCat === "All"
      ? skills
      : skills.filter((item) => item.category === activeCat);

  return (
    <PageTransition>
      <section className="page-shell">
        <div className="page-header">
          <div>
            <span className="page-kicker">
              <Sparkles size={13} style={{ display: "inline", marginRight: 6 }} />
              Technical Arsenal
            </span>
            <h1 className="page-title">
              Skills &amp; <span className="gradient-text">Tech Matrix</span>
            </h1>
            <p className="page-subtitle">
              Production-tested stack across React.js, Python, Django REST APIs,
              JWT Security, Celery/Redis, and MySQL.
            </p>
          </div>

          <div className="skills-filter">
            {categories.map((cat) => {
              const count =
                cat === "All"
                  ? skills.length
                  : skills.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${activeCat === cat ? "active" : ""}`}
                  onClick={() => setActiveCat(cat)}
                >
                  {cat} <span style={{ opacity: 0.72 }}>({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="skills-matrix-grid">
          {filtered.map((skill, index) => {
            const meta = categoryMeta[skill.category] || {
              color: "#00e5ff",
              icon: Terminal,
            };
            const Icon = meta.icon || Layers;

            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
              >
                <TiltCard className="surface-card skill-matrix-card" maxTilt={10}>
                  <div className="skill-card-top">
                    <span
                      className="skill-cat-pill font-mono"
                      style={{
                        color: meta.color,
                        borderColor: `${meta.color}44`,
                        background: `${meta.color}14`,
                      }}
                    >
                      <Icon size={12} /> {skill.category}
                    </span>

                    <SkillRing level={skill.level} color={meta.color} />
                  </div>

                  <h2 className="skill-matrix-title">{skill.name}</h2>

                  <div className="skill-level-dots" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((dot) => {
                      const filled = skill.level >= dot * 18;
                      return (
                        <span
                          key={dot}
                          className="skill-dot"
                          style={{
                            background: filled
                              ? meta.color
                              : "rgba(148, 163, 184, 0.2)",
                            boxShadow: filled ? `0 0 8px ${meta.color}88` : "none",
                          }}
                        />
                      );
                    })}
                    <span className="skill-tier-label font-mono">
                      {skill.level >= 92
                        ? "Expert"
                        : skill.level >= 85
                        ? "Advanced"
                        : "Proficient"}
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
