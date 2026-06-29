import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
} from "@mui/material";
import { motion } from "framer-motion";
import { getData } from "../../Axios/axios";

export default function Section7() {
  const [banner, setBanner] = useState(null);
  const [cms, setCms] = useState(null);

  const fetchBanner = async () => {
    try {
      const response = await getData("/public/banners/6");

      if (response?.success) {
        setBanner(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchContent = async () => {
    try {
      const response = await getData("/public/cms/home2");

      if (response?.success) {
        setCms(response.data);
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
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      sx={{
        background: "#F0EDED",
        py: {
          xs: 6,
          md: 10,
        },
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "1fr 1fr",
            },
            gap: {
              xs: 5,
              lg: 8,
            },
            alignItems: "center",
          }}
        >
          {/* LEFT CONTENT */}

          <Box
            component={motion.div}
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            <Typography
              sx={{
                color: "#5B4040",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "6px",
                textTransform: "uppercase",
                mb: 3,
              }}
            >
              Seasonal Spotlight
            </Typography>

            <Typography
              sx={{
                color: "#E30A53",
                fontFamily: "Roboto",
                fontWeight: 700,
                fontSize: {
                  xs: "42px",
                  md: "64px",
                },
                lineHeight: 1.1,
                mb: 4,
              }}
            >
              {cms?.title || "Festive Radiance"}
            </Typography>

            <Typography
              sx={{
                color: "#5B4040",
                fontSize: {
                  xs: "18px",
                  md: "22px",
                },
                lineHeight: "42px",
                whiteSpace: "pre-line",
                maxWidth: 650,
                mb: 6,
                textAlign: "left",
              }}
            >
              {cms?.content}
            </Typography>

            {/* STATS */}

            <Box
              sx={{
                display: "flex",
                gap: 10,
                mb: 6,
                flexWrap: "wrap",
              }}
            >
              <Box
                component={motion.div}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.3,
                  duration: 0.6,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "52px",
                    fontWeight: 700,
                    color: "#222",
                  }}
                >
                  200+
                </Typography>

                <Typography
                  sx={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#5B4040",
                    textTransform: "uppercase",
                  }}
                >
                  Exclusive Designs
                </Typography>
              </Box>

              <Box
                component={motion.div}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.5,
                  duration: 0.6,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "52px",
                    fontWeight: 700,
                    color: "#222",
                  }}
                >
                  15
                </Typography>

                <Typography
                  sx={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#5B4040",
                    textTransform: "uppercase",
                  }}
                >
                  Heritage Weaves
                </Typography>
              </Box>
            </Box>

            <motion.div
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.96,
              }}
            >
              <Button
                variant="contained"
                sx={{
                  width: 280,
                  height: 64,
                  borderRadius: 0,
                  textTransform: "uppercase",
                  fontWeight: 700,
                  letterSpacing: "2px",
                  background:
                    "linear-gradient(90deg,#E30A53 0%,#FA8A4F 100%)",

                  "&:hover": {
                    background:
                      "linear-gradient(90deg,#E30A53 0%,#FA8A4F 100%)",
                  },
                }}
              >
                Shop Festive Looks
              </Button>
            </motion.div>
          </Box>

          {/* RIGHT IMAGE */}

          <Box
            component={motion.div}
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            sx={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            {banner?.image_url && (
              <Box
                component={motion.img}
                whileHover={{
                  scale: 1.03,
                }}
                transition={{
                  duration: 0.4,
                }}
                src={banner.image_url}
                alt={banner.title}
                sx={{
                  width: "100%",
                  maxWidth: "850px",
                  height: "auto",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}