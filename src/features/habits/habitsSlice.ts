import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Habit, HabitsState } from "../../types";

const initialState: HabitsState = {
  items: [],
  status: "idle",
};

type TogglePayload = {
  id: string;
  date: string;
};

const habitsSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
    addHabit(state, action: PayloadAction<Habit>) {
      state.items.unshift(action.payload);
    },
    removeHabit(state, action: PayloadAction<string>) {
      state.items = state.items.filter((habit) => habit.id !== action.payload);
    },
    updateHabit(state, action: PayloadAction<Habit>) {
      state.items = state.items.map((habit) =>
        habit.id === action.payload.id ? action.payload : habit,
      );
    },
    toggleHabitCompletion(state, action: PayloadAction<TogglePayload>) {
      state.items = state.items.map((habit) => {
        if (habit.id !== action.payload.id) {
          return habit;
        }
        const hasDate = habit.completedDates.includes(action.payload.date);
        return {
          ...habit,
          completedDates: hasDate
            ? habit.completedDates.filter((date) => date !== action.payload.date)
            : [...habit.completedDates, action.payload.date],
        };
      });
    },
  },
});

export const { addHabit, removeHabit, updateHabit, toggleHabitCompletion } =
  habitsSlice.actions;
export default habitsSlice.reducer;
