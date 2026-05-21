import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiChevronDown,
  FiChevronUp,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

export default function InfoCard({ data, index = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState("how-to");

  const tabs = [
    { id: "how-to", label: "How to Use" },
    { id: "effects", label: "Side Effects" },
    { id: "myths", label: "Myths & Facts" },
  ];

  return (
    <motion.div
      className="info-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      layout
    >
      {/* Colored top accent */}
      <div className="info-card__accent" style={{ background: data.color }} />

      <div className="info-card__body">
        {/* Header */}
        <div className="info-card__header">
          <div
            className="info-card__icon-wrap"
            style={{
              background: `${data.color}22`,
              border: `1px solid ${data.color}44`,
            }}
          >
            <span
              className="info-card__icon"
              style={{ color: `${data.color}` }}
            >
              <data.icon />
            </span>
          </div>
          <div className="info-card__meta">
            <h3 className="info-card__title">{data.title}</h3>
            <p className="info-card__subtitle">{data.subtitle}</p>
          </div>
        </div>

        {/* Effectiveness bar */}
        <div className="info-card__effectiveness">
          <span className="info-card__eff-label">Effectiveness</span>
          <div className="effectiveness-bar-wrap">
            <div className="effectiveness-bar-track">
              <motion.div
                className="effectiveness-bar-fill"
                style={{ background: data.color }}
                initial={{ width: 0 }}
                animate={{ width: `${data.effectiveness}%` }}
                transition={{
                  delay: index * 0.08 + 0.4,
                  duration: 1.2,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
              />
            </div>
            <span className="effectiveness-label" style={{ color: data.color }}>
              {data.effectiveness}%
            </span>
          </div>
        </div>

        {/* Tags */}
        <div className="info-card__tags">
          {data.tags?.map((tag) => (
            <span
              key={tag}
              className="badge badge-primary"
              style={{ fontSize: "0.7rem" }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="info-card__desc">{data.description}</p>

        {/* Expand toggle */}
        <motion.button
          className="info-card__toggle"
          onClick={() => setExpanded((v) => !v)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{ borderColor: `${data.color}44`, color: data.color }}
        >
          {expanded ? "Show Less" : "Learn More"}
          {expanded ? <FiChevronUp /> : <FiChevronDown />}
        </motion.button>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              className="info-card__expanded"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Tabs */}
              <div className="info-card__tabs">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`info-card__tab ${activeTab === tab.id ? "info-card__tab--active" : ""}`}
                    onClick={() => setActiveTab(tab.id)}
                    style={
                      activeTab === tab.id
                        ? { color: data.color, borderBottomColor: data.color }
                        : {}
                    }
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {activeTab === "how-to" && (
                  <motion.div
                    key="how-to"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ol className="info-card__steps">
                      {data.howToUse?.map((step, i) => (
                        <li key={i} className="info-card__step">
                          <span
                            className="info-card__step-num"
                            style={{
                              background: `${data.color}22`,
                              color: data.color,
                            }}
                          >
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                )}

                {activeTab === "effects" && (
                  <motion.div
                    key="effects"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <ul className="info-card__effects">
                      {data.sideEffects?.map((effect, i) => (
                        <li key={i} className="info-card__effect">
                          <FiAlertCircle
                            style={{ color: "#f59e0b", flexShrink: 0 }}
                          />
                          <span>{effect}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="info-card__disclaimer">
                      ⚕️ Consult a healthcare provider before starting any
                      prevention method.
                    </p>
                  </motion.div>
                )}

                {activeTab === "myths" && (
                  <motion.div
                    key="myths"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    {data.myths?.map((item, i) => (
                      <div key={i} className="info-card__myth-block">
                        <div className="info-card__myth">
                          <span className="info-card__myth-label myth">
                            MYTH
                          </span>
                          <p>{item.myth}</p>
                        </div>
                        <div className="info-card__fact">
                          <span className="info-card__myth-label fact">
                            FACT
                          </span>
                          <p>
                            <FiCheckCircle
                              style={{
                                color: "#10b981",
                                flexShrink: 0,
                                display: "inline",
                                marginRight: 6,
                              }}
                            />
                            {item.fact}
                          </p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .info-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        .info-card:hover { border-color: rgba(255,255,255,0.14); box-shadow: 0 8px 32px rgba(0,0,0,0.4); }
        .info-card__accent { height: 4px; }
        .info-card__body { padding: 24px; }
        .info-card__header { display: flex; align-items: flex-start; gap: 16px; margin-bottom: 20px; }
        .info-card__icon-wrap {
          width: 56px; height: 56px; flex-shrink: 0;
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
        }
        .info-card__icon { font-size: 1.6rem; }
        .info-card__title { font-size: 1.05rem; font-weight: 700; margin-bottom: 4px; }
        .info-card__subtitle { font-size: 0.8rem; color: #64748b; }
        .info-card__effectiveness { margin-bottom: 14px; }
        .info-card__eff-label { font-size: 0.75rem; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 6px; display: block; }
        .info-card__tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
        .info-card__desc { font-size: 0.875rem; color: #94a3b8; line-height: 1.7; margin-bottom: 16px; }
        .info-card__toggle {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 8px 18px;
          border-radius: 999px;
          border: 1px solid;
          background: transparent;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
        }
        .info-card__toggle:hover { background: rgba(255,255,255,0.05); }
        .info-card__expanded { overflow: hidden; }
        .info-card__tabs {
          display: flex; border-bottom: 1px solid rgba(255,255,255,0.08);
          margin: 20px 0 16px; gap: 0;
        }
        .info-card__tab {
          padding: 8px 16px;
          font-size: 0.82rem; font-weight: 600;
          color: #64748b;
          background: none; border: none;
          border-bottom: 2px solid transparent;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
          margin-bottom: -1px;
        }
        .info-card__tab:hover { color: #e2e8f0; }
        .info-card__tab--active { color: #0ea5e9; }
        .info-card__steps { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .info-card__step { display: flex; align-items: flex-start; gap: 10px; font-size: 0.875rem; color: #94a3b8; }
        .info-card__step-num {
          min-width: 22px; height: 22px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.72rem; font-weight: 700; flex-shrink: 0;
        }
        .info-card__effects { list-style: none; display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
        .info-card__effect { display: flex; align-items: center; gap: 8px; font-size: 0.875rem; color: #94a3b8; }
        .info-card__disclaimer {
          font-size: 0.78rem; color: #475569;
          background: rgba(245,158,11,0.08);
          border: 1px solid rgba(245,158,11,0.15);
          border-radius: 8px; padding: 10px 14px;
        }
        .info-card__myth-block { margin-bottom: 14px; }
        .info-card__myth {
          background: rgba(239,68,68,0.06); border: 1px solid rgba(239,68,68,0.15);
          border-radius: 10px 10px 0 0; padding: 12px 14px;
        }
        .info-card__fact {
          background: rgba(16,185,129,0.06); border: 1px solid rgba(16,185,129,0.15);
          border-top: none; border-radius: 0 0 10px 10px; padding: 12px 14px;
        }
        .info-card__myth p, .info-card__fact p { font-size: 0.85rem; color: #94a3b8; margin-top: 4px; }
        .info-card__myth-label {
          font-size: 0.68rem; font-weight: 800; letter-spacing: 0.1em;
          padding: 2px 8px; border-radius: 4px; display: inline-block; margin-bottom: 4px;
        }
        .info-card__myth-label.myth { background: rgba(239,68,68,0.2); color: #f87171; }
        .info-card__myth-label.fact { background: rgba(16,185,129,0.2); color: #34d399; }
      `}</style>
    </motion.div>
  );
}
