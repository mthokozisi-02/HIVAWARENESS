import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiShield } from 'react-icons/fi';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/information', label: 'Information' },
  { path: '/automation', label: 'AI Assistant' },
  { path: '/distribution', label: 'Distribution' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="navbar__inner container">
          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <motion.div
              className="navbar__logo-icon"
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <FiShield />
            </motion.div>
            <span className="navbar__logo-text">
              HIV<span className="gradient-text">Aware</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.span
                      className="navbar__link-indicator"
                      layoutId="navIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <motion.button
            className="btn btn-primary btn-sm navbar__cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/information')}
          >
            Get Informed
          </motion.button>

          {/* Mobile burger */}
          <button
            className="navbar__burger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <FiX size={22} />
                </motion.span>
              ) : (
                <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <FiMenu size={22} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="mobile-menu__links">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    to={link.path}
                    className={`mobile-menu__link ${location.pathname === link.path ? 'mobile-menu__link--active' : ''}`}
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.button
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '16px' }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              onClick={() => { navigate('/information'); setMobileOpen(false); }}
            >
              Get Informed
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          padding: 16px 0;
          transition: all 0.3s ease;
        }
        .navbar--scrolled {
          background: rgba(10, 15, 30, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding: 10px 0;
          box-shadow: 0 4px 24px rgba(0,0,0,0.3);
        }
        .navbar__inner {
          display: flex;
          align-items: center;
          gap: 32px;
        }
        .navbar__logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          flex-shrink: 0;
        }
        .navbar__logo-icon {
          width: 38px; height: 38px;
          background: linear-gradient(135deg, #0ea5e9, #14b8a6);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: #fff;
          font-size: 18px;
        }
        .navbar__logo-text {
          font-family: 'Outfit', sans-serif;
          font-size: 1.3rem;
          font-weight: 800;
          color: #f1f5f9;
          letter-spacing: -0.02em;
        }
        .navbar__links {
          display: flex;
          list-style: none;
          gap: 4px;
          flex: 1;
          justify-content: center;
        }
        .navbar__link {
          position: relative;
          display: flex;
          align-items: center;
          flex-direction: column;
          padding: 8px 16px;
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          border-radius: 8px;
          transition: color 0.2s;
        }
        .navbar__link:hover { color: #f1f5f9; }
        .navbar__link--active { color: #f1f5f9; }
        .navbar__link-indicator {
          position: absolute;
          bottom: -2px;
          left: 50%; transform: translateX(-50%);
          width: 20px; height: 2px;
          background: linear-gradient(90deg, #0ea5e9, #14b8a6);
          border-radius: 999px;
        }
        .navbar__cta { flex-shrink: 0; }
        .navbar__burger {
          display: none;
          background: none;
          border: none;
          color: #f1f5f9;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
        }
        .mobile-menu {
          position: fixed;
          top: 68px; left: 16px; right: 16px;
          background: rgba(13, 21, 38, 0.97);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 16px;
          backdrop-filter: blur(20px);
          padding: 20px;
          z-index: 999;
          box-shadow: 0 16px 48px rgba(0,0,0,0.6);
        }
        .mobile-menu__links { list-style: none; display: flex; flex-direction: column; gap: 4px; }
        .mobile-menu__link {
          display: block;
          padding: 12px 16px;
          color: #94a3b8;
          text-decoration: none;
          font-weight: 500;
          border-radius: 10px;
          transition: all 0.2s;
        }
        .mobile-menu__link:hover { color: #f1f5f9; background: rgba(255,255,255,0.06); }
        .mobile-menu__link--active { color: #0ea5e9; background: rgba(14,165,233,0.1); }
        @media (max-width: 768px) {
          .navbar__links, .navbar__cta { display: none; }
          .navbar__burger { display: flex; }
        }
      `}</style>
    </>
  );
}
