import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Box, Database, Layers, Palette, Server, ShoppingBag } from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import TiltCard from "../components/three/TiltCard";
import { services } from "../data/portfolioData";

const iconMap = {
  Layers,
  Box,
  Server,
  ShoppingBag,
  Palette,
  Database,
};

export default function ServicesPage() {
  return (
    <PageTransition>
      <section className="page-shell">
        <div className="page-header">
          <div>
            <span className="page-kicker">What I Offer</span>
            <h1 className="page-title">
              Services &amp; <span className="gradient-text">Solutions</span>
            </h1>
            <p className="page-subtitle">
              End-to-end engineering from interactive React &amp; 3D interfaces to
              robust Java Spring Boot and Django backends.
            </p>
          </div>
          <Link to="/contact" className="btn-primary">
            Start a Project <ArrowRight size={17} />
          </Link>
        </div>

        <div className="grid-3">
          {services.map((service, idx) => {
            const IconComponent = iconMap[service.icon] || Layers;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <TiltCard className="surface-card card-pad" maxTilt={8}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "1.25rem",
                    }}
                  >
                    <div className="service-icon">
                      <IconComponent size={23} />
                    </div>
                    <span className="font-mono" style={{ color: "var(--text-muted)" }}>
                      {num}
                    </span>
                  </div>
                  <h2 style={{ fontSize: "1.25rem", marginBottom: "0.6rem" }}>
                    {service.title}
                  </h2>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                    {service.description}
                  </p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
