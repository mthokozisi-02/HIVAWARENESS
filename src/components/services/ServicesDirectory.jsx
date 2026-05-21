import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMapPin,
  FiPhone,
  FiClock,
  FiStar,
  FiSearch,
  FiFilter,
} from "react-icons/fi";
import {
  getAllServices,
  getServicesByType,
  searchServices,
} from "../../api/servicesApi";

const SERVICE_TYPES = [
  { value: "all", label: "All Services", icon: "🏥" },
  { value: "clinic", label: "Clinics", icon: "🏨" },
  { value: "counseling", label: "Counselling", icon: "💬" },
  { value: "testing", label: "Testing", icon: "🧪" },
  { value: "pharmacy", label: "Pharmacy", icon: "💊" },
];

const TYPE_COLORS = {
  clinic: {
    bg: "rgba(14,165,233,0.1)",
    border: "rgba(14,165,233,0.25)",
    text: "#38bdf8",
  },
  counseling: {
    bg: "rgba(139,92,246,0.1)",
    border: "rgba(139,92,246,0.25)",
    text: "#a78bfa",
  },
  testing: {
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.25)",
    text: "#34d399",
  },
  pharmacy: {
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.25)",
    text: "#fbbf24",
  },
};

function StarRating({ rating }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`star ${n <= Math.round(rating) ? "star-filled" : "star-empty"}`}
        >
          ★
        </span>
      ))}
      <span style={{ fontSize: "0.75rem", color: "#64748b", marginLeft: 4 }}>
        {rating}
      </span>
    </div>
  );
}

function ServiceCard({ service, index }) {
  const colors = TYPE_COLORS[service.type] || TYPE_COLORS.clinic;
  return (
    <motion.div
      className="service-card glass-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.45 }}
      whileHover={{ y: -4 }}
      layout
    >
      <div className="service-card__header">
        <div>
          <div className="service-card__badges">
            <span
              className="service-badge"
              style={{
                background: colors.bg,
                border: `1px solid ${colors.border}`,
                color: colors.text,
              }}
            >
              {" "}
              {service.type}
            </span>
            {service.isYouthFriendly && (
              <span className="service-badge service-badge--youth">
                Youth Friendly
              </span>
            )}
            {service.isFree && (
              <span className="service-badge service-badge--free">Free</span>
            )}
          </div>
          <h4 className="service-card__name">{service.name}</h4>
        </div>
        <div className="service-card__distance">
          <FiMapPin size={12} />
          {service.distance}
        </div>
      </div>

      <div className="service-card__info">
        <div className="service-info-row">
          <FiMapPin size={13} style={{ color: "#64748b", flexShrink: 0 }} />
          <span>{service.address}</span>
        </div>
        <div className="service-info-row">
          <FiPhone size={13} style={{ color: "#64748b", flexShrink: 0 }} />
          <a href={`tel:${service.phone}`} className="service-phone">
            {service.phone}
          </a>
        </div>
        <div className="service-info-row">
          <FiClock size={13} style={{ color: "#64748b", flexShrink: 0 }} />
          <span>{service.hours}</span>
        </div>
      </div>

      <div className="service-card__services">
        {service.services.map((s) => (
          <span key={s} className="service-tag">
            {s}
          </span>
        ))}
      </div>

      <div className="service-card__footer">
        <StarRating rating={service.rating} />
        <a
          href={`tel:${service.phone}`}
          className="btn btn-primary btn-sm service-call-btn"
        >
          <FiPhone size={13} /> Call Now
        </a>
      </div>
    </motion.div>
  );
}

export default function ServicesDirectory() {
  const [services, setServices] = useState([]);
  const [activeType, setActiveType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getAllServices().then((data) => {
      setServices(data);
      setLoading(false);
    });
  }, []);

  const handleTypeFilter = async (type) => {
    setActiveType(type);
    setLoading(true);
    const data = await getServicesByType(type);
    setServices(data);
    setLoading(false);
  };

  const handleSearch = async (q) => {
    setSearchQuery(q);
    if (!q.trim()) {
      handleTypeFilter(activeType);
      return;
    }
    setLoading(true);
    const data = await searchServices(q);
    setServices(data);
    setLoading(false);
  };

  return (
    <div className="services-directory" id="services">
      {/* Search */}
      <div className="services-search-row">
        <div className="services-search">
          <FiSearch className="services-search__icon" size={16} />
          <input
            className="input services-search__input"
            placeholder="Search services, clinics, testing centres..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
        <div className="services-type-filters">
          {SERVICE_TYPES.map((t) => (
            <motion.button
              key={t.value}
              className={`service-type-btn ${activeType === t.value ? "service-type-btn--active" : ""}`}
              onClick={() => handleTypeFilter(t.value)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              {t.icon} {t.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="services-count">
        {loading
          ? "Finding services..."
          : `${services.length} service${services.length !== 1 ? "s" : ""} found`}
      </div>

      {/* Cards grid */}
      {loading ? (
        <div className="loading-wrapper">
          <div className="spinner" />
          <span>Finding nearby services...</span>
        </div>
      ) : services.length === 0 ? (
        <div className="services-empty">
          <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🔍</div>
          <h4>No services found</h4>
          <p>Try a different search term or filter</p>
        </div>
      ) : (
        <motion.div className="services-grid" layout>
          <AnimatePresence>
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <style>{`
        .services-search-row { display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px; }
        .services-search { position: relative; }
        .services-search__icon {
          position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
          color: #64748b; pointer-events: none;
        }
        .services-search__input { padding-left: 40px !important; border-radius: 12px !important; }
        .services-type-filters { display: flex; flex-wrap: wrap; gap: 8px; }
        .service-type-btn {
          padding: 7px 16px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          color: #64748b;
          font-size: 0.8rem; font-weight: 500;
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
        }
        .service-type-btn:hover { color: #e2e8f0; border-color: rgba(255,255,255,0.15); }
        .service-type-btn--active {
          background: rgba(14,165,233,0.12);
          border-color: rgba(14,165,233,0.4);
          color: #7dd3fc; font-weight: 600;
        }
        .services-count { font-size: 0.8rem; color: #475569; margin-bottom: 20px; }
        .services-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
        .service-card { padding: 20px; }
        .service-card__header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 14px; }
        .service-card__badges { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
        .service-badge {
          font-size: 0.7rem; font-weight: 600;
          padding: 3px 10px; border-radius: 999px;
        }
        .service-badge--youth { background: rgba(139,92,246,0.1); border: 1px solid rgba(139,92,246,0.25); color: #a78bfa; }
        .service-badge--free  { background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.25); color: #34d399; }
        .service-card__name { font-size: 0.95rem; font-weight: 700; color: #f1f5f9; }
        .service-card__distance { font-size: 0.75rem; color: #64748b; display: flex; align-items: center; gap: 4px; white-space: nowrap; }
        .service-card__info { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
        .service-info-row { display: flex; align-items: center; gap: 8px; font-size: 0.8rem; color: #94a3b8; }
        .service-phone { color: #7dd3fc; text-decoration: none; }
        .service-phone:hover { text-decoration: underline; }
        .service-card__services { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
        .service-tag {
          font-size: 0.7rem; padding: 4px 10px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 6px; color: #94a3b8;
        }
        .service-card__footer { display: flex; align-items: center; justify-content: space-between; }
        .service-call-btn { text-decoration: none; }
        .services-empty { text-align: center; padding: 60px 20px; color: #64748b; }
        .services-empty h4 { color: #94a3b8; margin-bottom: 8px; }
        @media (max-width: 600px) { .services-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
