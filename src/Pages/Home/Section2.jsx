import { Box, Container, Grid, Typography } from "@mui/material";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import EnergySavingsLeafOutlinedIcon from "@mui/icons-material/EnergySavingsLeafOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import { motion } from "framer-motion";

export default function FeaturesSection() {
  const features = [
    {
      icon: <WorkspacePremiumOutlinedIcon />,
      title: "HANDCRAFTED QUALITY",
      description: "Artisanal excellence in every single thread.",
    },
    {
      icon: <EnergySavingsLeafOutlinedIcon />,
      title: "ETHICAL FASHION",
      description: "Conscious creation with a global soul.",
    },
    {
      icon: <PublicOutlinedIcon />,
      title: "GLOBAL SHIPPING",
      description: "Elegance delivered to over 150 countries.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
      },
    },
  };

  return (
    <Box
      sx={{
        background: "#FDF2F3",
        py: {
          xs: 5,
          md: 8,
        },
      }}
    >
      <Container maxWidth="xl">
        <Grid
          container
          spacing={4}
          justifyContent="center"
          component={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {features.map((item) => (
            <Grid
              size={{ xs: 12, md: 4 }}
              key={item.title}
              component={motion.div}
              variants={cardVariants}
            >
              <Box
                sx={{
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                {/* Icon */}

                <Box
                  component={motion.div}
                  whileHover={{
                    scale: 1.15,
                    rotate: 8,
                  }}
                  transition={{
                    duration: 0.3,
                  }}
                  sx={{
                    color: "#E30A53",
                    mb: 1.5,

                    "& svg": {
                      fontSize: 34,
                    },
                  }}
                >
                  {item.icon}
                </Box>

                {/* Heading */}

                <Typography
                  component={motion.h3}
                  whileHover={{
                    scale: 1.05,
                  }}
                  sx={{
                    fontFamily: "Roboto",
                    fontWeight: 700,
                    letterSpacing: "0.7px",
                    textTransform: "uppercase",
                    color: "#E30A53",
                    mb: 2,

                    fontSize: {
                      xs: "18px",
                      sm: "20px",
                      md: "24px",
                    },
                  }}
                >
                  {item.title}
                </Typography>

                {/* Description */}

                <Typography
                  sx={{
                    fontFamily: "Roboto",
                    fontWeight: 400,
                    color: "#5B4040",

                    fontSize: {
                      xs: "14px",
                      md: "18px",
                    },

                    lineHeight: "28px",
                    maxWidth: "320px",
                  }}
                >
                  {item.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}