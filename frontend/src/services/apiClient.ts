/**
 * API client configuration and utility helpers.
 */
export const API_BASE_URL: string =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "https://apex-fitness-app.onrender.com/api";

export const BACKEND_URL: string =
  import.meta.env.VITE_BACKEND_URL ||
  "https://apex-fitness-app.onrender.com";

/**
 * Simulates asynchronous API requests with configurable delay and localStorage caching.
 * Ready for drop-in replacement with Axios/Fetch when connecting to real backend API routes.
 */
export async function simulateApiCall<T>(data: T, delayMs: number = 100): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, delayMs);
  });
}

export const StorageKeys = {
  USER_PROFILE: "apex_fitness_user_profile",
  WATER_INTAKE: "apex_fitness_water_intake",
  LOGGED_MEALS: "apex_fitness_logged_meals",
  CHAT_MESSAGES: "apex_fitness_chat_messages",
  ACTIVE_WORKOUT: "apex_fitness_active_workout",
};

export function getStoredData<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function setStoredData<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Error saving to localStorage", error);
  }
}
