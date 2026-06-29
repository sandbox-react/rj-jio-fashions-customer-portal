import React, { useState } from "react";
import {
  Box,
  Typography,
  Tabs,
  Tab,
} from "@mui/material";

export default function AccountTabs({ onTabChange }) {
  // Safely read user from localStorage
  const storedUser = localStorage.getItem("user");

  let user = {};

  try {
    user =
      storedUser &&
      storedUser !== "undefined" &&
      storedUser !== "null"
        ? JSON.parse(storedUser)
        : {};
  } catch (error) {
    console.error("Invalid user data in localStorage:", error);
    user = {};
  }

  const [value, setValue] = useState(0);

  const tabs = [
    "Dashboard",
    "Order History",
    "Addresses",
    "Payment Methods",
    "Account Settings",
  ];

  const handleChange = (_, newValue) => {
    setValue(newValue);

    if (onTabChange) {
      onTabChange(newValue);
    }
  };

  return (
    <Box sx={{ mb: 5 }}>
      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: 1,
        }}
      >
        Welcome back,{" "}
        {user.full_name || user.name || "User"}
      </Typography>

      <Typography
        sx={{
          color: "#666",
          mb: 4,
        }}
      >
        Manage your orders, profile, and style preferences in your boutique
        dashboard.
      </Typography>

      <Tabs
        value={value}
        onChange={handleChange}
        textColor="inherit"
        TabIndicatorProps={{
          style: {
            backgroundColor: "#C81F4A",
            height: 3,
          },
        }}
        sx={{
          borderBottom: "1px solid #eadede",

          "& .MuiTab-root": {
            textTransform: "uppercase",
            fontWeight: 600,
            fontSize: 14,
            color: "#444",
            minHeight: 55,
            px: 3,
          },

          "& .Mui-selected": {
            color: "#C81F4A !important",
          },
        }}
      >
        {tabs.map((tab) => (
          <Tab key={tab} label={tab} />
        ))}
      </Tabs>
    </Box>
  );
}