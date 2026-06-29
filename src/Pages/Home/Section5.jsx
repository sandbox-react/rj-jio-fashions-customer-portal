import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Chip,
} from "@mui/material";
import { motion } from "framer-motion";

import { getData } from "../../Axios/axios";

export default function LatestProducts() {
  const [products, setProducts] = useState([]);

  const fetchLatestProducts = async () => {
    try {
      const response = await getData("/public/products/latest");

      if (response?.success) {
        setProducts(response.data || []);
      }
    } catch (error) {
      console.error("Error fetching latest products:", error);
    }
  };

  useEffect(() => {
    fetchLatestProducts();
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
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
        py: 8,
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Typography
            sx={{
              fontFamily: "Roboto",
              fontWeight: 700,
              fontSize: {
                xs: "32px",
                md: "56px",
              },
              color: "#E30A53",
              mb: 5,
            }}
          >
            New Arrivals
          </Typography>
        </motion.div>

        {/* Horizontal Scroll Products */}

        <Box
          component={motion.div}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          sx={{
            display: "flex",
            gap: 3,
            overflowX: "auto",
            overflowY: "hidden",
            pb: 2,

            scrollbarWidth: "none",

            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          {products.length > 0 ? (
            products.map((product) => (
              <Box
                key={product.id}
                component={motion.div}
                variants={cardVariants}
                whileHover={{
                  y: -10,
                }}
                transition={{
                  duration: 0.3,
                }}
              >
                <Card
                  elevation={0}
                  sx={{
                    minWidth: {
                      xs: "260px",
                      sm: "280px",
                      md: "300px",
                    },
                    flexShrink: 0,
                    background: "transparent",
                    borderRadius: 0,
                  }}
                >
                  {/* Image */}

                  <Box
                    sx={{
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {product?.image_url ? (
                      <CardMedia
                        component={motion.img}
                        whileHover={{
                          scale: 1.08,
                        }}
                        transition={{
                          duration: 0.5,
                        }}
                        image={product.image_url}
                        src={product.image_url}
                        alt={product.name}
                        sx={{
                          width: "100%",
                          height: 420,
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <Box
                        sx={{
                          width: "100%",
                          height: 420,
                          bgcolor: "#f3f3f3",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        No Image
                      </Box>
                    )}

                    <Chip
                      label="NEW"
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 12,
                        left: 12,
                        bgcolor: "#E30A53",
                        color: "#fff",
                        borderRadius: 0,
                        fontWeight: 700,
                      }}
                    />
                  </Box>

                  {/* Content */}

                  <CardContent
                    sx={{
                      px: 0,
                      pt: 2,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: 1,
                      }}
                    >
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: "22px",
                          color: "#333",
                          flex: 1,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {product.name}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#E30A53",
                          fontWeight: 700,
                          fontSize: "20px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        ₹
                        {Number(
                          product.sale_price ||
                            product.price ||
                            0
                        ).toLocaleString("en-IN")}
                      </Typography>
                    </Box>

                    <Typography
                      sx={{
                        mt: 1,
                        color: "#666",
                        fontSize: "16px",
                      }}
                    >
                      {typeof product.category === "object"
                        ? product.category?.name
                        : product.category_name ||
                          product.category ||
                          "Fashion Collection"}
                    </Typography>
                  </CardContent>
                </Card>
              </Box>
            ))
          ) : (
            <Typography
              sx={{
                width: "100%",
                textAlign: "center",
                color: "#777",
                py: 5,
              }}
            >
              No Products Found
            </Typography>
          )}
        </Box>
      </Container>
    </Box>
  );
}