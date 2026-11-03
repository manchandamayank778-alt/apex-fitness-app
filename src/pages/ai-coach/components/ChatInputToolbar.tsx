import React, { useState } from "react";
import { SendIcon } from "../../../components/icons/Icons";

interface ChatInputToolbarProps {
  onSendMessage: (text: string) => void;
  disabled?: boolean;
}

export function ChatInputToolbar({ onSendMessage, disabled = false }: ChatInputToolbarProps) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim() || disabled) return;
    onSendMessage(input.trim());
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className="px-4 py-3 flex items-center gap-2.5 flex-shrink-0"
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        background: "rgba(10, 10, 10, 0.98)",
      }}
    >
      <div
        className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-2xl transition-colors focus-within:border-[#FF3B30]/50"
        style={{ background: "#1a1a1a", border: "1px solid rgba(255, 255, 255, 0.08)" }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask about recovery, diet, sets..."
          disabled={disabled}
          className="flex-1 bg-transparent text-white text-xs outline-none placeholder-gray-600 font-medium"
          style={{ fontFamily: "Inter, sans-serif" }}
        />
      </div>

      <button
        onClick={handleSend}
        disabled={!input.trim() || disabled}
        className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all active:scale-90 cursor-pointer disabled:opacity-40"
        style={{
          background: input.trim()
            ? "linear-gradient(135deg, #FF3B30 0%, #FF5C35 100%)"
            : "#1a1a1a",
          border: input.trim() ? "none" : "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: input.trim() ? "0 0 12px rgba(255, 59, 48, 0.4)" : "none",
        }}
        aria-label="Send message"
      >
        <SendIcon size={15} color={input.trim() ? "white" : "#666"} />
      </button>
    </div>
  );
}
