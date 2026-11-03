import React from "react";
import { UserProfile } from "../../../types/user";
import { ToggleSwitch } from "../../../components/ui/ToggleSwitch";

interface AppSettingsListProps {
  user: UserProfile | null;
  onUpdateSettings: (settings: Partial<UserProfile["settings"]>) => void;
}

export function AppSettingsList({ user, onUpdateSettings }: AppSettingsListProps) {
  const settings = user?.settings || {
    darkMode: true,
    notifications: true,
    aiInsights: true,
  };

  return (
    <div className="px-5 mb-5">
      <h3 className="text-white font-semibold text-sm font-display mb-3">App Preferences</h3>
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: "#111111", border: "1px solid rgba(255, 255, 255, 0.06)" }}
      >
        {[
          {
            key: "darkMode",
            label: "Dark Interface",
            icon: "🌙",
            active: settings.darkMode,
            toggle: () => onUpdateSettings({ darkMode: !settings.darkMode }),
          },
          {
            key: "notifications",
            label: "Workout Reminders",
            icon: "🔔",
            active: settings.notifications,
            toggle: () => onUpdateSettings({ notifications: !settings.notifications }),
          },
          {
            key: "aiInsights",
            label: "Real-time AI Insights",
            icon: "🤖",
            active: settings.aiInsights,
            toggle: () => onUpdateSettings({ aiInsights: !settings.aiInsights }),
          },
        ].map((s, i) => (
          <div
            key={s.key}
            className="flex items-center justify-between px-4 py-3.5"
            style={{ borderBottom: i < 2 ? "1px solid rgba(255, 255, 255, 0.05)" : "none" }}
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">{s.icon}</span>
              <span className="text-white text-xs font-semibold">{s.label}</span>
            </div>
            <ToggleSwitch active={s.active} onToggle={s.toggle} />
          </div>
        ))}
      </div>
    </div>
  );
}
