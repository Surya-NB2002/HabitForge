export type Frequency = "daily" | "weekly" | "custom";
export type Theme = "light" | "dark";
export type HabitCategory =
  | "health"
  | "fitness"
  | "productivity"
  | "mindfulness"
  | "learning"
  | "finance"
  | "personal";

export interface Habit {
  id: string;
  title: string;
  description?: string;
  frequency: Frequency;
  targetDays: number[];
  category: HabitCategory;
  createdAt: string;
  completedDates: string[];
}

export interface HabitsState {
  items: Habit[];
  status: "idle" | "loading" | "failed";
}
