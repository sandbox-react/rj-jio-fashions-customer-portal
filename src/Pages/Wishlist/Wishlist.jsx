import React, { useEffect, useState } from "react";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardMedia,
    CardContent,
    IconButton,
    Button,
    Snackbar,
    Alert,
    CircularProgress,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";

import { getData, deleteData, postData } from "../../Axios/axios";

export default function Wishlist() {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const fetchWishlist = async () => {
        try {
            setLoading(true);

            const response = await getData("/user/wishlist");

            console.log("Wishlist Response:", response);

            if (response?.success) {
                setWishlist(response.data || []);
            }
        } catch (error) {
            console.log(error);

            setSnackbar({
                open: true,
                message: "Failed to fetch wishlist",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, []);

    const removeWishlist = async (productId) => {
        try {
            const response = await deleteData(
                `/user/wishlist/${productId}`
            );

            setWishlist((prev) =>
                prev.filter(
                    (item) => item.product_id !== productId
                )
            );

            setSnackbar({
                open: true,
                message:
                    response?.message ||
                    "Removed from wishlist",
                severity: "success",
            });
        } catch (error) {
            console.log(error);

            setSnackbar({
                open: true,
                message: "Failed to remove item",
                severity: "error",
            });
        }
    };

    const getImageUrl = (product) => {
        return (
            product?.main_image_url ||
            "/placeholder.jpg"
        );
    };

    if (loading) {
        return (
            <Box
                sx={{
                    minHeight: "70vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    const addToCart = async (product) => {
        try {
            const variantId = product?.variants?.[0]?.id;

            if (!variantId) {
                return setSnackbar({
                    open: true,
                    message: "Product variant not found",
                    severity: "error",
                });
            }

            const payload = {
                product_id: product.id,
                variant_id: variantId,
                quantity: 1,
            };

            const response = await postData(
                "/user/cart",
                payload
            );

            setSnackbar({
                open: true,
                message:
                    response?.message ||
                    "Product added to cart",
                severity: "success",
            });

        } catch (error) {
            console.log(error);

            setSnackbar({
                open: true,
                message:
                    error?.response?.data?.message ||
                    "Failed to add product to cart",
                severity: "error",
            });
        }
    };

    return (
        <Container
            maxWidth="xl"
            sx={{
                py: 6,
                bgcolor: "#fff",
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 5,
                    alignItems: "center",
                }}
            >
                <Box>
                    <Typography
                        sx={{
                            fontSize: 13,
                            letterSpacing: 3,
                            color: "#333",
                            mb: 1,
                        }}
                    >
                        YOUR CURATED SELECTION
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 48,
                            fontWeight: 700,
                            color: "#C81F4A",
                        }}
                    >
                        The Wishlist
                    </Typography>
                </Box>

                
            </Box>

            {/* Empty State */}
            {wishlist.length === 0 && (
                <Box
                    sx={{
                        textAlign: "center",
                        py: 10,
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 26,
                            fontWeight: 600,
                        }}
                    >
                        Your wishlist is empty
                    </Typography>
                </Box>
            )}

            {/* Products */}
            <Grid container spacing={3}>
                {wishlist.map((item) => {
                    const product = item.product;

                    const price =
                        product?.discount_price ||
                        product?.base_price ||
                        product?.variants?.[0]?.price ||
                        0;

                    return (
                        <Grid
                            size={{
                                xs: 12,
                                sm: 6,
                                md: 4,
                                lg: 3,
                            }}
                            key={item.id}
                        >
                            <Card
                                elevation={0}
                                sx={{
                                    position: "relative",
                                }}
                            >
                                <IconButton
                                    onClick={() =>
                                        removeWishlist(product.id)
                                    }
                                    sx={{
                                        position: "absolute",
                                        top: 10,
                                        right: 10,
                                        zIndex: 5,
                                        bgcolor:
                                            "rgba(255,255,255,0.9)",
                                    }}
                                >
                                    <CloseIcon />
                                </IconButton>
                                <CardMedia
                                    component="img"
                                    image={product?.main_image_url}
                                    alt={product?.name}
                                    sx={{
                                        width: "100%",
                                        height: 430,
                                        objectFit: "cover",
                                    }}
                                />

                                <CardContent sx={{ px: 0 }}>
                                    <Typography
                                        sx={{
                                            fontSize: 15,
                                            fontWeight: 500,
                                            minHeight: 48,
                                        }}
                                    >
                                        {product?.name}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "#666",
                                            fontSize: 13,
                                            mb: 1,
                                        }}
                                    >
                                        {product?.category?.name}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "#C81F4A",
                                            fontWeight: 700,
                                        }}
                                    >
                                        ₹
                                        {Number(price).toLocaleString(
                                            "en-IN"
                                        )}
                                    </Typography>

                                    <Button
                                        fullWidth
                                        variant="contained"
                                        onClick={() => addToCart(product)}
                                        sx={{
                                            mt: 2,
                                            height: 48,
                                            borderRadius: 0,
                                            background:
                                                "linear-gradient(90deg,#C81F4A 0%,#FF8A50 100%)",
                                            fontWeight: 700,
                                            letterSpacing: "1px",
                                            boxShadow:
                                                "0 8px 20px rgba(200,31,74,0.20)",

                                            "&:hover": {
                                                background:
                                                    "linear-gradient(90deg,#C81F4A 0%,#FF8A50 100%)",
                                            },
                                        }}
                                    >
                                        ADD TO BAG
                                    </Button>
                                </CardContent>
                            </Card>
                        </Grid>
                    );
                })}
            </Grid>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() =>
                    setSnackbar({
                        ...snackbar,
                        open: false,
                    })
                }
            >
                <Alert
                    severity={snackbar.severity}
                    variant="filled"
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
}