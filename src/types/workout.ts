export type WorkoutCategory =
  | "All"
  | "Beginner"
  | "HIIT"
  | "Strength"
  | "Yoga"
  | "Cardio"
  | "Home"
  | "Advanced";

export type WorkoutDifficulty = "Beginner" | "Intermediate" | "Advanced";

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  completed?: boolean;
}

export interface Workout {
  id: number;
  name: string;
  category: WorkoutCategory;
  duration: string;
  calories: number;
  difficulty: WorkoutDifficulty;
  equipment: string;
  image: string;
  featured?: boolean;
  description?: string;
  exercises: Exercise[];
}
