import { Box, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";

export default function TestimonialQuote() {
  return (
    <Box
      sx={{
        background: "#FBF9F8",
        py: {
          xs: 8,
          md: 14,
        },
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        <Box
          component={motion.div}
          initial={{
            opacity: 0,
            y: 60,
            scale: 0.95,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.5,
          }}
          transition={{
            duration: 1,
            ease: "easeOut",
          }}
        >
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontWeight: 600,
              fontStyle: "italic",
              fontSize: {
                xs: "24px",
                sm: "32px",
                md: "40px",
              },
              lineHeight: {
                xs: "34px",
                sm: "40px",
                md: "48px",
              },
              letterSpacing: "0px",
              textAlign: "center",
              verticalAlign: "middle",
              color: "#000",
              maxWidth: "1200px",
              mx: "auto",
            }}
          >
            "JIO Fashions doesn't just sell clothes; they curate
            confidence. My bridal lehenga was a masterpiece that felt
            like a second skin."
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}