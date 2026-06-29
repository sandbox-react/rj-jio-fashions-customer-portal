import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Box,
    Container,
    Typography,
    Grid,
    Button,
    IconButton,
    Divider,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import StarIcon from "@mui/icons-material/Star";
import { getData, postData } from "../../Axios/axios";

export default function ProductDetails() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [selectedImage, setSelectedImage] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");
    const navigate = useNavigate();

    const fetchProduct = async () => {
        try {
            const response = await getData(`/public/products/${id}`);

            if (response?.success) {
                setProduct(response.data);

                setSelectedImage(
                    response.data.main_image_url ||
                    response.data.images?.[0]?.image_url ||
                    ""
                );

                setSelectedSize(
                    response.data.variants?.[0]?.size || ""
                );

                setSelectedColor(
                    response.data.variants?.[0]?.color || ""
                );
            }
        } catch (error) {
            console.log(error);
        }
    };

    const handleAddToCart = async () => {
        const token = localStorage.getItem("token");

        if (!token || token === "null" || token === "undefined") {
            navigate("/login");
            return;
        }

        try {
            if (!selectedVariant) {
                alert("Please select color and size");
                return;
            }

            const payload = {
                product_id: product.id,
                variant_id: selectedVariant.id,
                quantity: 1,
            };

            const response = await postData("/user/cart", payload);

            if (response?.success) {
                alert("Added to cart successfully");
            }
        } catch (error) {
            console.log(error);

            if (error?.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            alert(
                error?.response?.data?.message ||
                error?.message ||
                "Failed to add cart"
            );
        }
    };

    const handleBuyNow = async () => {
        const token = localStorage.getItem("token");

        if (!token || token === "null" || token === "undefined") {
            navigate("/login");
            return;
        }

        try {
            if (!selectedVariant) {
                alert("Please select color and size");
                return;
            }

            const payload = {
                product_id: product.id,
                variant_id: selectedVariant.id,
                quantity: 1,
            };

            const response = await postData("/user/cart", payload);

            if (response?.success) {
                navigate("/cart");
            }
        } catch (error) {
            console.log(error);

            if (error?.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            alert(
                error?.response?.data?.message ||
                error?.message ||
                "Failed to process request"
            );
        }
    };

    useEffect(() => {
        fetchProduct();
    }, [id]);

    if (!product) return null;

    const uniqueSizes = [
        ...new Set(
            product.variants?.map((v) => v.size)
        ),
    ];

    const uniqueColors = [
        ...new Set(
            product.variants?.map((v) => v.color)
        ),
    ];

    const selectedVariant =
        product.variants?.find(
            (variant) =>
                variant.size === selectedSize &&
                variant.color === selectedColor
        ) || null;

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Typography
                sx={{
                    fontSize: 12,
                    color: "#777",
                    mb: 3,
                    textAlign: "left"
                }}
            >
                Home &gt; Sarees &gt; {product.name}
            </Typography>

            <Grid container spacing={4}>
                {/* LEFT SIDE */}
                <Grid size={{ xs: 12, md: 7 }}>
                    <Box
                        sx={{
                            display: "flex",
                            gap: 2,
                        }}
                    >
                        {/* THUMBNAILS */}
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 1,
                            }}
                        >
                            {/* Main Image Thumbnail */}
                            <Box
                                onClick={() =>
                                    setSelectedImage(product.main_image_url)
                                }
                                sx={{
                                    width: 70,
                                    height: 80,
                                    cursor: "pointer",
                                    border:
                                        selectedImage === product.main_image_url
                                            ? "2px solid #C81F4A"
                                            : "1px solid #ddd",
                                    overflow: "hidden",
                                }}
                            >
                                <img
                                    src={product.main_image_url}
                                    alt={product.name}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                    }}
                                />
                            </Box>

                            {/* Additional Images */}
                            {product.images?.map((img) => (
                                <Box
                                    key={img.id}
                                    onClick={() =>
                                        setSelectedImage(img.image_url)
                                    }
                                    sx={{
                                        width: 70,
                                        height: 80,
                                        cursor: "pointer",
                                        border:
                                            selectedImage === img.image_url
                                                ? "2px solid #C81F4A"
                                                : "1px solid #ddd",
                                        overflow: "hidden",
                                    }}
                                >
                                    <img
                                        src={img.image_url}
                                        alt={product.name}
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                        }}
                                    />
                                </Box>
                            ))}
                        </Box>

                        {/* BIG IMAGE */}
                        <Box
                            sx={{
                                flex: 1,
                                position: "relative",
                                width: {
                                    xs: "100%",
                                    sm: 420,
                                    md: 500,
                                    lg: 556,
                                },
                                height: {
                                    xs: 350,
                                    sm: 420,
                                    md: 500,
                                    lg: 556,
                                },
                                borderRadius: 2,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                mx: "auto",
                            }}
                        >
                            

                            <img
                                src={selectedImage}
                                alt={product.name}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "contain",
                                }}
                            />

                           
                        </Box>
                    </Box>
                </Grid>

                {/* RIGHT SIDE */}
                <Grid
                    size={{ xs: 12, md: 5 }}
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "flex-start",
                        textAlign: "left",
                        width: "100%",
                    }}
                >
                    <Typography
                        sx={{
                            fontFamily: "Roboto",
                            fontWeight: 500,
                            fontSize: {
                                xs: "12px",
                                sm: "13px",
                                md: "14px",
                                lg: "14px",
                            },
                            lineHeight: {
                                xs: "18px",
                                sm: "19px",
                                md: "20px",
                                lg: "20px",
                            },
                            letterSpacing: "1.4px",
                            textTransform: "uppercase",
                            color: "#B61333",
                            mb: 2,
                            textAlign: "left",
                            width: "100%",
                        }}
                    >
                        FESTIVE COLLECTION 2024
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: "Roboto",
                            fontWeight: 500,
                            fontSize: {
                                xs: "28px", // Mobile
                                sm: "32px", // Small tablets
                                md: "36px", // Tablets
                                lg: "40px", // Desktop
                                xl: "40px",
                            },
                            lineHeight: {
                                xs: "36px",
                                sm: "40px",
                                md: "44px",
                                lg: "48px",
                            },
                            letterSpacing: "0px",
                            color: "#1B1C1C",
                            textAlign: "left",
                            width: "100%",
                            mb: 1,
                        }}
                    >
                        {product.name}
                    </Typography>


                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-start",
                            gap: 2,
                            mb: 3,
                            width: "100%",
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "Roboto",
                                fontWeight: 500,
                                fontSize: {
                                    xs: "22px", // Mobile
                                    sm: "24px", // Small tablets
                                    md: "27px", // Tablets
                                    lg: "30px", // Desktop
                                    xl: "30px",
                                },
                                lineHeight: {
                                    xs: "28px",
                                    sm: "30px",
                                    md: "34px",
                                    lg: "36px",
                                },
                                letterSpacing: "0px",
                                color: "#B61333",
                                textAlign: "left",
                            }}
                        >
                            ₹{Number(product.discount_price).toLocaleString("en-IN")}
                        </Typography>

                        <Typography
                            sx={{
                                textDecoration: "line-through",
                                color: "#777",
                            }}
                        >
                            ₹
                            {Number(
                                product.base_price
                            ).toLocaleString("en-IN")}
                        </Typography>
                    </Box>

                    <Typography
                        sx={{
                            fontFamily: "Roboto",
                            fontWeight: 500,
                            fontSize: {
                                xs: "14px", // Mobile
                                sm: "15px", // Small tablets
                                md: "16px", // Tablets & Desktop
                                lg: "16px",
                            },
                            lineHeight: {
                                xs: "22px",
                                sm: "24px",
                                md: "26px",
                                lg: "26px",
                            },
                            letterSpacing: "0px",
                            color: "#5B4040",
                            textAlign: "left",
                            width: "100%",
                            mb: {
                                xs: 3,
                                md: 4,
                            },
                        }}
                    >
                        {product.description}
                    </Typography>

                    <Divider sx={{ mb: 3, width: "100%" }} />

                    {/* COLORS */}
                    <Typography
                        sx={{
                            mb: 1,
                            width: "100%",
                            textAlign: "left",
                        }}
                    >
                        Color
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-start",
                            gap: 1.5,
                            mb: 4,
                            width: "100%",
                            flexWrap: "wrap",
                        }}
                    >
                        {uniqueColors.map((color) => (
                            <Box
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                sx={{
                                    width: {
                                        xs: 36,
                                        sm: 38,
                                        md: 40,
                                    },
                                    height: {
                                        xs: 36,
                                        sm: 38,
                                        md: 40,
                                    },
                                    borderRadius: "12px",
                                    bgcolor: color.toLowerCase(),
                                    cursor: "pointer",
                                    transition: "all 0.2s ease-in-out",
                                    border:
                                        selectedColor === color
                                            ? "2px solid #B61333"
                                            : "1px solid #D9D9D9",
                                    boxSizing: "border-box",
                                    "&:hover": {
                                        transform: "scale(1.05)",
                                    },
                                }}
                            />
                        ))}
                    </Box>

                    {/* SIZE */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            width: "100%",
                            mb: 1,
                        }}
                    >
                        <Typography>Select Size</Typography>

                        <Typography
                            sx={{
                                color: "#C81F4A",
                                cursor: "pointer",
                            }}
                        >
                            Size Guide
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "flex-start",
                            gap: 1.5,
                            mb: 4,
                            width: "100%",
                            flexWrap: "wrap",
                        }}
                    >
                        {uniqueSizes.map((size) => (
                            <Button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                disableElevation
                                sx={{
                                    minWidth: {
                                        xs: 70,
                                        sm: 80,
                                        md: 82,
                                    },
                                    height: {
                                        xs: 40,
                                        md: 42,
                                    },
                                    borderRadius: "2px",
                                    textTransform: "none",
                                    fontFamily: "Roboto",
                                    fontWeight: 500,
                                    fontSize: "16px",
                                    backgroundColor: "#fff",
                                    color:
                                        selectedSize === size
                                            ? "#C81F4A"
                                            : "#5B4040",
                                    border:
                                        selectedSize === size
                                            ? "2px solid #C81F4A"
                                            : "1px solid #E6D5D5",
                                    "&:hover": {
                                        backgroundColor: "#fff",
                                        border:
                                            selectedSize === size
                                                ? "2px solid #C81F4A"
                                                : "1px solid #E6D5D5",
                                    },
                                }}
                            >
                                {size}
                            </Button>
                        ))}
                    </Box>


                    {/* {selectedVariant && (
                        <Box
                            sx={{
                                mb: 3,
                                width: "100%",
                                textAlign: "left",
                            }}
                        >
                            <Typography>
                                Color: {selectedColor}
                            </Typography>

                            <Typography>
                                Size: {selectedSize}
                            </Typography>

                            <Typography>
                                SKU: {selectedVariant.sku}
                            </Typography>

                            <Typography>
                                Stock: {selectedVariant.stock_quantity}
                            </Typography>
                        </Box>
                    )} */}

                    <Box
                        sx={{
                            display: "flex",
                            gap: 2,
                            mb: 4,
                            width: "100%",
                        }}
                    >
                        <Button
                            variant="contained"
                            onClick={handleAddToCart}
                            sx={{
                                flex: 1,
                                py: 1.8,
                                background: "linear-gradient(90deg, #B61333 0%, #FA8D4E 100%)",
                                color: "#fff",
                                textTransform: "uppercase",
                                fontFamily: "Roboto",
                                fontWeight: 500,
                                fontSize: {
                                    xs: "14px",
                                    md: "16px",
                                },
                                lineHeight: "20px",
                                borderRadius: "4px",
                                boxShadow: "none",
                                "&:hover": {
                                    background: "linear-gradient(90deg, #B61333 0%, #FA8D4E 100%)",
                                    boxShadow: "none",
                                },
                            }}
                        >
                            ADD TO CART
                        </Button>

                        <Button
                            variant="outlined"
                            onClick={handleBuyNow}
                            sx={{
                                flex: 1,
                                borderColor: "#C81F4A",
                                color: "#C81F4A",
                                py: 1.8,
                                "&:hover": {
                                    borderColor: "#b31b42",
                                    backgroundColor: "#fff5f7",
                                },
                            }}
                        >
                            BUY NOW
                        </Button>
                    </Box>


                    <Box
                        sx={{
                            bgcolor: "#FFF5F5",
                            p: 3,
                            borderRadius: 2,
                            width: "100%",
                            textAlign: "left",
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "Roboto",
                                fontWeight: 500,
                                fontSize: {
                                    xs: "13px",
                                    sm: "13px",
                                    md: "14px",
                                    lg: "14px",
                                },
                                lineHeight: {
                                    xs: "18px",
                                    sm: "19px",
                                    md: "20px",
                                    lg: "20px",
                                },
                                letterSpacing: "0.7px",
                                color: "#1B1C1C",
                                mb: 1,
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                            }}
                        >
                            🚚 Free Express Shipping
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: "Roboto",
                                fontWeight: 500,
                                fontSize: {
                                    xs: "11px", // Mobile
                                    sm: "11px", // Small tablets
                                    md: "12px", // Tablets & Desktop
                                    lg: "12px",
                                },
                                lineHeight: {
                                    xs: "15px",
                                    sm: "15px",
                                    md: "16px",
                                    lg: "16px",
                                },
                                letterSpacing: "0.24px",
                                color: "#5B4040",
                                mb: 2,
                                textAlign: "left",
                            }}
                        >
                            Estimated delivery by 1 week
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: "Roboto",
                                fontWeight: 500,
                                fontSize: {
                                    xs: "13px", // Mobile
                                    sm: "13px", // Small tablets
                                    md: "14px", // Tablets & Desktop
                                    lg: "14px",
                                },
                                lineHeight: {
                                    xs: "18px",
                                    sm: "19px",
                                    md: "20px",
                                    lg: "20px",
                                },
                                letterSpacing: "0.7px",
                                color: "#1B1C1C",
                                mb: 1,
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                            }}
                        >
                            ♻ Eco-Friendly Packaging
                        </Typography>
                        <Typography
                            sx={{
                                fontFamily: "Roboto",
                                fontWeight: 500,
                                fontSize: {
                                    xs: "11px", // Mobile
                                    sm: "11px", // Small tablets
                                    md: "12px", // Tablet & Desktop
                                    lg: "12px",
                                },
                                lineHeight: {
                                    xs: "15px",
                                    sm: "15px",
                                    md: "16px",
                                    lg: "16px",
                                },
                                letterSpacing: "0.24px",
                                color: "#5B4040",
                                textAlign: "left",
                            }}
                        >
                            Sustainably sourced and recyclable.
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );
}