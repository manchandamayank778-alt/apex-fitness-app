import React from "react";
import { Screen } from "../../types/navigation";
import {
  HomeIcon,
  WorkoutIcon,
  DietIcon,
  ProgressIcon,
  ProfileIcon,
} from "../icons/Icons";

interface BottomNavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

interface NavTab {
  id: Screen;
  label: string;
  icon: (props: { active: boolean }) => React.JSX.Element;
}

const tabs: NavTab[] = [
  { id: "home", label: "Home", icon: HomeIcon },
  { id: "workouts", label: "Train", icon: WorkoutIcon },
  { id: "diet", label: "Diet", icon: DietIcon },
  { id: "progress", label: "Progress", icon: ProgressIcon },
  { id: "profile", label: "Profile", icon: ProfileIcon },
];

export function BottomNavigation({ currentScreen, onNavigate }: BottomNavigationProps) {
  return (
    <nav
      className="absolute bottom-0 left-0 right-0 z-50 flex items-center justify-around px-2 pb-4 select-none"
      style={{
        height: "82px",
        background: "rgba(10, 10, 10, 0.95)",
        backdropFilter: "blur(24px)",
        borderTop: "1px solid rgba(255, 255, 255, 0.07)",
      }}
      aria-label="Main Navigation"
    >
      {tabs.map((tab) => {
        const active = currentScreen === tab.id;
        const IconComponent = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className="flex flex-col items-center gap-1 px-3 py-2 transition-all duration-200 cursor-pointer active:scale-90"
            aria-current={active ? "page" : undefined}
          >
            <div className="relative">
              {active && (
                <div
                  className="absolute inset-0 rounded-full blur-md"
                  style={{ background: "rgba(255, 59, 48, 0.4)", transform: "scale(1.6)" }}
                />
              )}
              <IconComponent active={active} />
            </div>
            <span
              className="text-[10px] font-medium transition-colors duration-200"
              style={{
                color: active ? "#FF3B30" : "#555555",
                fontFamily: "Inter, sans-serif",
                fontWeight: active ? 600 : 500,
              }}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default BottomNavigation;
