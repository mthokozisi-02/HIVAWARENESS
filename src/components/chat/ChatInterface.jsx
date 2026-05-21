import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaLock } from "react-icons/fa";
import { FiSend, FiCpu, FiUser, FiRefreshCw, FiZap } from "react-icons/fi";
import { sendChatMessage, getQuickQuestions } from "../../api/chatApi";
import { useSessionStorage } from "../../hooks/useSessionStorage";

const BOT_AVATAR = "🤖";

export default function ChatInterface() {
  const [messages, setMessages] = useSessionStorage("chat_history", [
    {
      id: 1,
      role: "assistant",
      content:
        "👋 Hello! I'm your anonymous HIV & Pregnancy Prevention assistant. Ask me anything about prevention methods, sexual health, or finding nearby services. Your questions are completely private.",
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [quickQuestions, setQuickQuestions] = useState([]);
  const [showQuick, setShowQuick] = useState(true);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    getQuickQuestions().then(setQuickQuestions);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSend = useCallback(
    async (text) => {
      const msg = (text || input).trim();
      if (!msg || loading) return;

      const userMsg = {
        id: Date.now(),
        role: "user",
        content: msg,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setLoading(true);
      setShowQuick(false);

      try {
        const history = messages.map((m) => ({
          role: m.role,
          content: m.content,
        }));
        const res = await sendChatMessage(msg, history);
        const botMsg = {
          id: Date.now() + 1,
          role: "assistant",
          content: res.reply,
          suggestions: res.suggestions || [],
          timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, botMsg]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            role: "assistant",
            content:
              "Sorry, I encountered an issue. Please try again or visit your campus health centre for assistance.",
            timestamp: new Date().toISOString(),
          },
        ]);
      } finally {
        setLoading(false);
        inputRef.current?.focus();
      }
    },
    [input, loading, messages, setMessages],
  );

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    setMessages([
      {
        id: Date.now(),
        role: "assistant",
        content:
          "Chat cleared. Feel free to ask a new question — everything is anonymous!",
        timestamp: new Date().toISOString(),
      },
    ]);
    setShowQuick(true);
  };

  return (
    <div className="chat-interface">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header__left">
          <motion.div
            className="chat-header__avatar"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FiCpu size={20} />
          </motion.div>
          <div>
            <div className="chat-header__name">AI Prevention Assistant</div>
            <div className="chat-header__status">
              <span className="chat-status-dot" />
              Anonymous & Private
            </div>
          </div>
        </div>
        <button
          className="chat-header__clear btn btn-ghost btn-sm"
          onClick={handleClear}
          title="Clear chat"
        >
          <FiRefreshCw size={14} /> Clear
        </button>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              className={`chat-msg ${msg.role === "user" ? "chat-msg--user" : "chat-msg--bot"}`}
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {msg.role === "assistant" && (
                <div className="chat-msg__avatar bot-avatar">{BOT_AVATAR}</div>
              )}
              <div className="chat-msg__bubble-wrap">
                <div
                  className={`chat-msg__bubble ${msg.role === "user" ? "bubble--user" : "bubble--bot"}`}
                >
                  {msg.content}
                </div>
                {msg.suggestions?.length > 0 && (
                  <div className="chat-msg__suggestions">
                    {msg.suggestions.map((s) => (
                      <motion.button
                        key={s}
                        className="chat-suggestion"
                        onClick={() => handleSend(s)}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <FiZap size={11} /> {s}
                      </motion.button>
                    ))}
                  </div>
                )}
                <div className="chat-msg__time">
                  {new Date(msg.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
              {msg.role === "user" && (
                <div className="chat-msg__avatar user-avatar">
                  <FiUser size={14} />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        <AnimatePresence>
          {loading && (
            <motion.div
              className="chat-msg chat-msg--bot"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="chat-msg__avatar bot-avatar">{BOT_AVATAR}</div>
              <div className="bubble--bot typing-indicator">
                <div className="typing-dot" />
                <div className="typing-dot" />
                <div className="typing-dot" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* Quick questions */}
      <AnimatePresence>
        {showQuick && quickQuestions.length > 0 && (
          <motion.div
            className="chat-quick"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            <div className="chat-quick__label">💡 Suggested questions</div>
            <div className="chat-quick__grid">
              {quickQuestions.slice(0, 4).map((q) => (
                <motion.button
                  key={q}
                  className="chat-quick__btn"
                  onClick={() => handleSend(q)}
                  whileHover={{
                    scale: 1.02,
                    borderColor: "rgba(14,165,233,0.5)",
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  {q}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input */}
      <div className="chat-input-row">
        <input
          ref={inputRef}
          className="input chat-input"
          placeholder="Ask an anonymous question about HIV or pregnancy prevention..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          maxLength={500}
        />
        <motion.button
          className="chat-send-btn"
          onClick={() => handleSend()}
          disabled={!input.trim() || loading}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
        >
          <FiSend size={18} />
        </motion.button>
      </div>
      <p className="chat-disclaimer">
        <FaLock /> All conversations are anonymous and not stored on any server
      </p>

      <style>{`
        .chat-interface {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .chat-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 20px;
          background: rgba(255,255,255,0.03);
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .chat-header__left { display: flex; align-items: center; gap: 12px; }
        .chat-header__avatar {
          width: 40px; height: 40px;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          color: #fff;
        }
        .chat-header__name { font-size: 0.9rem; font-weight: 700; color: #f1f5f9; }
        .chat-header__status { display: flex; align-items: center; gap: 6px; font-size: 0.75rem; color: #64748b; }
        .chat-status-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 6px rgba(16,185,129,0.6);
          animation: pulseGlow 2s infinite;
        }
        .chat-messages {
          flex: 1;
          min-height: 380px;
          max-height: 480px;
          overflow-y: auto;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          scroll-behavior: smooth;
        }
        .chat-msg { display: flex; align-items: flex-start; gap: 10px; }
        .chat-msg--user { flex-direction: row-reverse; }
        .chat-msg__avatar {
          width: 32px; height: 32px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; font-size: 1rem;
        }
        .bot-avatar { background: rgba(139,92,246,0.15); }
        .user-avatar { background: rgba(14,165,233,0.15); color: #7dd3fc; }
        .chat-msg__bubble-wrap { display: flex; flex-direction: column; gap: 6px; max-width: 75%; }
        .chat-msg--user .chat-msg__bubble-wrap { align-items: flex-end; }
        .bubble--bot {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 4px 16px 16px 16px;
          padding: 12px 16px;
          font-size: 0.875rem;
          color: #e2e8f0;
          line-height: 1.7;
        }
        .bubble--user {
          background: linear-gradient(135deg, rgba(14,165,233,0.25), rgba(20,184,166,0.25));
          border: 1px solid rgba(14,165,233,0.3);
          border-radius: 16px 4px 16px 16px;
          padding: 12px 16px;
          font-size: 0.875rem;
          color: #e2e8f0;
          line-height: 1.7;
        }
        .chat-msg__suggestions { display: flex; flex-wrap: wrap; gap: 6px; }
        .chat-suggestion {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 5px 12px;
          border-radius: 999px;
          border: 1px solid rgba(139,92,246,0.3);
          background: rgba(139,92,246,0.08);
          color: #a78bfa;
          font-size: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
          text-align: left;
        }
        .chat-suggestion:hover { background: rgba(139,92,246,0.16); }
        .chat-msg__time { font-size: 0.68rem; color: #475569; }
        .chat-quick { padding: 12px 20px; border-top: 1px solid rgba(255,255,255,0.06); }
        .chat-quick__label { font-size: 0.75rem; font-weight: 600; color: #475569; margin-bottom: 8px; }
        .chat-quick__grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
        .chat-quick__btn {
          padding: 10px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          color: #94a3b8;
          font-size: 0.8rem;
          text-align: left;
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          transition: all 0.2s;
          line-height: 1.4;
        }
        .chat-quick__btn:hover { color: #e2e8f0; border-color: rgba(14,165,233,0.4); background: rgba(14,165,233,0.07); }
        .chat-input-row {
          display: flex; gap: 10px; align-items: center;
          padding: 16px 20px;
          border-top: 1px solid rgba(255,255,255,0.07);
        }
        .chat-input { border-radius: 12px; flex: 1; }
        .chat-send-btn {
          width: 44px; height: 44px; flex-shrink: 0;
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          border: none; border-radius: 12px;
          color: #fff; display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        .chat-send-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .chat-disclaimer {
          text-align: center;
          font-size: 0.72rem;
          color: #334155;
          padding: 0 20px 14px;
        }
        @media (max-width: 600px) {
          .chat-quick__grid { grid-template-columns: 1fr; }
          .chat-msg__bubble-wrap { max-width: 88%; }
        }
      `}</style>
    </div>
  );
}
