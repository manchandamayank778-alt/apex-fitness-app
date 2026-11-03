import React from "react";
import { Card } from "../../../components/ui/Card";
import { Badge } from "../../../components/ui/Badge";

interface AICoachWidgetProps {
  onChatClick: () => void;
}

export function AICoachWidget({ onChatClick }: AICoachWidgetProps) {
  return (
    <Card
      variant="dark"
      padding="md"
      rounded="2xl"
      className="mb-4 relative overflow-hidden cursor-pointer hover:border-[#FF3B30]/30 transition-colors"
      onClick={onChatClick}
    >
      <div
        className="absolute right-0 top-0 bottom-0 w-28 opacity-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #FF3B30, transparent)" }}
      />
      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md"
          style={{
            background: "linear-gradient(135deg, rgba(255,59,48,0.25), rgba(255,59,48,0.1))",
            border: "1px solid rgba(255,59,48,0.35)",
          }}
        >
          <span className="text-xl">🤖</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-white font-semibold text-sm">AI Biometrics Coach</span>
            <Badge variant="subtle-red" size="xs">
              Live Insight
            </Badge>
          </div>
          <p className="text-gray-400 text-xs leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
            You are 23% stronger on compound lifts this week! Ready to add 5kg on bench press today?
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onChatClick();
            }}
            className="mt-2 text-[#FF3B30] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer hover:underline"
          >
            Ask AI Coach →
          </button>
        </div>
      </div>
    </Card>
  );
}
