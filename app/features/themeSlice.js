import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
  name: "theme",
  initialState: "light", // always safe for SSR
  reducers: {
    setTheme: (state, action) => {
      return action.payload;
    },
    toggleTheme: (state) => {
      return state === "light" ? "dark" : "light";
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
