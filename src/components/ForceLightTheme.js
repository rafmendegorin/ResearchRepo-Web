import React from "react";
import { ThemeProvider } from "@mui/material";
import { lightTheme } from "../theme";

// Admin dashboards embed external BI iframes and are intentionally excluded
// from dark mode support — this pins them (and their Navbar) to light mode
// regardless of the user's site-wide theme preference.
const ForceLightTheme = ({ children }) => (
  <ThemeProvider theme={lightTheme}>{children}</ThemeProvider>
);

export default ForceLightTheme;
