import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import BoltIcon from "@mui/icons-material/Bolt";

import { motion } from "framer-motion";
import { getData } from "../../Axios/axios";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function HeroSection() {
  const [bannerImage, setBannerImage] = useState("");

  const [cmsData, setCmsData] = useState({
    title: "",
    content: "",
  });

  const fetchBanner = async () => {
    try {
      const response = await getData("/public/banners/1");

      if (response?.success) {
        setBannerImage(response.data.image_url);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchContent = async () => {
    try {
      const response = await getData("/public/cms/home1");

      if (response?.success) {
        setCmsData({
          title: response.data.title,
          content: response.data.content,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBanner();
    fetchContent();
  }, []);

  return (
    <Box
      component={motion.div}
      initial={{
        opacity: 0,
        scale: 1.05,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 1.2,
      }}
      sx={{
        position: "relative",
        minHeight: {
          xs: "600px",
          sm: "650px",
          md: "700px",
        },
        backgroundColor: "#111",
        backgroundImage: bannerImage
          ? `url(${bannerImage})`
          : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        overflow: "hidden",
      }}
    >
      {/* Overlay */}

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(20,0,10,.20) 0%, rgba(40,0,20,.50) 45%, rgba(60,20,0,.85) 100%)",
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
        }}
      >
        {/* Top Badges */}

        <Stack
          component={motion.div}
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          direction={{
            xs: "column",
            md: "row",
          }}
          spacing={2}
          sx={{
            pt: 3,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <BadgeItem
            icon={<AutoAwesomeIcon />}
            text="1500+ New Products Added Weekly"
          />

          <BadgeItem
            icon={<LocalFireDepartmentIcon />}
            text="Top Trending Styles"
          />

          <BadgeItem
            icon={<BoltIcon />}
            text="View Your Personalized Favorites"
          />
        </Stack>

        {/* Hero Content */}

        <Box
          sx={{
            display: "flex",
            justifyContent: {
              xs: "center",
              md: "flex-end",
            },
            alignItems: "center",
            minHeight: {
              xs: "500px",
              md: "620px",
            },
            textAlign: {
              xs: "center",
              md: "left",
            },
          }}
        >
          <Box
            component={motion.div}
            initial={{
              opacity: 0,
              x: 80,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
            }}
            sx={{
              maxWidth: 650,
            }}
          >
            {/* Small Heading */}

            <Typography
              component={motion.p}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              sx={{
                color: "#FFFFFF",
                fontFamily: "Roboto",
                fontWeight: 700,
                letterSpacing: "4px",
                textTransform: "uppercase",
                mb: 2,
                fontSize: {
                  xs: "12px",
                  sm: "14px",
                  md: "16px",
                },
              }}
            >
              New Season Arrival
            </Typography>

            {/* Title */}

            <Typography
              component={motion.h1}
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
                delay: 0.3,
              }}
              sx={{
                fontFamily: "Roboto",
                fontWeight: 700,
                fontSize: {
                  xs: "36px",
                  sm: "48px",
                  md: "64px",
                },
                lineHeight: {
                  xs: "44px",
                  sm: "56px",
                  md: "72px",
                },
                letterSpacing: "-1.28px",
                background:
                  "linear-gradient(90deg, #E30A53 0%, #FA8A4F 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                mb: 3,
              }}
            >
              {cmsData.title}
            </Typography>

            {/* Content */}

            <Typography
              component={motion.p}
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
                delay: 0.5,
              }}
              sx={{
                color: "#FFFFFF",
                opacity: 0.95,
                mb: 5,
                whiteSpace: "pre-line",
                fontFamily: "Roboto",
                fontWeight: 400,
                lineHeight: 1.8,
                fontSize: {
                  xs: "16px",
                  md: "22px",
                },
              }}
            >
              {cmsData.content}
            </Typography>

            {/* Buttons */}

            <Stack
              component={motion.div}
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.8,
              }}
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={2}
              justifyContent={{
                xs: "center",
                md: "flex-start",
              }}
            >
              <Button
                component={motion.button}
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                variant="contained"
                sx={{
                  height: 56,
                  px: 5,
                  fontWeight: 700,
                  borderRadius: 0,
                  background:
                    "linear-gradient(90deg,#ED145B,#FF8C42)",
                  "&:hover": {
                    background:
                      "linear-gradient(90deg,#ED145B,#FF8C42)",
                  },
                }}
              >
                EXPLORE COLLECTION
              </Button>

              <Button
                component={motion.button}
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                variant="outlined"
                sx={{
                  height: 56,
                  px: 5,
                  borderRadius: 0,
                  border: "2px solid #FFFFFF",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  "&:hover": {
                    borderColor: "#FFFFFF",
                    backgroundColor:
                      "rgba(255,255,255,0.05)",
                  },
                }}
              >
                SHOP NOW
              </Button>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

function BadgeItem({ icon, text }) {
  return (
    <Box
      component={motion.div}
      variants={fadeUp}
      whileHover={{
        scale: 1.05,
        y: -5,
      }}
      sx={{
        minWidth: {
          md: 250,
        },
        px: 3,
        py: 1.5,
        borderRadius: "12px",
        color: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
        fontWeight: 600,
        background:
          "linear-gradient(90deg,#ED145B,#FF8C42)",
        textAlign: "center",
      }}
    >
      {icon}

      <Typography
        sx={{
          fontSize: {
            xs: 13,
            md: 15,
          },
        }}
      >
        {text}
      </Typography>
    </Box>
  );
}