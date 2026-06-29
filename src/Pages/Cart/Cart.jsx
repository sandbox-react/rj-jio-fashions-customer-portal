import { useEffect, useState } from "react";
import {
    Box,
    Container,
    Typography,
    Grid,
    Button,
    Paper,
    TextField,
    IconButton,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import DeleteIcon from "@mui/icons-material/Delete";
import {
    getData,
    putData,
    postData,
} from "../../Axios/axios";
import CheckoutStepper from "../../Component/Stepper/Stepper";
import { useNavigate } from "react-router-dom";


export default function Cart() {
    const [cart, setCart] = useState(null);
    const [couponCode, setCouponCode] = useState("");
    const [couponDiscount, setCouponDiscount] = useState(0);
    const [couponData, setCouponData] = useState(null);
    const navigate = useNavigate();


    const fetchCart = async () => {
        try {
            const response = await getData("/user/cart");

            if (response?.success) {
                setCart(response.data);
            }
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const subtotal =
        cart?.items?.reduce(
            (sum, item) => sum + Number(item.subtotal),
            0
        ) || 0;

    const tax = Math.round(subtotal * 0.12);

    const total =
        subtotal +
        tax -
        couponDiscount;
    const handleUpdateQuantity = async (
        itemId,
        currentQuantity,
        type
    ) => {
        try {
            const newQuantity =
                type === "increase"
                    ? currentQuantity + 1
                    : currentQuantity - 1;

            if (newQuantity < 1) return;

            const response = await putData(
                `/user/cart/items/${itemId}`,
                {
                    quantity: newQuantity,
                }
            );

            if (response?.success) {
                fetchCart();
            }
        } catch (error) {
            console.log(error);
        }
    };
    const handleProceedToShipping = async () => {
        try {
            const response = await postData("/user/orders", {
                coupon_code: couponData?.code || null,
            });

            if (response?.success) {
                // Save order information
                localStorage.setItem(
                    "orderId",
                    response.data.id
                );

                localStorage.setItem(
                    "orderData",
                    JSON.stringify(response.data)
                );

                localStorage.setItem(
                    "couponData",
                    JSON.stringify(couponData || null)
                );

                navigate("/shipping");
            }
        } catch (error) {
            console.log(error);

            alert(
                error?.response?.data?.message ||
                "Unable to create order."
            );
        }
    };
    const handleApplyCoupon = async () => {
        try {
            const response = await postData(
                "/public/coupon/validate",
                {
                    code: couponCode,
                    amount: subtotal,
                }
            );

            if (response?.success) {
                setCouponData(response.data);

                setCouponDiscount(
                    Number(response.data.discountAmount || 0)
                );

                alert("Coupon applied successfully");
            }
        } catch (error) {
            console.log(error);

            alert(
                error?.response?.data?.message ||
                "Invalid coupon"
            );
        }
    };

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <CheckoutStepper activeStep={0} />

            <Typography
                sx={{
                    fontFamily: "Roboto",
                    fontWeight: 500,
                    fontSize: {
                        xs: "28px", // Mobile
                        sm: "32px", // Small tablets
                        md: "36px", // Tablets
                        lg: "40px", // Desktop
                    },
                    lineHeight: {
                        xs: "32px",
                        sm: "34px",
                        md: "35px",
                        lg: "36px",
                    },
                    letterSpacing: "0px",
                    color: "#B61333",
                    mt: {
                        xs: 2,
                        md: 4,
                    },
                    mb: {
                        xs: 3,
                        md: 4,
                    },
                    textAlign: "left",
                }}
            >
                Shopping Bag ({cart?.items?.length || 0} Items)
            </Typography>

            <Grid container spacing={4}>
                {/* LEFT SIDE */}
                <Grid size={{ xs: 12, md: 8 }}>
                    {cart?.items?.map((item) => (
                        <Paper
                            key={item.id}
                            sx={{
                                p: 3,
                                mb: 3,
                                borderRadius: 2,
                                boxShadow: "none",
                                border: "1px solid #eee",
                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent:
                                        "space-between",
                                    gap: 3,
                                }}
                            >
                                <Box
                                    sx={{
                                        display: "flex",
                                        gap: 2,
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={
                                            item.product
                                                ?.main_image_url ||
                                            item.product
                                                ?.images?.[0]
                                                ?.image_url
                                        }
                                        sx={{
                                            width: 90,
                                            height: 100,
                                            objectFit:
                                                "cover",
                                            borderRadius: 1,
                                        }}
                                    />

                                    <Box>
                                        <Typography
                                            sx={{
                                                fontFamily: "Roboto",
                                                fontWeight: 500,
                                                fontSize: {
                                                    xs: "16px", // Mobile
                                                    sm: "18px", // Small tablets
                                                    md: "20px", // Tablet & Desktop
                                                    lg: "20px",
                                                },
                                                lineHeight: {
                                                    xs: "24px",
                                                    sm: "27px",
                                                    md: "30px",
                                                    lg: "30px",
                                                },
                                                letterSpacing: "0px",
                                                color: "#1B1C1C",
                                                textAlign: "left",
                                            }}
                                        >
                                            {item.product?.name}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                fontFamily: "Roboto",
                                                fontWeight: 500,
                                                fontSize: {
                                                    xs: "13px", // Mobile
                                                    sm: "13px", // Small tablets
                                                    md: "14px", // Tablet & Desktop
                                                    lg: "14px",
                                                },
                                                lineHeight: {
                                                    xs: "18px",
                                                    sm: "19px",
                                                    md: "20px",
                                                    lg: "20px",
                                                },
                                                letterSpacing: "0.7px",
                                                color: "#5B4040",
                                                mt: 1,
                                                textAlign: "left",
                                            }}
                                        >
                                            Size: {item.variant?.size} | Color: {item.variant?.color}
                                        </Typography>

                                        <Box
                                            sx={{
                                                mt: 2,
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 1,
                                            }}
                                        >
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                onClick={() =>
                                                    handleUpdateQuantity(
                                                        item.id,
                                                        item.quantity,
                                                        "decrease"
                                                    )
                                                }
                                            >
                                                -
                                            </Button>

                                            <Typography
                                                sx={{
                                                    minWidth: 30,
                                                    textAlign: "center",
                                                }}
                                            >
                                                {item.quantity}
                                            </Typography>

                                            <Button
                                                variant="outlined"
                                                size="small"
                                                onClick={() =>
                                                    handleUpdateQuantity(
                                                        item.id,
                                                        item.quantity,
                                                        "increase"
                                                    )
                                                }
                                            >
                                                +
                                            </Button>
                                        </Box>
                                    </Box>
                                </Box>

                                <Box>
                                    <Typography
                                        sx={{
                                            color:
                                                "#C81F4A",
                                            fontWeight:
                                                600,
                                        }}
                                    >
                                        ₹
                                        {Number(
                                            item.subtotal
                                        ).toLocaleString(
                                            "en-IN"
                                        )}
                                    </Typography>

                                    <Box
                                        sx={{
                                            mt: 5,
                                            display:
                                                "flex",
                                            gap: 2,
                                        }}
                                    >
                                        {/* <IconButton size="small">
                                            <FavoriteBorderIcon fontSize="small" />
                                        </IconButton>

                                        <IconButton size="small">
                                            <DeleteIcon fontSize="small" />
                                        </IconButton> */}
                                    </Box>
                                </Box>
                            </Box>
                        </Paper>
                    ))}
                </Grid>

                {/* RIGHT SIDE */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper
                        sx={{
                            p: 4,
                            bgcolor: "#FFF5F5",
                            borderRadius: 2,
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "Roboto",
                                fontWeight: 500,
                                fontSize: {
                                    xs: "20px", // Mobile
                                    sm: "22px", // Small tablets
                                    md: "24px", // Tablet & Desktop
                                    lg: "24px",
                                },
                                lineHeight: {
                                    xs: "30px",
                                    sm: "33px",
                                    md: "36px",
                                    lg: "36px",
                                },
                                letterSpacing: "0px",
                                color: "#1B1C1C",
                                mb: 3,
                                textAlign: "left",
                            }}
                        >
                            Order Summary
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: 12,
                                color: "#777",
                                textAlign: "left",
                            }}
                        >
                            OFFER CODE
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                gap: 1,
                                my: 2,
                            }}
                        >
                            <TextField
                                size="small"
                                fullWidth
                                value={couponCode}
                                onChange={(e) =>
                                    setCouponCode(e.target.value)
                                }
                                placeholder="E.g. FESTIVE20"
                            />

                            <Button
                                variant="contained"
                                onClick={handleApplyCoupon}
                                sx={{
                                    bgcolor: "#222",
                                }}
                            >
                                APPLY
                            </Button>
                        </Box>

                        {couponData && (
                            <Typography
                                sx={{
                                    color: "success.main",
                                    fontSize: 14,
                                    mb: 2,
                                    textAlign: "left",
                                }}
                            >
                                Coupon Applied: {couponData.code}
                            </Typography>
                        )}

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 2,
                            }}
                        >
                            <Typography
                                sx={{
                                    fontFamily: "Roboto",
                                    fontWeight: 500,
                                    fontSize: {
                                        xs: "14px", // Mobile
                                        sm: "15px", // Small tablets
                                        md: "16px", // Tablet & Desktop
                                        lg: "16px",
                                    },
                                    lineHeight: {
                                        xs: "22px",
                                        sm: "23px",
                                        md: "24px",
                                        lg: "24px",
                                    },
                                    letterSpacing: "0px",
                                    color: "#5B4040",
                                }}
                            >
                                Subtotal
                            </Typography>

                            <Typography
                                sx={{
                                    fontFamily: "Roboto",
                                    fontWeight: 500,
                                    fontSize: {
                                        xs: "14px",
                                        sm: "15px",
                                        md: "16px",
                                        lg: "16px",
                                    },
                                    lineHeight: {
                                        xs: "22px",
                                        sm: "23px",
                                        md: "24px",
                                        lg: "24px",
                                    },
                                    letterSpacing: "0px",
                                    color: "#5B4040",
                                }}
                            >
                                ₹{subtotal.toLocaleString("en-IN")}
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 2,
                            }}
                        >
                            <Typography
                                sx={{
                                    fontFamily: "Roboto",
                                    fontWeight: 500,
                                    fontSize: {
                                        xs: "14px",
                                        sm: "15px",
                                        md: "16px",
                                        lg: "16px",
                                    },
                                    lineHeight: {
                                        xs: "22px",
                                        sm: "23px",
                                        md: "24px",
                                        lg: "24px",
                                    },
                                    letterSpacing: "0px",
                                    color: "#5B4040",
                                }}
                            >
                                Tax (GST 12%)
                            </Typography>

                            <Typography
                                sx={{
                                    fontFamily: "Roboto",
                                    fontWeight: 500,
                                    fontSize: {
                                        xs: "14px",
                                        sm: "15px",
                                        md: "16px",
                                        lg: "16px",
                                    },
                                    lineHeight: {
                                        xs: "22px",
                                        sm: "23px",
                                        md: "24px",
                                        lg: "24px",
                                    },
                                    letterSpacing: "0px",
                                    color: "#5B4040",
                                }}
                            >
                                ₹{tax.toLocaleString("en-IN")}
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 2,
                            }}
                        >
                            <Typography
                                sx={{
                                    fontFamily: "Roboto",
                                    fontWeight: 500,
                                    fontSize: {
                                        xs: "14px",
                                        sm: "15px",
                                        md: "16px",
                                        lg: "16px",
                                    },
                                    lineHeight: {
                                        xs: "22px",
                                        sm: "23px",
                                        md: "24px",
                                        lg: "24px",
                                    },
                                    letterSpacing: "0px",
                                    color: "#5B4040",
                                }}
                            >
                                Shipping
                            </Typography>

                            <Typography
                                sx={{
                                    fontFamily: "Roboto",
                                    fontWeight: 500,
                                    fontSize: {
                                        xs: "14px",
                                        sm: "15px",
                                        md: "16px",
                                        lg: "16px",
                                    },
                                    lineHeight: {
                                        xs: "22px",
                                        sm: "23px",
                                        md: "24px",
                                        lg: "24px",
                                    },
                                    letterSpacing: "0px",
                                    color: "#5B4040",
                                }}
                            >
                                FREE
                            </Typography>
                        </Box>

                        {couponDiscount > 0 && (
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    mb: 2,
                                }}
                            >
                                <Typography color="success.main">
                                    Coupon Discount
                                </Typography>

                                <Typography color="success.main">
                                    -₹
                                    {couponDiscount.toLocaleString(
                                        "en-IN"
                                    )}
                                </Typography>
                            </Box>
                        )}

                        <Box
                            sx={{
                                borderTop: "1px solid #ddd",
                                mt: 3,
                                pt: 3,
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontWeight: 700,
                                    fontSize: "24px",
                                }}
                            >
                                Total
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#C81F4A",
                                    fontWeight: 700,
                                    fontSize: "32px",
                                }}
                            >
                                ₹{total.toLocaleString("en-IN")}
                            </Typography>
                        </Box>

                        <Button
                            fullWidth
                            variant="contained"
                            onClick={handleProceedToShipping}
                            sx={{
                                mt: 4,
                                py: 2,
                                bgcolor: "#C81F4A",
                            }}
                        >
                            PROCEED TO SHIPPING
                        </Button>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
}