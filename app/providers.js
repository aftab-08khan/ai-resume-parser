"use client";

import { Provider } from "react-redux";
import { store } from "./store";
import ThemeProvider from "./provider/themeProvider";

export function ReduxProvider({ children }) {
  return (
    <Provider store={store}>
      <ThemeProvider>{children}</ThemeProvider>
    </Provider>
  );
}
