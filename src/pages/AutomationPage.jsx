import { motion } from 'framer-motion';
import ChatInterface from '../components/chat/ChatInterface';
import { FiCpu, FiLock, FiZap, FiShield, FiMessageCircle } from 'react-icons/fi';

const features = [
  { icon: <FiLock />,         title: '100% Anonymous',         desc: 'No login, no tracking, no personal data stored.' },
  { icon: <FiZap />,          title: 'Instant Responses',       desc: 'Get educational answers to your health questions immediately.' },
  { icon: <FiShield />,       title: 'Medically Grounded',      desc: 'Responses are based on verified health information guidelines.' },
  { icon: <FiMessageCircle />,title: 'Session Chat History',    desc: 'Your chat persists during your session for context — then auto-clears.' },
];

export default function AutomationPage() {
  return (
    <div className="automation-page">
      {/* Hero */}
      <div className="automation-hero">
        <div className="orb orb-1" style={{ background: 'rgba(139,92,246,0.1)' }} />
        <div className="orb orb-2" style={{ background: 'rgba(236,72,153,0.08)' }} />
        <div className="container">
          <motion.div
            className="automation-hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
          >
            <div className="automation-hero__icon">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <FiCpu size={36} />
              </motion.div>
            </div>
            <span className="badge badge-accent" style={{ marginBottom: 16 }}>🤖 AI-Powered</span>
            <h1>AI Advice Assistant</h1>
            <p className="automation-hero__sub">
              Ask any question about HIV prevention, pregnancy prevention, or sexual health.
              Completely anonymous. Completely free. Available 24/7.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container automation-body">
        {/* Feature pills */}
        <motion.div
          className="automation-features"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="automation-feature glass-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              whileHover={{ y: -3 }}
            >
              <div className="automation-feature__icon">{f.icon}</div>
              <div>
                <div className="automation-feature__title">{f.title}</div>
                <div className="automation-feature__desc">{f.desc}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Chat */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <ChatInterface />
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          className="automation-disclaimer glass-card"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <p>
            ⚕️ <strong>Medical Disclaimer:</strong> This AI assistant provides educational
            information only and is not a substitute for professional medical advice.
            For medical concerns, please consult a qualified healthcare provider or visit
            your campus health centre.
          </p>
        </motion.div>
      </div>

      <style>{`
        .automation-page { min-height: 100vh; padding-top: 70px; }
        .automation-hero {
          position: relative;
          text-align: center;
          padding: 60px 0 40px;
          background: linear-gradient(180deg, rgba(139,92,246,0.06) 0%, transparent 100%);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          overflow: hidden;
        }
        .automation-hero__icon {
          width: 72px; height: 72px;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          border-radius: 20px;
          display: flex; align-items: center; justify-content: center;
          color: #fff;
          margin: 0 auto 20px;
          box-shadow: 0 0 40px rgba(139,92,246,0.35);
        }
        .automation-hero__sub { font-size: 1.05rem; color: #94a3b8; max-width: 520px; margin: 16px auto 0; }
        .automation-body { padding-top: 40px; padding-bottom: 80px; max-width: 860px; }
        .automation-features { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin-bottom: 28px; }
        .automation-feature {
          display: flex; align-items: flex-start; gap: 14px;
          padding: 16px 18px;
        }
        .automation-feature__icon {
          width: 38px; height: 38px; flex-shrink: 0;
          background: rgba(139,92,246,0.12);
          border: 1px solid rgba(139,92,246,0.25);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: #a78bfa;
        }
        .automation-feature__title { font-size: 0.875rem; font-weight: 700; color: #e2e8f0; margin-bottom: 2px; }
        .automation-feature__desc  { font-size: 0.78rem; color: #64748b; line-height: 1.5; }
        .automation-disclaimer {
          margin-top: 24px; padding: 16px 20px;
          background: rgba(245,158,11,0.05);
          border-color: rgba(245,158,11,0.15) !important;
        }
        .automation-disclaimer p { font-size: 0.82rem; color: #94a3b8; line-height: 1.6; }
        @media (max-width: 600px) { .automation-features { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
