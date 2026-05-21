import { motion } from 'framer-motion';
import { FiPackage, FiClock, FiBell, FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const commodities = [
  { icon: '🛡️', name: 'Male Condoms',         desc: 'Free condoms from campus & partner clinics', available: true  },
  { icon: '👩', name: 'Female Condoms',         desc: 'Available at selected health centres',       available: true  },
  { icon: '💊', name: 'PrEP (Daily Pill)',       desc: 'Prescription required — get referred',       available: true  },
  { icon: '⚡', name: 'Emergency Contraception', desc: 'Available OTC at partner pharmacies',         available: true  },
  { icon: '🔵', name: 'Birth Control Pills',     desc: 'Via prescription from campus clinic',        available: false },
  { icon: '💉', name: 'Contraceptive Injection', desc: 'Available at health centres near you',       available: false },
];

const steps = [
  { step: '01', title: 'Browse Commodities',    desc: 'View available prevention commodities and where to access them.' },
  { step: '02', title: 'Request Anonymously',   desc: 'Submit an anonymous request for your preferred commodity.' },
  { step: '03', title: 'Receive Confirmation',  desc: 'Get a session-based confirmation code — no personal data stored.' },
  { step: '04', title: 'Collect at Partner Site', desc: 'Pick up from the nearest participating campus or clinic.' },
];

export default function DistributionPage() {
  const navigate = useNavigate();

  return (
    <div className="distribution-page">
      {/* Hero */}
      <div className="dist-hero">
        <div className="orb orb-1" style={{ background: 'rgba(245,158,11,0.08)' }} />
        <div className="container">
          <motion.div
            className="dist-hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="dist-hero__icon">
              <FiPackage size={36} />
            </div>
            <span className="badge badge-amber" style={{ marginBottom: 16 }}>📦 Distribution System</span>
            <h1>Commodity Distribution & Request</h1>
            <p className="dist-hero__sub">
              Anonymously request access to HIV & pregnancy prevention commodities.
              This feature is coming soon — we are onboarding partner facilities.
            </p>

            <div className="dist-coming-soon">
              <FiClock size={18} />
              <span>Feature launching soon — register your interest below</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container dist-body">
        {/* How it will work */}
        <motion.div
          className="dist-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="section-header" style={{ textAlign:'left' }}>
            <span className="eyebrow">⚙️ How It Works</span>
            <h2 style={{ marginTop: 12 }}>Simple, Anonymous Process</h2>
          </div>
          <div className="dist-steps">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                className="dist-step glass-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <div className="dist-step__num gradient-text">{s.step}</div>
                <div>
                  <div className="dist-step__title">{s.title}</div>
                  <div className="dist-step__desc">{s.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Commodities preview */}
        <motion.div
          className="dist-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="section-header" style={{ textAlign:'left' }}>
            <span className="eyebrow">📋 Available Commodities</span>
            <h2 style={{ marginTop: 12 }}>What You Can Request</h2>
          </div>
          <div className="dist-commodities">
            {commodities.map((c, i) => (
              <motion.div
                key={c.name}
                className={`dist-commodity glass-card ${!c.available ? 'dist-commodity--unavailable' : ''}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                whileHover={c.available ? { y: -3 } : {}}
              >
                <div className="dist-commodity__icon">{c.icon}</div>
                <div className="dist-commodity__info">
                  <div className="dist-commodity__name">{c.name}</div>
                  <div className="dist-commodity__desc">{c.desc}</div>
                </div>
                <div className={`dist-commodity__status ${c.available ? 'status--available' : 'status--soon'}`}>
                  {c.available ? <><FiCheckCircle size={12} /> Available</> : <><FiClock size={12} /> Soon</>}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Notify me */}
        <motion.div
          className="dist-notify glass-card"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
        >
          <div className="dist-notify__icon"><FiBell /></div>
          <div>
            <h3>Be the First to Know</h3>
            <p>The distribution system is currently being rolled out with campus partners. In the meantime, visit our services directory to find the nearest point for collecting commodities.</p>
          </div>
          <motion.button
            className="btn btn-primary"
            onClick={() => navigate('/information')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Find Services Now <FiArrowRight />
          </motion.button>
        </motion.div>
      </div>

      <style>{`
        .distribution-page { min-height: 100vh; padding-top: 70px; }
        .dist-hero {
          position: relative; text-align: center;
          padding: 60px 0 40px; overflow: hidden;
          background: linear-gradient(180deg, rgba(245,158,11,0.05) 0%, transparent 100%);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .dist-hero__icon {
          width: 72px; height: 72px;
          background: linear-gradient(135deg, #f59e0b, #10b981);
          border-radius: 20px;
          display: flex; align-items: center; justify-content: center;
          color: #fff; margin: 0 auto 20px;
          box-shadow: 0 0 40px rgba(245,158,11,0.3);
        }
        .dist-hero__sub { font-size: 1.05rem; color: #94a3b8; max-width: 540px; margin: 16px auto 24px; }
        .dist-coming-soon {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(245,158,11,0.1); border: 1px solid rgba(245,158,11,0.25);
          border-radius: 999px; padding: 10px 20px;
          color: #fbbf24; font-size: 0.875rem; font-weight: 600;
        }
        .dist-body { padding-top: 48px; padding-bottom: 80px; }
        .dist-section { margin-bottom: 52px; }
        .dist-steps { display: flex; flex-direction: column; gap: 14px; margin-top: 24px; }
        .dist-step {
          display: flex; align-items: flex-start; gap: 20px;
          padding: 20px 24px;
        }
        .dist-step__num {
          font-family: 'Outfit', sans-serif;
          font-size: 1.8rem; font-weight: 900; flex-shrink: 0; line-height: 1;
        }
        .dist-step__title { font-size: 0.95rem; font-weight: 700; color: #e2e8f0; margin-bottom: 4px; }
        .dist-step__desc  { font-size: 0.82rem; color: #64748b; }
        .dist-commodities { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 14px; margin-top: 24px; }
        .dist-commodity { display: flex; align-items: center; gap: 14px; padding: 16px 18px; }
        .dist-commodity--unavailable { opacity: 0.55; }
        .dist-commodity__icon { font-size: 1.5rem; flex-shrink: 0; }
        .dist-commodity__name { font-size: 0.875rem; font-weight: 700; color: #e2e8f0; margin-bottom: 2px; }
        .dist-commodity__desc { font-size: 0.78rem; color: #64748b; }
        .dist-commodity__status {
          margin-left: auto; display: flex; align-items: center; gap: 4px;
          font-size: 0.72rem; font-weight: 700; flex-shrink: 0;
          padding: 4px 10px; border-radius: 999px;
        }
        .status--available { background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.2); color: #34d399; }
        .status--soon      { background: rgba(245,158,11,0.1); border: 1px solid rgba(245,158,11,0.2); color: #fbbf24; }
        .dist-notify {
          display: flex; align-items: center; gap: 20px; flex-wrap: wrap;
          padding: 28px 32px;
          background: linear-gradient(135deg, rgba(14,165,233,0.05), rgba(20,184,166,0.05));
          border-color: rgba(14,165,233,0.15) !important;
        }
        .dist-notify__icon {
          width: 50px; height: 50px; flex-shrink: 0;
          background: rgba(14,165,233,0.12);
          border-radius: 14px; display: flex; align-items: center; justify-content: center;
          color: #7dd3fc; font-size: 1.3rem;
        }
        .dist-notify div { flex: 1; min-width: 200px; }
        .dist-notify h3 { font-size: 1rem; margin-bottom: 6px; }
        .dist-notify p { font-size: 0.82rem; color: #64748b; }
        @media (max-width: 600px) {
          .dist-commodities { grid-template-columns: 1fr; }
          .dist-notify { flex-direction: column; }
        }
      `}</style>
    </div>
  );
}
