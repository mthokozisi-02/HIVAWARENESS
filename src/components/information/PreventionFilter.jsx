import { motion } from "framer-motion";
import { usePreventionFilter } from "../../hooks/usePreventionFilter";

export default function PreventionFilter({ onFilterChange, activeFilter }) {
  const { filterOptions } = usePreventionFilter();

  return (
    <div className="prevention-filter">
      <div className="prevention-filter__label">
        Filter by Prevention Method
      </div>
      <div className="prevention-filter__pills">
        {filterOptions.map((opt) => {
          const isActive = activeFilter === opt.value;
          return (
            <motion.button
              key={opt.value}
              className={`filter-pill ${isActive ? "filter-pill--active" : ""}`}
              onClick={() => onFilterChange(opt.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              layout
            >
              <span className="filter-pill__icon">{opt.icon}</span>
              {opt.label}
              {isActive && (
                <motion.span
                  className="filter-pill__dot"
                  layoutId="filterActiveDot"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      <style>{`
        .prevention-filter {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 24px 28px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          margin-bottom: 40px;
        }
        .prevention-filter__label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #94a3b8;
        }
        .prevention-filter__pills {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .filter-pill {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 18px;
          border-radius: 999px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.04);
          color: #94a3b8;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: 'Inter', sans-serif;
        }
        .filter-pill:hover {
          border-color: rgba(14,165,233,0.4);
          color: #e2e8f0;
          background: rgba(14,165,233,0.07);
        }
        .filter-pill--active {
          background: linear-gradient(135deg, rgba(14,165,233,0.18), rgba(20,184,166,0.18));
          border-color: rgba(14,165,233,0.5);
          color: #7dd3fc;
          font-weight: 600;
        }
        .filter-pill__icon { font-size: 1rem; }
        .filter-pill__dot {
          position: absolute;
          top: -3px; right: -3px;
          width: 8px; height: 8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0ea5e9, #14b8a6);
          box-shadow: 0 0 8px rgba(14,165,233,0.7);
        }
        @media (max-width: 600px) {
          .prevention-filter { padding: 16px; }
          .filter-pill { font-size: 0.8rem; padding: 8px 14px; }
        }
      `}</style>
    </div>
  );
}
