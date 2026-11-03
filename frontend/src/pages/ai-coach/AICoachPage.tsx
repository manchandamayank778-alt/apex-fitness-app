import React from "react";
import { NavigationProps } from "../../types/navigation";
import { useCoach } from "../../context/CoachContext";
import { CoachChatHeader } from "./components/CoachChatHeader";
import { ChatMessageList } from "./components/ChatMessageList";
import { QuickPromptChips } from "./components/QuickPromptChips";
import { ChatInputToolbar } from "./components/ChatInputToolbar";

export function AICoachPage({ onNavigate }: NavigationProps) {
  const { messages, suggestions, isTyping, sendMessage } = useCoach();

  return (
    <div
      className="flex flex-col animate-fade-in"
      style={{ background: "#080808", height: "100%", minHeight: "100%" }}
    >
      {/* Top Header with Back Action */}
      <CoachChatHeader onBack={() => onNavigate("home")} />

      {/* Messages Feed */}
      <ChatMessageList messages={messages} isTyping={isTyping} />

      {/* Quick Suggestion Pills */}
      <QuickPromptChips suggestions={suggestions} onSelect={sendMessage} />

      {/* Input Form Bar */}
      <ChatInputToolbar onSendMessage={sendMessage} disabled={isTyping} />
    </div>
  );
}

export default AICoachPage;
