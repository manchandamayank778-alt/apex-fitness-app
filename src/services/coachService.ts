import { ChatMessage, CoachInsight } from "../types/coach";
import { simulateApiCall, getStoredData, setStoredData, StorageKeys } from "./apiClient";

export const initialCoachMessages: ChatMessage[] = [
  {
    id: 1,
    role: "ai",
    text: "Hey Alex! 👋 I'm your AI Coach. Based on your recent biometric data, your recovery score is sitting at 87% and you're in the peak zone. Ready to crush today's goals?",
    time: "9:41 AM",
  },
  {
    id: 2,
    role: "user",
    text: "Yes! What workout do you recommend for today?",
    time: "9:42 AM",
  },
  {
    id: 3,
    role: "ai",
    text: "Great energy! Based on your high recovery and yesterday's rest day, today is optimal for a Heavy Strength Session:\n\n• Barbell Bench Press: 4×8 @ 75kg\n• Conventional Deadlift: 3×5 @ 100kg\n• Strict Pull-ups: 3×10\n\nEstimated session burn: ~520 kcal 💪",
    time: "9:42 AM",
  },
  {
    id: 4,
    role: "user",
    text: "What about my diet and macro targets today?",
    time: "9:45 AM",
  },
  {
    id: 5,
    role: "ai",
    text: "On heavy strength days, your protein synthesis is primed. Target 160g+ protein today. You're currently at 74g logged — right on schedule! A whey isolate shake post-workout will get you across the line. Drink at least 3L of water. 💧",
    time: "9:45 AM",
  },
];

export const coachSuggestions: string[] = [
  "How's my recovery?",
  "Best stretches tonight?",
  "Adjust my goals",
  "Weekly summary",
  "Cardio vs HIIT?",
  "Pre-workout meal ideas",
];

const automatedReplies: Record<string, string> = {
  "How's my recovery?":
    "Your recovery index is 87% (Optimal)! Your resting heart rate is 72 bpm and deep sleep accounted for 2.1 hours. You have full systemic readiness for high-intensity or heavy compound lifting today. 🟢",
  "Best stretches tonight?":
    "To accelerate muscular repair after today's compound lifts:\n• Kneeling Hip Flexor Stretch: 3×30s\n• Doorway Pec & Chest Stretch: 2×45s\n• Standing Single-Leg Hamstring Stretch: 3×30s\n• Cat-Cow Spinal Waves: 2 min\n\nThis routine drops post-exercise soreness significantly! 🧘",
  "Adjust my goals":
    "You are currently tracking 'Lean Hypertrophy & Strength' aiming for +1.0kg muscle gain monthly. Over the last 30 days you gained 0.8kg with stable body fat (14.8%). Would you like me to increase your daily caloric target by +150 kcal? 📈",
  "Weekly summary":
    "Outstanding performance this week, Alex! 🏆\n• 5/5 scheduled workouts crushed\n• 2,840 kcal burned in training\n• 8,240 avg daily steps\n• Hit hydration targets 6/7 days\n\nYou are performing in the top 5% of all active athletes! 🔥",
  "Cardio vs HIIT?":
    "Given your muscle retention priority, 20-min HIIT 2× weekly or steady Zone 2 cardio (35 min) is ideal. Zone 2 enhances mitochondrial density without stripping glycogen reserves needed for heavy lifts! 🏃",
  "Pre-workout meal ideas":
    "For maximum glycogen availability without feeling sluggish:\n• 1 Banana + 1 tbsp Almond Butter (30 min prior)\n• 40g Oatmeal with 1 scoop Whey & Berries (90 min prior)\n• Rice Cakes with raw honey & a pinch of sea salt (45 min prior) ⚡",
};

export const initialCoachInsight: CoachInsight = {
  title: "AI Performance Insight",
  summary: "You are 23% stronger on compound lifts compared to last month! Consider loading +5kg on your bench press today.",
  type: "performance",
  actionText: "Chat with Coach →",
};

export const coachService = {
  async getMessages(): Promise<ChatMessage[]> {
    const cached = getStoredData<ChatMessage[]>(StorageKeys.CHAT_MESSAGES, initialCoachMessages);
    return simulateApiCall(cached, 50);
  },

  async getSuggestions(): Promise<string[]> {
    return simulateApiCall(coachSuggestions, 30);
  },

  async getLatestInsight(): Promise<CoachInsight> {
    return simulateApiCall(initialCoachInsight, 30);
  },

  async postUserMessage(text: string): Promise<{ userMsg: ChatMessage; replyMsg: ChatMessage }> {
    const messages = getStoredData<ChatMessage[]>(StorageKeys.CHAT_MESSAGES, initialCoachMessages);
    const userMsg: ChatMessage = {
      id: Date.now(),
      role: "user",
      text: text.trim(),
      time: "Just now",
    };

    const replyText =
      automatedReplies[text.trim()] ||
      `Great inquiry! Analyzing your biometric trends and workout logs... You are maintaining consistent progression across all volume metrics. Keep following your daily macro plan and prioritize sleep recovery tonight! 💪`;

    const replyMsg: ChatMessage = {
      id: Date.now() + 1,
      role: "ai",
      text: replyText,
      time: "Just now",
    };

    const updated = [...messages, userMsg, replyMsg];
    setStoredData(StorageKeys.CHAT_MESSAGES, updated);

    return simulateApiCall({ userMsg, replyMsg }, 800);
  },
};
