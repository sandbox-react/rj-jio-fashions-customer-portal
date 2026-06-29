import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import { getData } from "../../Axios/axios";

export default function Footer() {
  const [banner, setBanner] = useState(null);

  const fetchImages = async () => {
    try {
      const response = await getData("/public/banners/7");

      if (response?.success) {
        setBanner(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  return (
    <Box
      sx={{
        background: "#F6F3F2",
        py: {
          xs: 8,
          md: 10,
        },
        overflow: "hidden",
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}

        <Typography
          component={motion.h2}
          initial={{
            opacity: 0,
            y: -40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          sx={{
            textAlign: "center",
            color: "#C8234A",
            fontFamily: "Roboto",
            fontWeight: 700,
            fontSize: {
              xs: "32px",
              md: "48px",
            },
            lineHeight: "56px",
            mb: 1,
          }}
        >
          Shop The Look
        </Typography>

        {/* Subtitle */}

        <Typography
          component={motion.p}
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.2,
            duration: 0.7,
          }}
          sx={{
            textAlign: "center",
            color: "#6B5555",
            fontFamily: "Roboto",
            fontWeight: 400,
            fontSize: "18px",
            mb: 6,
          }}
        >
          Follow us @JIOFashions for daily inspiration.
        </Typography>

        {/* Banner Image */}

        {banner?.image_url && (
          <Box
            component={motion.img}
            src={banner.image_url}
            alt={banner.title}
            initial={{
              opacity: 0,
              scale: 0.92,
              y: 60,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.02,
            }}
            sx={{
              width: "100%",
              display: "block",
              objectFit: "contain",
              cursor: "pointer",
            }}
          />
        )}
      </Container>
    </Box>
  );
}