export interface ChatMessage {
  id: number;
  role: "ai" | "user";
  text: string;
  time: string;
}

export interface CoachInsight {
  title: string;
  summary: string;
  type: "performance" | "recovery" | "nutrition";
  actionText?: string;
}
