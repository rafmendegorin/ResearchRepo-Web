import React from "react";
import { Box, Typography } from "@mui/material";
import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";

const EmptyState = ({ icon: Icon = InboxOutlinedIcon, title, description, action }) => (
  <Box
    sx={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      padding: 4,
      minHeight: "12rem",
    }}
  >
    <Icon sx={{ fontSize: "3rem", color: "#0A438F", opacity: 0.35, mb: 1.5 }} />
    <Typography
      variant='h6'
      sx={{
        fontFamily: "Montserrat, sans-serif",
        fontWeight: 600,
        color: "#08397C",
        fontSize: { xs: "0.9rem", md: "1.1rem" },
        mb: description ? 0.5 : 0,
      }}
    >
      {title}
    </Typography>
    {description && (
      <Typography
        variant='body2'
        sx={{
          fontFamily: "Montserrat, sans-serif",
          color: "#8B8B8B",
          maxWidth: "24rem",
          fontSize: { xs: "0.75rem", md: "0.85rem" },
        }}
      >
        {description}
      </Typography>
    )}
    {action && <Box sx={{ mt: 2.5 }}>{action}</Box>}
  </Box>
);

export default EmptyState;
