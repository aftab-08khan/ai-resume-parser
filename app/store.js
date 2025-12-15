import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "@/app/features/themeSlice";
export const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});
