import type { RootState } from "../app/rootReducer";
import type { Habit } from "../types";

const STORAGE_KEY = "habitforge_state";

export function loadState(): Partial<RootState> | undefined {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return undefined;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<RootState>;
    if (!parsed.habits?.items) {
      return parsed;
    }

    const normalizedItems: Habit[] = parsed.habits.items.map((habit) => ({
      ...habit,
      category: habit.category ?? "productivity",
    }));

    return {
      ...parsed,
      habits: {
        ...parsed.habits,
        items: normalizedItems,
      },
    };
  } catch {
    return undefined;
  }
}

export function saveState(state: Partial<RootState>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
