import { combineReducers } from "@reduxjs/toolkit";
import habitsReducer from "../features/habits/habitsSlice";
import themeReducer from "../features/settings/themeSlice";

export const rootReducer = combineReducers({
  habits: habitsReducer,
  theme: themeReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
