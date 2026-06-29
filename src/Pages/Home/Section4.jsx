import {
  Box,
  Container,
  Typography,
} from "@mui/material";
import { getData } from "../../Axios/axios";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const MotionBox = motion(Box);

export default function CuratorsChoice() {
  const [banners, setBanners] = useState([]);

  const fetchImages = async () => {
    try {
      const responses = await Promise.all([
        getData("/public/banners/2"),
        getData("/public/banners/3"),
        getData("/public/banners/4"),
        getData("/public/banners/5"),
      ]);

      const bannerData = responses.map(
        (item) => item?.data
      );

      setBanners(bannerData);
    } catch (error) {
      console.error("Error fetching banners:", error);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 60,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <Box
      sx={{
        py: 10,
        background: "#fff",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}

        <MotionBox
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <Typography
            sx={{
              textAlign: "center",
              fontFamily: "Roboto",
              fontWeight: 700,
              fontSize: {
                xs: "32px",
                md: "56px",
              },
              color: "#E30A53",
              mb: 2,
            }}
          >
            The Curator&apos;s Choice
          </Typography>

          <Typography
            sx={{
              textAlign: "center",
              color: "#5B4040",
              fontSize: "18px",
              mb: 7,
            }}
          >
            Discover themed stories told through exquisite fabrics and
            masterful tailoring.
          </Typography>
        </MotionBox>

        {/* Main Grid */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "1fr 1fr",
            },
            gap: "20px",
          }}
        >
          {/* LEFT BIG CARD */}

          <MotionBox
            initial={{
              opacity: 0,
              x: -80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
            }}
            whileHover={{
              y: -8,
            }}
            sx={{
              position: "relative",
              height: {
                xs: "500px",
                lg: "700px",
              },
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            <Box
              component="img"
              src={banners[0]?.image_url || ""}
              alt={banners[0]?.title || "Silk Heritage"}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform .8s ease",

                "&:hover": {
                  transform: "scale(1.08)",
                },
              }}
            />

            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,.65), transparent)",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                left: 30,
                bottom: 30,
                color: "#fff",
              }}
            >
              <Typography
                sx={{
                  fontSize: {
                    xs: "32px",
                    md: "48px",
                  },
                  fontWeight: 700,
                }}
              >
                {banners[0]?.title || "Silk Heritage"}
              </Typography>

              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "1px",
                }}
              >
                SHOP COLLECTION
              </Typography>
            </Box>
          </MotionBox>

          {/* RIGHT SIDE */}

          <Box
            sx={{
              display: "grid",
              gridTemplateRows: {
                xs: "400px auto",
                lg: "340px 340px",
              },
              gap: "20px",
            }}
          >
            {/* TOP RIGHT */}

            <MotionBox
              initial={{
                opacity: 0,
                x: 80,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              whileHover={{
                y: -6,
              }}
              sx={{
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
              }}
            >
              <Box
                component="img"
                src={banners[1]?.image_url || ""}
                alt={banners[1]?.title || "Modern Couture"}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform .8s ease",

                  "&:hover": {
                    transform: "scale(1.08)",
                  },
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,.55), transparent)",
                }}
              />

              <Typography
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: {
                    xs: "28px",
                    md: "42px",
                  },
                  textAlign: "center",
                }}
              >
                {banners[1]?.title || "Modern Couture"}
              </Typography>
            </MotionBox>

            {/* Bottom Two */}

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "1fr 1fr",
                },
                gap: "20px",
              }}
            >
              {/* Card 3 */}

              <MotionBox
                initial={{
                  opacity: 0,
                  y: 80,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.3,
                }}
                whileHover={{
                  y: -6,
                }}
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  cursor: "pointer",
                  minHeight: 320,
                }}
              >
                <Box
                  component="img"
                  src={banners[2]?.image_url || ""}
                  alt={banners[2]?.title || "Pastel Dreams"}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform .8s ease",

                    "&:hover": {
                      transform: "scale(1.08)",
                    },
                  }}
                />

                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,.45), transparent)",
                  }}
                />

                <Typography
                  sx={{
                    position: "absolute",
                    left: 20,
                    bottom: 20,
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: "18px",
                  }}
                >
                  {banners[2]?.title || "Pastel Dreams"}
                </Typography>
              </MotionBox>

              {/* Card 4 */}

              <MotionBox
                initial={{
                  opacity: 0,
                  y: 80,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.45,
                }}
                whileHover={{
                  y: -6,
                }}
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  cursor: "pointer",
                  minHeight: 320,
                }}
              >
                <Box
                  component="img"
                  src={banners[3]?.image_url || ""}
                  alt={banners[3]?.title || "Heirloom Jewels"}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform .8s ease",

                    "&:hover": {
                      transform: "scale(1.08)",
                    },
                  }}
                />

                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,.45), transparent)",
                  }}
                />

                <Typography
                  sx={{
                    position: "absolute",
                    left: 20,
                    bottom: 20,
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: "18px",
                  }}
                >
                  {banners[3]?.title || "Heirloom Jewels"}
                </Typography>
              </MotionBox>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}