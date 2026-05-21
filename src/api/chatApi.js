import apiClient from './apiClient';
import { MOCK_CHAT_RESPONSES } from '../data/mockData';

/**
 * Send a user message to the AI advice assistant.
 * @param {string} message - User's anonymous question
 * @param {Array}  history - Prior messages [{role, content}]
 * @returns {Promise<{reply: string, suggestions: string[]}>}
 */
export const sendChatMessage = async (message, history = []) => {
  try {
    const data = await apiClient.post('/chat/ask', { message, history });
    return data;
  } catch {
    // Simple keyword-based fallback for demo purposes
    const lower = message.toLowerCase();
    const match = MOCK_CHAT_RESPONSES.find((r) =>
      r.keywords.some((kw) => lower.includes(kw))
    );
    const fallback = match || MOCK_CHAT_RESPONSES[MOCK_CHAT_RESPONSES.length - 1];
    return {
      reply: fallback.reply,
      suggestions: fallback.suggestions || [],
    };
  }
};

/**
 * Fetch suggested quick-start questions.
 * @returns {Promise<string[]>}
 */
export const getQuickQuestions = async () => {
  try {
    const data = await apiClient.get('/chat/quick-questions');
    return data;
  } catch {
    return [
      'What is PrEP and how does it work?',
      'How effective are condoms against HIV?',
      'What is the difference between HIV and AIDS?',
      'How does emergency contraception work?',
      'Where can I get tested for HIV near me?',
      'Can I use birth control pills for dual protection?',
    ];
  }
};
