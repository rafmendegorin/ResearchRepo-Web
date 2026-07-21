import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";

const BRAND_COLOR = "#08397C";

/**
 * Shared loading indicator used across pages/components so every
 * data fetch or async action shows the same visual feedback instead
 * of a blank screen or plain "Loading..." text.
 *
 * - `fullScreen`: covers the viewport (route/page-level loads, e.g. auth gate).
 * - default: centered inline block, sized to fill its parent container
 *   (list/table sections, dashboards, dialogs).
 */
const LoadingIndicator = ({
  message = "Loading...",
  fullScreen = false,
  size = 48,
  minHeight = "200px",
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        width: "100%",
        height: fullScreen ? "100vh" : "100%",
        minHeight: fullScreen ? "100vh" : minHeight,
        backgroundColor: fullScreen ? "#FFFFFF" : "transparent",
      }}
    >
      <CircularProgress size={size} sx={{ color: BRAND_COLOR }} />
      {message && (
        <Typography
          sx={{
            fontFamily: "Montserrat, sans-serif",
            color: BRAND_COLOR,
            fontSize: "1rem",
          }}
        >
          {message}
        </Typography>
      )}
    </Box>
  );
};

export default LoadingIndicator;
