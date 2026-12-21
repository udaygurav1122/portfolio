import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Facebook,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import PageTransition from "../components/common/PageTransition";
import TiltCard from "../components/three/TiltCard";
import { personalInfo } from "../data/portfolioData";
import { submitContactForm } from "../services/api";

const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const res = await submitContactForm(form);
      setStatus({
        type: "success",
        message:
          res.message ||
          `Message sent! A confirmation email has been delivered to ${form.email}.`,
      });
      setForm(initialForm);
    } catch (err) {
      setStatus({
        type: "error",
        message: err.message || "Unable to send message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const contactCards = [
    {
      icon: Phone,
      title: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s+/g, "")}`,
      color: "#00e5ff",
    },
    {
      icon: Mail,
      title: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      color: "#8b5cf6",
    },
    {
      icon: MapPin,
      title: "Location",
      value: personalInfo.location,
      href: null,
      color: "#f59e0b",
    },
    {
      icon: Sparkles,
      title: "Availability",
      value: "Open to Opportunities",
      href: null,
      color: "#10b981",
    },
  ];

  const socials = [
    {
      name: "LinkedIn",
      href: personalInfo.linkedin,
      icon: Linkedin,
      cls: "social-linkedin",
    },
    {
      name: "Instagram",
      href: personalInfo.instagram,
      icon: Instagram,
      cls: "social-instagram",
    },
    {
      name: "Facebook",
      href: personalInfo.facebook,
      icon: Facebook,
      cls: "social-facebook",
    },
  ];

  return (
    <PageTransition>
      <section className="page-shell">
        <div className="page-header">
          <div>
            <span className="page-kicker">Contact Studio</span>
            <h1 className="page-title">
              Let&apos;s <span className="gradient-text">Connect</span>
            </h1>
            <p className="page-subtitle">
              Have a project, role, or collaboration in mind? Send a message and
              receive an instant email confirmation.
            </p>
          </div>
        </div>

        <div className="contact-layout">
          <div className="contact-left-col">
            <div className="contact-channels-grid">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <TiltCard
                    key={card.title}
                    className="surface-card contact-channel-card"
                    maxTilt={8}
                  >
                    <div
                      className="service-icon"
                      style={{
                        background: `${card.color}18`,
                        color: card.color,
                        width: 42,
                        height: 42,
                      }}
                    >
                      <Icon size={19} />
                    </div>
                    <div className="info-label" style={{ marginTop: "0.75rem" }}>
                      {card.title}
                    </div>
                    {card.href ? (
                      <a
                        href={card.href}
                        className="info-val"
                        style={{ color: card.color, fontSize: "0.88rem" }}
                      >
                        {card.value}
                      </a>
                    ) : (
                      <div className="info-val" style={{ fontSize: "0.88rem" }}>
                        {card.value}
                      </div>
                    )}
                  </TiltCard>
                );
              })}
            </div>

            <div className="surface-card" style={{ padding: "1.35rem 1.5rem" }}>
              <div className="info-label" style={{ marginBottom: "0.85rem" }}>
                Follow &amp; Connect on Social Media
              </div>
              <div className="social-links-row">
                {socials.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`social-pill ${item.cls}`}
                    >
                      <Icon size={17} />
                      <span>{item.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="surface-card contact-studio-form">
            <div className="contact-form-header">
              <div>
                <h2 style={{ fontSize: "1.35rem" }}>Send a Direct Message</h2>
               
              </div>
            </div>

            {status.type === "success" && (
              <div className="alert-banner alert-success" role="status">
                <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{status.message}</span>
              </div>
            )}

            {status.type === "error" && (
              <div className="alert-banner alert-error" role="alert">
                <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{status.message}</span>
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  className="form-input"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  className="form-input"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject" className="form-label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={3}
                className="form-input"
                placeholder="Project Inquiry / Hiring Opportunity"
                value={form.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                className="form-textarea"
                placeholder="Tell me about your project or opportunity..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 size={17} className="spin" /> Sending...
                  </>
                ) : (
                  <>
                    Send Message <Send size={16} />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </PageTransition>
  );
}
