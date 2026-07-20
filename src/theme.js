import { createTheme } from "@mui/material";

// Brand accent colors stay constant across modes; only the surfaces/text
// that come from the MUI palette (background.default, background.paper,
// text.primary, etc.) switch between light and dark.
const brand = {
  primary: "#08397C",
  secondary: "#CA031B",
};

export const createAppTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: brand.primary },
      secondary: { main: brand.secondary },
      ...(mode === "dark"
        ? {
            background: { default: "#121212", paper: "#1e1e1e" },
          }
        : {
            background: { default: "#ffffff", paper: "#ffffff" },
          }),
    },
  });

export const lightTheme = createAppTheme("light");
export const darkTheme = createAppTheme("dark");
