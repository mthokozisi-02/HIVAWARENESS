import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiBookOpen,
  FiMessageCircle,
  FiMapPin,
  FiStar,
  FiLayers,
} from "react-icons/fi";
import PreventionFilter from "../components/information/PreventionFilter";
import InfoCard from "../components/information/InfoCard";
import ChatInterface from "../components/chat/ChatInterface";
import ServicesDirectory from "../components/services/ServicesDirectory";
import TestimonialsSection from "../components/testimonials/TestimonialsSection";
import { usePreventionFilter } from "../hooks/usePreventionFilter";
import { getAllPreventionInfo } from "../api/informationApi";

const SECTION_TABS = [
  { id: "info", label: "Information", icon: <FiBookOpen size={16} /> },
  { id: "chat", label: "AI Assistant", icon: <FiMessageCircle size={16} /> },
  { id: "services", label: "Nearby Services", icon: <FiMapPin size={16} /> },
  { id: "testimonials", label: "Testimonials", icon: <FiStar size={16} /> },
];

export default function InformationPage() {
  const [apiData, setApiData] = useState(null);
  const [loadingData, setLoadingData] = useState(true);
  const [activeSection, setActiveSection] = useState("info");

  const { activeFilter, filteredData, handleFilterChange } =
    usePreventionFilter(apiData);

  useEffect(() => {
    getAllPreventionInfo().then((data) => {
      setApiData(data);
      setLoadingData(false);
    });
  }, []);

  return (
    <div className="info-page">
      {/* Page hero */}
      <div className="info-page__hero">
        <div className="orb orb-1" style={{ opacity: 0.5 }} />
        <div className="container">
          <motion.div
            className="info-page__hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-header">
              <span className="eyebrow">
                <FiLayers size={16} /> Information System
              </span>
              <h1>HIV & Pregnancy Prevention Hub</h1>
              <p>
                Comprehensive, youth-friendly educational content. Select a
                category to filter information tailored to your needs — all
                anonymous, all free.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Section tabs */}
      <div className="info-page__tabs-bar">
        <div className="container">
          <div className="info-page__tabs">
            {SECTION_TABS.map((tab) => (
              <motion.button
                key={tab.id}
                className={`info-tab ${activeSection === tab.id ? "info-tab--active" : ""}`}
                onClick={() => setActiveSection(tab.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                {tab.icon} {tab.label}
                {activeSection === tab.id && (
                  <motion.span
                    className="info-tab__indicator"
                    layoutId="infoTabIndicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container info-page__content">
        <AnimatePresence mode="wait">
          {/* ── INFORMATION TAB ── */}
          {activeSection === "info" && (
            <motion.div
              key="info"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <PreventionFilter
                activeFilter={activeFilter}
                onFilterChange={handleFilterChange}
              />

              {loadingData ? (
                <div className="loading-wrapper">
                  <div className="spinner" />
                  <span>Loading prevention information...</span>
                </div>
              ) : filteredData.length === 0 ? (
                <div className="info-empty">
                  <div style={{ fontSize: "3rem", marginBottom: 12 }}>🔍</div>
                  <h3>No information found for this filter</h3>
                  <p>Try selecting a different prevention method</p>
                </div>
              ) : (
                <div className="info-cards-grid">
                  <AnimatePresence>
                    {filteredData.map((item, i) => (
                      <InfoCard key={item.id} data={item} index={i} />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          )}

          {/* ── CHAT TAB ── */}
          {activeSection === "chat" && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="chat-page-layout">
                <div className="chat-page-layout__main">
                  <div
                    className="section-header"
                    style={{ textAlign: "left", marginBottom: 24 }}
                  >
                    <h2 style={{ marginTop: 12 }}>Ask Anything, Anonymously</h2>
                    <p style={{ marginLeft: 2 }}>
                      Get instant, educational answers on HIV prevention,
                      contraception, and sexual health. No account needed — your
                      privacy is fully protected.
                    </p>
                  </div>
                  <ChatInterface />
                </div>
                <div className="chat-page-layout__sidebar">
                  <div className="chat-sidebar-card glass-card">
                    <h4>How to Use</h4>
                    <ul>
                      {[
                        "Type any question in the chat box",
                        "Use quick suggestions for common topics",
                        "Chat history saves during your session",
                        "All conversations are completely anonymous",
                        "For emergencies, call the helplines below",
                      ].map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="chat-sidebar-card glass-card chat-sidebar-card--emergency">
                    <h4>Helplines</h4>
                    <a href="tel:0800012322">
                      AIDS Helpline: <strong>0800 012 322</strong>
                    </a>
                    <a href="tel:0800121900">
                      Love Life: <strong>0800 121 900</strong>
                    </a>
                    <a href="tel:0800029999">
                      SADAG: <strong>0800 029 999</strong>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── SERVICES TAB ── */}
          {activeSection === "services" && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div
                className="section-header"
                style={{ textAlign: "left", marginBottom: 32 }}
              >
                <h2 style={{ marginTop: 12 }}>Find Nearby Health Services</h2>
                <p style={{ marginLeft: 2 }}>
                  Locate clinics, counselling centres, testing facilities, and
                  pharmacies near your campus. All services verified for
                  youth-friendliness.
                </p>
              </div>
              <ServicesDirectory />
            </motion.div>
          )}

          {/* ── TESTIMONIALS TAB ── */}
          {activeSection === "testimonials" && (
            <motion.div
              key="testimonials"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div
                className="section-header"
                style={{ textAlign: "left", marginBottom: 32 }}
              >
                <h2 style={{ marginTop: 12 }}>Student Testimonials</h2>
                <p style={{ marginLeft: 2 }}>
                  Real experiences from students like you. Share your own story
                  anonymously and help others know this platform is safe to use.
                </p>
              </div>
              <TestimonialsSection />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        .info-page { min-height: 100vh; padding-top: 70px; }
        .info-page__hero {
          position: relative;
          padding: 60px 0 40px;
          overflow: hidden;
          background: linear-gradient(180deg, rgba(14,165,233,0.05) 0%, transparent 100%);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .info-page__tabs-bar {
          position: sticky; top: 70px; z-index: 100;
          background: rgba(10,15,30,0.9);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding: 0;
        }
        .info-page__tabs {
          display: flex; gap: 0; overflow-x: auto;
          scrollbar-width: none;
        }
        .info-page__tabs::-webkit-scrollbar { display: none; }
        .info-tab {
          position: relative;
          display: flex; align-items: center; gap: 8px;
          padding: 16px 24px;
          background: none; border: none;
          color: #64748b;
          font-size: 0.875rem; font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          font-family: 'Inter', sans-serif;
          transition: color 0.2s;
          border-bottom: 2px solid transparent;
          margin-bottom: -1px;
        }
        .info-tab:hover { color: #94a3b8; }
        .info-tab--active { color: #f1f5f9; }
        .info-tab__indicator {
          position: absolute; bottom: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, #0ea5e9, #14b8a6);
          border-radius: 999px;
        }
        .info-page__content { padding-top: 40px; padding-bottom: 80px; }
        .info-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 20px;
        }
        .info-empty { text-align: center; padding: 60px 20px; color: #64748b; }
        .info-empty h3 { color: #94a3b8; margin-bottom: 8px; }
        .chat-page-layout { display: grid; grid-template-columns: 1fr 300px; gap: 24px; }
        .chat-sidebar-card { padding: 20px; }
        .chat-sidebar-card h4 { font-size: 0.9rem; font-weight: 700; margin-bottom: 14px; }
        .chat-sidebar-card ul { list-style: none; display: flex; flex-direction: column; gap: 8px; }
        .chat-sidebar-card ul li { font-size: 0.8rem; color: #94a3b8; padding-left: 14px; position: relative; }
        .chat-sidebar-card ul li::before { content:'•'; position: absolute; left: 0; color: #0ea5e9; }
        .chat-sidebar-card--emergency { background: rgba(239,68,68,0.05); border-color: rgba(239,68,68,0.15); margin-top: 16px; }
        .chat-sidebar-card--emergency h4 { color: #f87171; }
        .chat-sidebar-card a { display: block; font-size: 0.82rem; color: #94a3b8; text-decoration: none; margin-bottom: 6px; transition: color 0.2s; }
        .chat-sidebar-card a:hover { color: #0ea5e9; }
        @media (max-width: 1024px) {
          .chat-page-layout { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .info-cards-grid { grid-template-columns: 1fr; }
          .info-tab { padding: 14px 16px; font-size: 0.8rem; }
        }
      `}</style>
    </div>
  );
}
