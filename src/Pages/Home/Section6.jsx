import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
} from "@mui/material";
import { motion } from "framer-motion";
import { getData } from "../../Axios/axios";

export default function Coupon() {
  const [coupon, setCoupon] = useState(null);

  const fetchCoupons = async () => {
    try {
      const response = await getData("/public/coupon/1");

      if (response?.success) {
        setCoupon(response.data);
      }
    } catch (error) {
      console.error("Error fetching coupon:", error);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
      }}
    >
      <Box
        sx={{
          width: "100%",
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(90deg, #D93249 0%, #F98950 100%)",
          px: {
            xs: 3,
            sm: 5,
            md: 6,
          },
          py: {
            xs: 4,
            md: 5,
          },
        }}
      >
        {/* Animated Glow */}

        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            width: 300,
            height: 300,
            borderRadius: "50%",
            background:
              "rgba(255,255,255,0.08)",
            filter: "blur(60px)",
            top: "-120px",
            right: "-80px",
          }}
        />

        <Box
          sx={{
            maxWidth: "1600px",
            mx: "auto",
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 3,
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* Left Content */}

          <motion.div
            initial={{
              opacity: 0,
              x: -60,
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
          >
            <Box
              sx={{
                textAlign: {
                  xs: "center",
                  md: "left",
                },
              }}
            >
              <Typography
                sx={{
                  color: "#FFFFFF",
                  fontFamily: "Roboto",
                  fontWeight: 700,
                  fontSize: {
                    xs: "28px",
                    md: "34px",
                  },
                  lineHeight: "42px",
                  mb: 1,
                }}
              >
                {coupon?.code}: {coupon?.discount_value}% OFF
              </Typography>

              <Typography
                sx={{
                  color: "#FFFFFF",
                  fontFamily: "Roboto",
                  fontWeight: 400,
                  fontSize: {
                    xs: "14px",
                    md: "16px",
                  },
                  lineHeight: "24px",
                  opacity: 0.95,
                }}
              >
                Join the JIO Inner Circle and unlock
                early access to our Festive Sale.
              </Typography>
            </Box>
          </motion.div>

          {/* Right Buttons */}

          <motion.div
            initial={{
              opacity: 0,
              x: 60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
          >
            <Box
              sx={{
                display: "flex",
                gap: 2,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <motion.div
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
              >
                <Button
                  variant="contained"
                  sx={{
                    width: 170,
                    height: 52,
                    borderRadius: 0,
                    background: "#FFFFFF",
                    color: "#D93249",
                    fontWeight: 700,
                    fontSize: "14px",
                    letterSpacing: "2px",
                    boxShadow: "none",

                    "&:hover": {
                      background: "#FFFFFF",
                      boxShadow: "none",
                    },
                  }}
                >
                  JOIN NOW
                </Button>
              </motion.div>

              <motion.div
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
              >
                <Button
                  variant="outlined"
                  sx={{
                    width: 170,
                    height: 52,
                    borderRadius: 0,
                    border:
                      "2px solid #FFFFFF",
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "14px",
                    letterSpacing: "2px",

                    "&:hover": {
                      border:
                        "2px solid #FFFFFF",
                      background:
                        "rgba(255,255,255,0.08)",
                    },
                  }}
                >
                  CLAIM CODE
                </Button>
              </motion.div>
            </Box>
          </motion.div>
        </Box>
      </Box>
    </motion.div>
  );
}