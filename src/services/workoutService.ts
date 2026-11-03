import { Workout, WorkoutCategory } from "../types/workout";
import { simulateApiCall } from "./apiClient";

export const initialWorkouts: Workout[] = [
  {
    id: 1,
    name: "Full Body Power",
    category: "Strength",
    duration: "45 min",
    calories: 520,
    difficulty: "Intermediate",
    equipment: "Dumbbells",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=360&fit=crop&auto=format",
    featured: true,
    description: "High intensity compound movements designed to build functional full-body strength and metabolic conditioning.",
    exercises: [
      { name: "Warm Up & Dynamic Stretches", sets: 1, reps: "5 min", rest: "—" },
      { name: "Barbell / Dumbbell Bench Press", sets: 4, reps: "10-12", rest: "60s" },
      { name: "Goblet Squats", sets: 4, reps: "12-15", rest: "90s" },
      { name: "Dumbbell Romanian Deadlifts", sets: 3, reps: "10", rest: "60s" },
      { name: "Overhead Shoulder Press", sets: 3, reps: "12", rest: "60s" },
      { name: "Weighted Plank", sets: 3, reps: "45s", rest: "45s" },
      { name: "Cool Down & Recovery Mobility", sets: 1, reps: "5 min", rest: "—" },
    ],
  },
  {
    id: 2,
    name: "Morning HIIT Blast",
    category: "HIIT",
    duration: "25 min",
    calories: 380,
    difficulty: "Advanced",
    equipment: "None",
    image: "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?w=600&h=360&fit=crop&auto=format",
    featured: false,
    description: "Fast-paced bodyweight intervals to ignite your metabolism and maximize caloric afterburn throughout the day.",
    exercises: [
      { name: "Jumping Jacks & Arm Circles", sets: 1, reps: "3 min", rest: "—" },
      { name: "Burpees", sets: 4, reps: "15 reps", rest: "45s" },
      { name: "Mountain Climbers", sets: 4, reps: "30s", rest: "30s" },
      { name: "High Knees", sets: 4, reps: "30s", rest: "30s" },
      { name: "Jump Squats", sets: 3, reps: "15 reps", rest: "45s" },
      { name: "Bicycle Crunches", sets: 3, reps: "25 reps", rest: "30s" },
      { name: "Deep Breathing & Stretches", sets: 1, reps: "3 min", rest: "—" },
    ],
  },
  {
    id: 3,
    name: "Yoga Flow Basics",
    category: "Yoga",
    duration: "30 min",
    calories: 180,
    difficulty: "Beginner",
    equipment: "Mat",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=360&fit=crop&auto=format",
    featured: false,
    description: "Centering vinyasa flow focusing on joint mobility, mindful breathwork, and deep muscular tension release.",
    exercises: [
      { name: "Child's Pose & Pranayama Breath", sets: 1, reps: "4 min", rest: "—" },
      { name: "Sun Salutation A", sets: 3, reps: "5 cycles", rest: "30s" },
      { name: "Warrior I & II Sequence", sets: 2, reps: "1 min/side", rest: "30s" },
      { name: "Downward Dog to Cobra", sets: 3, reps: "8 reps", rest: "30s" },
      { name: "Pigeon Pose Hip Opener", sets: 2, reps: "90s/side", rest: "—" },
      { name: "Savasana Relaxation", sets: 1, reps: "5 min", rest: "—" },
    ],
  },
  {
    id: 4,
    name: "5K Run Training",
    category: "Cardio",
    duration: "40 min",
    calories: 440,
    difficulty: "Beginner",
    equipment: "None",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&h=360&fit=crop&auto=format",
    featured: false,
    description: "Structured aerobic intervals to improve running endurance, cardiac output, and pacing efficiency.",
    exercises: [
      { name: "Brisk Walk Warmup", sets: 1, reps: "5 min", rest: "—" },
      { name: "Steady Jog (Zone 2)", sets: 1, reps: "15 min", rest: "2 min" },
      { name: "Tempo Intervals", sets: 4, reps: "2 min fast / 1 min jog", rest: "—" },
      { name: "Recovery Jog", sets: 1, reps: "5 min", rest: "—" },
      { name: "Calf & Quad Stretches", sets: 1, reps: "5 min", rest: "—" },
    ],
  },
  {
    id: 5,
    name: "Home Upper Body",
    category: "Home",
    duration: "35 min",
    calories: 310,
    difficulty: "Intermediate",
    equipment: "Bands",
    image: "https://images.unsplash.com/photo-1616803689943-5601631c7fec?w=600&h=360&fit=crop&auto=format",
    featured: false,
    description: "Targeted resistance band circuits designed to sculpt arms, shoulders, upper back, and core at home.",
    exercises: [
      { name: "Band Pull-Aparts", sets: 3, reps: "20 reps", rest: "30s" },
      { name: "Resistance Push-ups", sets: 4, reps: "12-15", rest: "60s" },
      { name: "Banded Bent-Over Rows", sets: 4, reps: "15", rest: "60s" },
      { name: "Banded Bicep Curls", sets: 3, reps: "15", rest: "45s" },
      { name: "Overhead Tricep Extensions", sets: 3, reps: "15", rest: "45s" },
      { name: "Door Anchor Lat Pulldowns", sets: 3, reps: "12", rest: "60s" },
    ],
  },
  {
    id: 6,
    name: "Advanced Legs & Glutes",
    category: "Advanced",
    duration: "55 min",
    calories: 640,
    difficulty: "Advanced",
    equipment: "Barbell",
    image: "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=600&h=360&fit=crop&auto=format",
    featured: false,
    description: "Heavy lower body builder emphasizing progressive overload on squats, deadlifts, and unilateral leg drives.",
    exercises: [
      { name: "Foam Rolling & Hip Mobility", sets: 1, reps: "8 min", rest: "—" },
      { name: "Barbell Back Squats", sets: 5, reps: "5 reps @ 85%", rest: "120s" },
      { name: "Bulgarian Split Squats", sets: 3, reps: "10/leg", rest: "90s" },
      { name: "Barbell Hip Thrusts", sets: 4, reps: "12 reps", rest: "90s" },
      { name: "Standing Calf Raises", sets: 4, reps: "20 reps", rest: "45s" },
      { name: "Hamstring Stretches & Flossing", sets: 1, reps: "5 min", rest: "—" },
    ],
  },
];

export const workoutCategories: WorkoutCategory[] = [
  "All",
  "Beginner",
  "HIIT",
  "Strength",
  "Yoga",
  "Cardio",
  "Home",
  "Advanced",
];

export const workoutService = {
  async getWorkouts(category: WorkoutCategory = "All", searchQuery: string = ""): Promise<Workout[]> {
    let list = [...initialWorkouts];
    if (category !== "All") {
      list = list.filter((w) => w.category === category);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (w) =>
          w.name.toLowerCase().includes(q) ||
          w.category.toLowerCase().includes(q) ||
          w.equipment.toLowerCase().includes(q)
      );
    }
    return simulateApiCall(list, 50);
  },

  async getWorkoutById(id: number): Promise<Workout | undefined> {
    const workout = initialWorkouts.find((w) => w.id === id);
    return simulateApiCall(workout, 50);
  },

  async getFeaturedWorkout(): Promise<Workout> {
    const featured = initialWorkouts.find((w) => w.featured) || initialWorkouts[0];
    return simulateApiCall(featured, 50);
  },
};
