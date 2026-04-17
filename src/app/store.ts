import { configureStore } from "@reduxjs/toolkit";
import { rootReducer, type RootState } from "./rootReducer";
import { loadState, saveState } from "../utils/storage";

const preloadedState = loadState();

export const store = configureStore({
  reducer: rootReducer,
  preloadedState,
});

let saveTimeout: ReturnType<typeof setTimeout> | undefined;
store.subscribe(() => {
  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }
  saveTimeout = setTimeout(() => {
    const state: RootState = store.getState();
    saveState({
      habits: state.habits,
      theme: state.theme,
    });
  }, 500);
});

export type AppDispatch = typeof store.dispatch;
