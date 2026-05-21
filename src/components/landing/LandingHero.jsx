import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaFreeCodeCamp,
  FaLock,
  FaCheckSquare,
  FaMobileAlt,
} from "react-icons/fa";
import {
  FiArrowRight,
  FiShield,
  FiCpu,
  FiPackage,
  FiCheckCircle,
} from "react-icons/fi";
import { MdOutlineSchool } from "react-icons/md";

const features = [
  {
    icon: <FiShield size={28} />,
    title: "Information Giving System",
    description:
      "Access comprehensive, youth-friendly educational content on HIV & pregnancy prevention — filtered to exactly what you need.",
    path: "/information",
    gradient: "linear-gradient(135deg, #0ea5e9, #14b8a6)",
    glow: "rgba(14,165,233,0.25)",
    badge: "Core Feature",
    highlights: [
      "Prevention Methods",
      "Myths vs Facts",
      "Services Directory",
      "AI Chat Assistant",
    ],
    delay: 0,
  },
  {
    icon: <FiCpu size={28} />,
    title: "AI Tool for Tailored Information",
    description:
      "An AI-powered assistant that answers your anonymous questions about sexual health, HIV prevention, and contraception — 24/7.",
    path: "/automation",
    gradient: "linear-gradient(135deg, #8b5cf6, #ec4899)",
    glow: "rgba(139,92,246,0.25)",
    badge: "Coming Soon",
    highlights: [
      "Anonymous Questions",
      "Instant Responses",
      "Quick Suggestions",
      "Chat History",
    ],
    delay: 0.1,
  },
  {
    icon: <FiPackage size={28} />,
    title: "Commodity Distribution & Request",
    description:
      "Request and track access to health commodities like condoms, PrEP, and contraceptives from partner facilities near you.",
    path: "/distribution",
    gradient: "linear-gradient(135deg, #f59e0b, #10b981)",
    glow: "rgba(245,158,11,0.25)",
    badge: "Coming Soon",
    highlights: [
      "Request Condoms",
      "Track PrEP Access",
      "Find Pharmacies",
      "Anonymous Requests",
    ],
    delay: 0.2,
  },
];

const stats = [
  { value: "6+", label: "Prevention Methods Covered" },
  { value: "100%", label: "Anonymous & Private" },
  { value: "24/7", label: "AI Assistant Available" },
  { value: "0", label: "Registration Required" },
];

export default function LandingHero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Grid pattern */}
      <div className="hero__grid-pattern" />

      <div className="container">
        {/* Hero header */}
        <motion.div
          className="hero__header"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="hero__eyebrow"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <MdOutlineSchool size={24} />
            Built for College & University Students
          </motion.div>

          <h1 className="hero__title">
            Your Safe Space for
            <br />
            <span className="gradient-text">HIV & Pregnancy</span>
            <br />
            Prevention Knowledge
          </h1>

          <p className="hero__subtitle">
            Access reliable, youth-friendly health information. Ask questions
            anonymously. Find services near you. No registration. No judgment.
            Just facts.
          </p>

          <div className="hero__actions">
            <motion.button
              className="btn btn-primary btn-lg"
              onClick={() => navigate("/information")}
              whileHover={{
                scale: 1.04,
                boxShadow: "0 0 50px rgba(14,165,233,0.45)",
              }}
              whileTap={{ scale: 0.97 }}
            >
              Start Learning <FiArrowRight />
            </motion.button>
            <motion.button
              className="btn btn-secondary btn-lg"
              onClick={() => navigate("/automation")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Ask AI Assistant
            </motion.button>
          </div>

          {/* Trust badges */}
          <motion.div
            className="hero__trust"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {[
              <span
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <FaLock /> 100% Anonymous
              </span>,
              <span
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <FaCheckSquare /> Medically Verified
              </span>,

              <span
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <FaFreeCodeCamp size={16} /> Completely Free
              </span>,
              <span
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <FaMobileAlt /> Mobile Friendly
              </span>,
            ].map((t) => (
              <span key={t} className="hero__trust-badge">
                {t}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="hero__stat glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              <div className="hero__stat-value gradient-text">{stat.value}</div>
              <div className="hero__stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Feature cards */}
        <div className="hero__section-label">Choose where to start</div>
        <div className="hero__features">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              className="feature-card glass-card"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.6 + feat.delay,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, boxShadow: `0 20px 60px ${feat.glow}` }}
              onClick={() => navigate(feat.path)}
              style={{ cursor: "pointer" }}
            >
              {/* Top bar */}
              <div
                className="feature-card__bar"
                style={{ background: feat.gradient }}
              />

              <div className="feature-card__content">
                <div className="feature-card__header">
                  <motion.div
                    className="feature-card__icon"
                    style={{
                      background: feat.gradient,
                      boxShadow: `0 8px 24px ${feat.glow}`,
                    }}
                    whileHover={{ rotate: 8, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {feat.icon}
                  </motion.div>
                  <span className="feature-card__badge badge badge-primary">
                    {feat.badge}
                  </span>
                </div>

                <h3 className="feature-card__title">{feat.title}</h3>
                <p className="feature-card__desc">{feat.description}</p>

                <ul className="feature-card__highlights">
                  {feat.highlights.map((h) => (
                    <li key={h}>
                      <FiCheckCircle className="feature-card__check" />
                      {h}
                    </li>
                  ))}
                </ul>

                <motion.div
                  className="feature-card__cta"
                  style={{ background: feat.gradient }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore <FiArrowRight />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          padding: 120px 0 80px;
          overflow: hidden;
          background: var(--gradient-hero);
        }
        .hero__grid-pattern {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }
        .hero__header { text-align: center; max-width: 800px; margin: 0 auto 60px; }
        .hero__eyebrow {
          display: inline-block;
          background: rgba(14,165,233,0.1);
          border: 1px solid rgba(14,165,233,0.2);
          border-radius: 999px;
          padding: 8px 20px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #7dd3fc;
          margin-bottom: 24px;
          letter-spacing: 0.02em;
        }
        .hero__title {
          font-size: clamp(2.2rem, 5vw, 3.8rem);
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 24px;
          letter-spacing: -0.03em;
        }
        .hero__subtitle {
          font-size: 1.1rem;
          color: #94a3b8;
          max-width: 560px;
          margin: 0 auto 36px;
          line-height: 1.8;
        }
        .hero__actions {
          display: flex; align-items: center; justify-content: center;
          gap: 16px; flex-wrap: wrap; margin-bottom: 32px;
        }
        .hero__trust { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
        .hero__trust-badge {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 999px;
          padding: 6px 14px;
          font-size: 0.78rem;
          color: #94a3b8;
        }
        .hero__stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 60px;
        }
        .hero__stat {
          text-align: center;
          padding: 20px 16px;
        }
        .hero__stat-value {
          font-family: 'Outfit', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 4px;
        }
        .hero__stat-label { font-size: 0.8rem; color: #64748b; }
        .hero__section-label {
          text-align: center;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #64748b;
          margin-bottom: 24px;
        }
        .hero__features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .feature-card { overflow: hidden; }
        .feature-card__bar { height: 3px; margin: 0 -1px; border-radius: 0; }
        .feature-card__content { padding: 28px; }
        .feature-card__header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; }
        .feature-card__icon {
          width: 56px; height: 56px;
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          color: #fff;
          flex-shrink: 0;
        }
        .feature-card__badge { font-size: 0.7rem; }
        .feature-card__title { font-size: 1.1rem; font-weight: 700; margin-bottom: 10px; }
        .feature-card__desc { font-size: 0.875rem; color: #64748b; margin-bottom: 20px; line-height: 1.7; }
        .feature-card__highlights {
          list-style: none;
          display: flex; flex-direction: column; gap: 8px;
          margin-bottom: 24px;
        }
        .feature-card__highlights li {
          display: flex; align-items: center; gap: 8px;
          font-size: 0.82rem; color: #94a3b8;
        }
        .feature-card__check { color: #10b981; flex-shrink: 0; }
        .feature-card__cta {
          display: flex; align-items: center; justify-content: center; gap: 8px;
          padding: 12px;
          border-radius: 10px;
          color: #fff;
          font-weight: 600;
          font-size: 0.875rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        @media (max-width: 1024px) {
          .hero__features { grid-template-columns: 1fr; }
          .hero__stats { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .hero__stats { grid-template-columns: repeat(2, 1fr); }
          .hero { padding: 100px 0 60px; }
        }
      `}</style>
    </section>
  );
}
