import React from "react";
import { Box, Typography } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";

const steps = ["BAG", "SHIPPING", "PAYMENT", "REVIEW"];

export default function CustomStepper({ activeStep = 0 }) {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        py: 4,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        {steps.map((step, index) => (
          <Box key={step} sx={{ display: "flex", alignItems: "center" }}>
            {/* STEP */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: 22,
                  height: 22,
                  borderRadius: 3, // small rounding to make it square-like
                  bgcolor: index <= activeStep ? "#C81F4A" : "#F3F3F3",
                  color: index <= activeStep ? "#fff" : "#A8A8A8",
                  fontSize: "11px",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                aria-hidden
              >
                {index < activeStep ? (
                  <CheckIcon sx={{ fontSize: 14 }} />
                ) : (
                  index + 1
                )}
              </Box>

              <Typography
                sx={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: index === activeStep ? "#C81F4A" : "#B8AFAF",
                  letterSpacing: "0.5px",
                }}
              >
                {step}
              </Typography>
            </Box>

            {/* CONNECTOR */}
            {index !== steps.length - 1 && (
              <Box
                sx={{
                  width: 42,
                  height: "1px",
                  bgcolor: "#E8DADA",
                  mx: 3,
                  position: "relative",
                }}
              >
                {/* show a filled connector for completed steps */}
                {index < activeStep && (
                  <Box
                    sx={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      height: "1px",
                      width: "100%",
                      bgcolor: "#C81F4A",
                    }}
                  />
                )}

                {/* underline marker for the active step */}
                {index === activeStep && (
                  <Box
                    sx={{
                      position: "absolute",
                      left: 0,
                      bottom: -12,
                      width: "100%",
                      height: "2px",
                      bgcolor: "#C81F4A",
                    }}
                  />
                )}
              </Box>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
}