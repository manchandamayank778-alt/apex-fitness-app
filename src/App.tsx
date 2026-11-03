import { useState } from "react";
import { Screen } from "./types/navigation";
import { FitnessProvider } from "./context/FitnessContext";
import { CoachProvider } from "./context/CoachContext";
import { MobileShell } from "./components/layout/MobileShell";
import {
  WelcomePage,
  HomePage,
  WorkoutsPage,
  DietPage,
  ProgressPage,
  ProfilePage,
  AICoachPage,
  ActivityPage,
} from "./pages";

export type { Screen };

export default function App() {
  const [screen, setScreen] = useState<Screen>("welcome");

  return (
    <FitnessProvider>
      <CoachProvider>
        <MobileShell currentScreen={screen} onNavigate={setScreen}>
          {screen === "welcome" && <WelcomePage onNavigate={setScreen} />}
          {screen === "home" && <HomePage onNavigate={setScreen} />}
          {screen === "workouts" && <WorkoutsPage onNavigate={setScreen} />}
          {screen === "diet" && <DietPage onNavigate={setScreen} />}
          {screen === "progress" && <ProgressPage onNavigate={setScreen} />}
          {screen === "profile" && <ProfilePage onNavigate={setScreen} />}
          {screen === "ai-coach" && <AICoachPage onNavigate={setScreen} />}
          {screen === "activity" && <ActivityPage onNavigate={setScreen} />}
        </MobileShell>
      </CoachProvider>
    </FitnessProvider>
  );
}
