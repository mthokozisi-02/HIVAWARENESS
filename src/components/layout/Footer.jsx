import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { IoLockClosed } from "react-icons/io5";
import { FaFreeCodeCamp } from "react-icons/fa";
import {
  FiShield,
  FiHeart,
  FiMail,
  FiPhone,
  FiMapPin,
  FiExternalLink,
  FiCheckSquare,
} from "react-icons/fi";

const footerLinks = {
  platform: [
    { label: "Information System", path: "/information" },
    { label: "AI Assistant", path: "/automation" },
    { label: "Distribution", path: "/distribution" },
  ],
  resources: [
    { label: "HIV Prevention", path: "/information?filter=prep" },
    {
      label: "Pregnancy Prevention",
      path: "/information?filter=birth-control",
    },
    { label: "Services Directory", path: "/information#services" },
    { label: "Myths vs Facts", path: "/information#myths" },
  ],
  support: [
    { label: "AIDS Helpline: 0800 012 322", href: "tel:0800012322" },
    { label: "Love Life: 0800 121 900", href: "tel:0800121900" },
    { label: "Campus Health Centre", path: "/information#services" },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__glow" />
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <div className="footer__logo-icon">
                <FiShield />
              </div>
              <span>
                HIV<span className="gradient-text">Aware</span>
              </span>
            </Link>
            <p className="footer__tagline">
              Empowering youth with reliable, anonymous, and accessible HIV &
              pregnancy prevention information.
            </p>
            <div className="footer__badges">
              <span className="badge badge-primary">
                <IoLockClosed /> Anonymous
              </span>
              <span className="badge badge-teal">
                <FiCheckSquare /> Verified Info
              </span>
              <span className="badge badge-emerald">
                <FaFreeCodeCamp size={16} /> Free Access
              </span>
            </div>
            <div className="footer__emergency">
              <p className="footer__emergency-title"> Emergency Helplines</p>
              <a href="tel:0800012322" className="footer__helpline">
                AIDS Helpline: 0800 012 322
              </a>
              <a href="tel:0800121900" className="footer__helpline">
                Love Life: 0800 121 900
              </a>
            </div>
          </div>

          {/* Links columns */}
          <div className="footer__links-col">
            <h4 className="footer__col-title">Platform</h4>
            <ul>
              {footerLinks.platform.map((l) => (
                <li key={l.label}>
                  <Link to={l.path} className="footer__link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__links-col">
            <h4 className="footer__col-title">Resources</h4>
            <ul>
              {footerLinks.resources.map((l) => (
                <li key={l.label}>
                  <Link to={l.path} className="footer__link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__links-col">
            <h4 className="footer__col-title">Get Help</h4>
            <ul>
              {footerLinks.support.map((l) => (
                <li key={l.label}>
                  {l.href ? (
                    <a
                      href={l.href}
                      className="footer__link footer__link--phone"
                    >
                      {l.label}
                    </a>
                  ) : (
                    <Link to={l.path} className="footer__link">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} HIVAware. Built for youth, by youth. All information is for
            educational purposes only.
          </p>
          <div className="footer__bottom-right">
            <span className="footer__privacy">
              <IoLockClosed /> No data stored — your privacy matters
            </span>
            <motion.span
              className="footer__heart"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            >
              Made with{" "}
              <FiHeart style={{ color: "#ec4899", display: "inline" }} /> for
              student health
            </motion.span>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          position: relative;
          background: #060c1a;
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: 64px 0 0;
          margin-top: 80px;
          overflow: hidden;
        }
        .footer__glow {
          position: absolute;
          top: -150px; left: 50%;
          transform: translateX(-50%);
          width: 600px; height: 300px;
          background: radial-gradient(ellipse, rgba(14,165,233,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .footer__grid {
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1fr;
          gap: 48px;
          padding-bottom: 48px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        .footer__logo {
          display: flex; align-items: center; gap: 10px;
          text-decoration: none;
          font-family: 'Outfit', sans-serif;
          font-size: 1.3rem;
          font-weight: 800;
          color: #f1f5f9;
          margin-bottom: 16px;
        }
        .footer__logo-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, #0ea5e9, #14b8a6);
          border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-size: 16px;
        }
        .footer__tagline {
          color: #64748b;
          font-size: 0.875rem;
          line-height: 1.7;
          margin-bottom: 16px;
        }
        .footer__badges {
          display: flex; flex-wrap: wrap; gap: 8px;
          margin-bottom: 24px;
        }
        .footer__emergency {
          background: rgba(239,68,68,0.06);
          border: 1px solid rgba(239,68,68,0.15);
          border-radius: 12px;
          padding: 14px 16px;
        }
        .footer__emergency-title {
          font-size: 0.8rem;
          font-weight: 700;
          color: #f87171;
          margin-bottom: 6px;
        }
        .footer__helpline {
          display: block;
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.82rem;
          transition: color 0.2s;
        }
        .footer__helpline:hover { color: #0ea5e9; }
        .footer__col-title {
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #94a3b8;
          margin-bottom: 16px;
        }
        .footer__links-col ul { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .footer__link {
          color: #64748b;
          text-decoration: none;
          font-size: 0.875rem;
          transition: color 0.2s;
        }
        .footer__link:hover { color: #0ea5e9; }
        .footer__link--phone { color: #94a3b8; }
        .footer__bottom {
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 0;
          gap: 16px;
          flex-wrap: wrap;
        }
        .footer__copy { color: #475569; font-size: 0.8rem; }
        .footer__bottom-right { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
        .footer__privacy { color: #475569; font-size: 0.8rem; }
        .footer__heart { color: #64748b; font-size: 0.8rem; display: flex; align-items: center; gap: 4px; }
        @media (max-width: 1024px) {
          .footer__grid { grid-template-columns: 1fr 1fr; }
          .footer__brand { grid-column: 1 / -1; }
        }
        @media (max-width: 600px) {
          .footer__grid { grid-template-columns: 1fr; }
          .footer__bottom { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </footer>
  );
}
