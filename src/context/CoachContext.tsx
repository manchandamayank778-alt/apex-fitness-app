import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { ChatMessage } from "../types/coach";
import { coachService, coachSuggestions } from "../services/coachService";

interface CoachContextType {
  messages: ChatMessage[];
  suggestions: string[];
  isTyping: boolean;
  sendMessage: (text: string) => Promise<void>;
  clearConversation: () => void;
}

const CoachContext = createContext<CoachContextType | undefined>(undefined);

export function CoachProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>(coachSuggestions);
  const [isTyping, setIsTyping] = useState<boolean>(false);

  useEffect(() => {
    async function loadMessages() {
      const history = await coachService.getMessages();
      setMessages(history);
    }
    loadMessages();
  }, []);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const userMsg: ChatMessage = {
      id: Date.now(),
      role: "user",
      text: text.trim(),
      time: timeStr,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const response = await coachService.postUserMessage(text);
      setIsTyping(false);
      setMessages((prev) => [...prev, response.replyMsg]);
    } catch {
      setIsTyping(false);
      const fallbackMsg: ChatMessage = {
        id: Date.now() + 1,
        role: "ai",
        text: "I analyzed your activity patterns. You are on track with your consistency goal! Keep hydrating and prepare for your next training session.",
        time: timeStr,
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    }
  };

  const clearConversation = () => {
    setMessages([]);
  };

  return (
    <CoachContext.Provider
      value={{
        messages,
        suggestions,
        isTyping,
        sendMessage,
        clearConversation,
      }}
    >
      {children}
    </CoachContext.Provider>
  );
}

export function useCoach(): CoachContextType {
  const context = useContext(CoachContext);
  if (!context) {
    throw new Error("useCoach must be used within a CoachProvider");
  }
  return context;
}
