import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSend, FiUser, FiStar } from "react-icons/fi";
import { FaLock } from "react-icons/fa";
import {
  getTestimonials,
  submitTestimonial,
  getRatingStats,
} from "../../api/testimonialsApi";

function StarSelector({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="star-selector">
      {[1, 2, 3, 4, 5].map((n) => (
        <motion.button
          key={n}
          type="button"
          className={`star-sel-btn ${n <= (hovered || value) ? "star-sel-btn--active" : ""}`}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(n)}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          ★
        </motion.button>
      ))}
    </div>
  );
}

function TestimonialCard({ item, index }) {
  return (
    <motion.div
      className="testimonial-card glass-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      <div className="testimonial-card__top">
        <div className="testimonial-card__avatar">
          {item.avatar || item.nickname?.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <div className="testimonial-card__name">{item.nickname}</div>
          <div className="stars" style={{ marginTop: 2 }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <span
                key={n}
                className={`star ${n <= item.rating ? "star-filled" : "star-empty"}`}
              >
                ★
              </span>
            ))}
          </div>
        </div>
        <div className="testimonial-card__date">
          {new Date(item.createdAt).toLocaleDateString("en-GB", {
            month: "short",
            year: "numeric",
          })}
        </div>
      </div>
      <p className="testimonial-card__message">"{item.message}"</p>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState([]);
  const [stats, setStats] = useState({ averageRating: 0, totalReviews: 0 });
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ nickname: "", rating: 0, message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getTestimonials(), getRatingStats()]).then(([data, s]) => {
      setTestimonials(data);
      setStats(s);
      setLoading(false);
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.rating) {
      setError("Please select a star rating.");
      return;
    }
    if (form.message.trim().length < 10) {
      setError("Please write at least 10 characters.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const nickname = form.nickname.trim() || "Anonymous Student";
      const newItem = await submitTestimonial({ ...form, nickname });
      setTestimonials((prev) => [newItem, ...prev]);
      setSubmitted(true);
      setShowForm(false);
      setForm({ nickname: "", rating: 0, message: "" });
    } catch {
      setError("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="testimonials-section" id="testimonials">
      {/* Stats bar */}
      <div className="testimonials-stats">
        <div className="testimonials-stats__avg">
          <span className="testimonials-stats__num gradient-text">
            {stats.averageRating}
          </span>
          <div>
            <div className="stars" style={{ fontSize: "1.1rem" }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <span
                  key={n}
                  className={`star ${n <= Math.round(stats.averageRating) ? "star-filled" : "star-empty"}`}
                >
                  ★
                </span>
              ))}
            </div>
            <div
              style={{ fontSize: "0.78rem", color: "#64748b", marginTop: 2 }}
            >
              Based on {stats.totalReviews} reviews
            </div>
          </div>
        </div>
        <motion.button
          className="btn btn-accent"
          onClick={() => setShowForm((v) => !v)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <FiStar /> {showForm ? "Cancel" : "Share Your Experience"}
        </motion.button>
      </div>

      {/* Success banner */}
      <AnimatePresence>
        {submitted && (
          <motion.div
            className="testimonials-success"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            ✅ Thank you! Your anonymous feedback helps others.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submission form */}
      <AnimatePresence>
        {showForm && (
          <motion.form
            className="testimonials-form glass-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h4 className="testimonials-form__title">Share Anonymously</h4>
            <div className="testimonials-form__field">
              <label>Nickname (optional)</label>
              <div className="testimonials-form__input-wrap">
                <FiUser className="testimonials-form__icon" />
                <input
                  className="input"
                  placeholder="e.g. Anonymous Student"
                  value={form.nickname}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, nickname: e.target.value }))
                  }
                  maxLength={40}
                />
              </div>
            </div>
            <div className="testimonials-form__field">
              <label>Your Rating</label>
              <StarSelector
                value={form.rating}
                onChange={(r) => setForm((f) => ({ ...f, rating: r }))}
              />
            </div>
            <div className="testimonials-form__field">
              <label>Your Experience</label>
              <textarea
                className="input testimonials-form__textarea"
                placeholder="Share how this platform helped you..."
                value={form.message}
                onChange={(e) =>
                  setForm((f) => ({ ...f, message: e.target.value }))
                }
                maxLength={400}
                rows={4}
              />
              <div className="testimonials-form__count">
                {form.message.length}/400
              </div>
            </div>
            {error && <div className="testimonials-form__error">{error}</div>}
            <motion.button
              type="submit"
              className="btn btn-accent"
              disabled={submitting}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {submitting ? (
                "Submitting..."
              ) : (
                <>
                  <FiSend /> Submit Anonymously
                </>
              )}
            </motion.button>
            <p className="testimonials-form__privacy">
              <FaLock /> No personal data is collected or stored.
            </p>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Cards grid */}
      {loading ? (
        <div className="loading-wrapper">
          <div className="spinner" />
        </div>
      ) : (
        <div className="testimonials-grid">
          <AnimatePresence>
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} item={t} index={i} />
            ))}
          </AnimatePresence>
        </div>
      )}

      <style>{`
        .testimonials-stats {
          display: flex; align-items: center; justify-content: space-between;
          gap: 20px; flex-wrap: wrap;
          padding: 20px 24px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          margin-bottom: 24px;
        }
        .testimonials-stats__avg { display: flex; align-items: center; gap: 14px; }
        .testimonials-stats__num {
          font-family: 'Outfit', sans-serif;
          font-size: 3rem; font-weight: 900; line-height: 1;
        }
        .testimonials-success {
          background: rgba(16,185,129,0.1);
          border: 1px solid rgba(16,185,129,0.25);
          border-radius: 12px;
          padding: 14px 18px;
          color: #34d399;
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: 20px;
        }
        .testimonials-form {
          padding: 28px;
          margin-bottom: 28px;
          overflow: hidden;
        }
        .testimonials-form__title { font-size: 1rem; font-weight: 700; margin-bottom: 20px; }
        .testimonials-form__field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
        .testimonials-form__field label { font-size: 0.8rem; font-weight: 600; color: #94a3b8; letter-spacing: 0.04em; text-transform: uppercase; }
        .testimonials-form__input-wrap { position: relative; }
        .testimonials-form__icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #64748b; }
        .testimonials-form__input-wrap .input { padding-left: 36px; }
        .testimonials-form__textarea { resize: vertical; min-height: 100px; border-radius: 12px; }
        .testimonials-form__count { font-size: 0.72rem; color: #475569; text-align: right; }
        .testimonials-form__error {
          background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.25);
          border-radius: 8px; padding: 10px 14px;
          color: #f87171; font-size: 0.82rem; margin-bottom: 12px;
        }
        .testimonials-form__privacy { font-size: 0.75rem; color: #475569; margin-top: 10px; }
        .star-selector { display: flex; gap: 6px; }
        .star-sel-btn {
          background: none; border: none; cursor: pointer;
          font-size: 1.8rem; color: #334155; transition: color 0.15s;
          padding: 0; line-height: 1;
        }
        .star-sel-btn--active { color: #fbbf24; }
        .testimonials-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 18px; }
        .testimonial-card { padding: 20px; }
        .testimonial-card__top { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
        .testimonial-card__avatar {
          width: 44px; height: 44px; border-radius: 12px;
          background: linear-gradient(135deg, rgba(14,165,233,0.2), rgba(139,92,246,0.2));
          border: 1px solid rgba(255,255,255,0.1);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.85rem; font-weight: 700; color: #94a3b8;
          flex-shrink: 0;
        }
        .testimonial-card__name { font-size: 0.875rem; font-weight: 700; color: #e2e8f0; }
        .testimonial-card__date { font-size: 0.72rem; color: #475569; margin-left: auto; white-space: nowrap; }
        .testimonial-card__message { font-size: 0.85rem; color: #94a3b8; line-height: 1.7; font-style: italic; }
        @media (max-width: 600px) {
          .testimonials-grid { grid-template-columns: 1fr; }
          .testimonials-stats { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </div>
  );
}
