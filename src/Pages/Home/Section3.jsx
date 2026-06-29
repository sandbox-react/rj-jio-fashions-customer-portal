import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import { getData } from "../../Axios/axios";

export default function Categories() {
  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    try {
      const response = await getData("/public/categories");

      if (response?.success) {
        setCategories(response.data || []);
      }
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <Box
      sx={{
        background: "#FBF9F8",
        py: {
          xs: 6,
          md: 10,
        },
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontWeight: 600,
              fontSize: {
                xs: "28px",
                sm: "34px",
                md: "40px",
              },
              lineHeight: {
                xs: "36px",
                sm: "42px",
                md: "48px",
              },
              letterSpacing: "0px",
              color: "#E30A53",
              verticalAlign: "middle",
              mb: 1,
              textAlign: "left",
            }}
          >
            Curated Categories
          </Typography>

          <Typography
            sx={{
              color: "#6A6A6A",
              fontSize: {
                xs: "14px",
                md: "18px",
              },
              mb: 5,
              textAlign: "left",
            }}
          >
            Find your perfect fit for every occasion.
          </Typography>
        </motion.div>

        {/* Categories */}

        <Box
          sx={{
            display: "flex",
            gap: 3,
            overflowX: "auto",
            overflowY: "hidden",
            pb: 2,

            scrollbarWidth: "none",
            msOverflowStyle: "none",

            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          {categories.map((category, index) => (
            <Box
              component={motion.div}
              key={category.id}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              whileHover={{
                y: -8,
              }}
              sx={{
                minWidth: {
                  xs: 180,
                  sm: 200,
                  md: 220,
                },
                flexShrink: 0,
                textAlign: "center",
              }}
            >
              <Box
                component={motion.img}
                src={category.image_url}
                alt={category.name}
                whileHover={{
                  scale: 1.05,
                }}
                transition={{
                  duration: 0.4,
                }}
                style={{
                  width: "100%",
                  height: window.innerWidth < 900 ? 250 : 320,
                  objectFit: "cover",
                  borderRadius: "4px",
                }}
              />

              <Typography
                sx={{
                  mt: 2,
                  color: "#5B4040",
                  fontFamily: "Roboto",
                  fontWeight: 500,
                  fontSize: "18px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                }}
              >
                {category.name}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}