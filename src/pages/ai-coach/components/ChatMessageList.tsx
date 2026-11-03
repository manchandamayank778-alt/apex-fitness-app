import React, { useRef, useEffect } from "react";
import { ChatMessage } from "../../../types/coach";

interface ChatMessageListProps {
  messages: ChatMessage[];
  isTyping: boolean;
}

export function ChatMessageList({ messages, isTyping }: ChatMessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div
      className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4"
      style={{ scrollbarWidth: "none" }}
    >
      {messages.map((msg) => {
        const isAI = msg.role === "ai";
        return (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${isAI ? "" : "flex-row-reverse"}`}
          >
            {isAI && (
              <div
                className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
                style={{ background: "linear-gradient(135deg, #FF3B30, #FF6B35)" }}
              >
                <span className="text-xs">🤖</span>
              </div>
            )}

            <div className={`max-w-[78%] ${isAI ? "" : ""}`}>
              <div
                className={`px-4 py-3 ${
                  isAI
                    ? "rounded-2xl rounded-tl-sm bg-[#161616] border border-white/8 text-gray-200"
                    : "rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#FF3B30] to-[#FF6B35] text-white shadow-md"
                }`}
              >
                <p
                  className="text-xs leading-relaxed whitespace-pre-line font-normal"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {msg.text}
                </p>
              </div>
              <div
                className={`text-gray-600 text-[10px] mt-1 font-medium ${
                  isAI ? "pl-1" : "text-right pr-1"
                }`}
              >
                {msg.time}
              </div>
            </div>
          </div>
        );
      })}

      {/* Typing Bubble */}
      {isTyping && (
        <div className="flex items-start gap-2.5">
          <div
            className="w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #FF3B30, #FF6B35)" }}
          >
            <span className="text-xs">🤖</span>
          </div>
          <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-[#161616] border border-white/8">
            <div className="flex gap-1.5 items-center h-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-[#FF3B30] animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
