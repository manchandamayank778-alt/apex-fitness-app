import React, { ReactNode } from "react";
import { Screen } from "../../types/navigation";
import { StatusBar } from "./StatusBar";
import { BottomNavigation } from "./BottomNavigation";

interface MobileShellProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
  children: ReactNode;
}

const mainNavScreens: Screen[] = ["home", "workouts", "diet", "progress", "profile"];

export function MobileShell({ currentScreen, onNavigate, children }: MobileShellProps) {
  const showNav = mainNavScreens.includes(currentScreen);
  const isWelcome = currentScreen === "welcome";

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#040404] p-0 md:p-4 select-none">
      {/* Mobile Outer Chassis */}
      <div
        className="relative overflow-hidden w-full max-w-[390px] h-[100dvh] md:h-[844px] md:rounded-[44px] flex flex-col"
        style={{
          background: "#080808",
          boxShadow:
            "0 40px 120px rgba(0,0,0,0.95), 0 0 0 1px rgba(255,255,255,0.08), inset 0 0 0 1px rgba(255,255,255,0.04)",
        }}
      >
        {/* Top iOS Status Bar */}
        {!isWelcome && <StatusBar />}

        {/* Scrollable Viewport Content */}
        <main
          className="flex-1 overflow-y-auto relative"
          style={{
            scrollbarWidth: "none",
            paddingBottom: showNav ? "82px" : "0px",
          }}
        >
          {children}
        </main>

        {/* Bottom Navigation */}
        {showNav && <BottomNavigation currentScreen={currentScreen} onNavigate={onNavigate} />}

        {/* iOS Home Indicator Bar */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full pointer-events-none z-50" />
      </div>
    </div>
  );
}

export default MobileShell;
