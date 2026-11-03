export type Screen =
  | "welcome"
  | "home"
  | "workouts"
  | "diet"
  | "progress"
  | "profile"
  | "ai-coach"
  | "activity";

export interface NavigationProps {
  currentScreen?: Screen;
  onNavigate: (screen: Screen) => void;
}
