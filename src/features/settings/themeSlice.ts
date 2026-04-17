import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Theme } from "../../types";

type ThemeState = {
  activeTheme: Theme;
};

const initialState: ThemeState = {
  activeTheme: "dark",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<Theme>) {
      state.activeTheme = action.payload;
    },
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;
