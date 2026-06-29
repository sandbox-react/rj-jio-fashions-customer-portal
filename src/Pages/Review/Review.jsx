import React, { useEffect, useState } from "react";
import {
    Box,
    Container,
    Grid,
    Paper,
    Typography,
    Divider,
    Button,
    Card,
    CardMedia,
    CardContent,
} from "@mui/material";
import { getData } from "../../Axios/axios";
import { useParams } from "react-router-dom";
import CheckoutStepper from "../../Component/Stepper/Stepper";

export default function ReviewOrderPage() {
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const { orderId } = useParams();

    const finalOrderId = orderId || localStorage.getItem("orderId");

    useEffect(() => {
        const loadReview = async () => {
            try {
                setLoading(true);
                console.log("Order ID:", finalOrderId);
                const response = await getData(`/user/orders/${finalOrderId}/review`);
                console.log("Review Response:", response);
                if (response?.success) {
                    setOrder(response.data);
                }
            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false);
            }
        };

        if (finalOrderId) {
            loadReview();
        } else {
            console.log("No Order Id");
            setLoading(false);
        }
    }, [finalOrderId]);

    if (loading) return <Container sx={{ py: 8 }}>Loading...</Container>;
    if (!order) return <Container sx={{ py: 8 }}>Order not found</Container>;

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <CheckoutStepper activeStep={3} />
            <Typography
                variant="h4"
                sx={{
                    fontFamily: "Roboto",
                    fontWeight: 500,
                    fontSize: "40px",
                    lineHeight: "48px",
                    letterSpacing: "0px",
                    color: "#B61333",
                    textAlign: "left",
                    mb: 3,
                }}
            >
                Review your order
            </Typography>

            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Paper
                        variant="outlined"
                        sx={{
                            p: 3,
                            mb: 3,
                            borderRadius: 2,
                            bgcolor: "background.paper",
                            boxShadow: 0,
                            textAlign: "left",
                            border: "1px solid #E3BEBE4D", // 👈 added here
                        }}
                    >
                        <Typography
                            variant="h6"
                            sx={{
                                fontFamily: "Roboto",
                                fontWeight: 500,
                                fontSize: "28px",
                                lineHeight: "36px",
                                letterSpacing: "0px",
                                color: "inherit",
                                textAlign: "left",
                                mb: 2,
                            }}
                        >
                            Shipping & Delivery
                        </Typography>

                        <Divider sx={{ mb: 2 }} />

                        <Box sx={{ textAlign: "left" }}>
                            <Typography
                                sx={{
                                    fontWeight: 700,
                                    fontSize: { xs: 14, sm: 15, md: 16 },
                                    lineHeight: 1.4,
                                    textAlign: "left",
                                }}
                            >
                                {order?.shipping?.full_name || "-"}
                            </Typography>

                            <Typography
                                sx={{
                                    mt: 1,
                                    color: "text.secondary",
                                    fontSize: { xs: 12, sm: 13, md: 14 },
                                    lineHeight: 1.5,
                                    textAlign: "left",
                                }}
                            >
                                {order?.shipping?.address_line1 || ""}
                                {order?.shipping?.address_line2
                                    ? `, ${order.shipping.address_line2}`
                                    : ""}
                            </Typography>

                            <Typography
                                sx={{
                                    color: "text.secondary",
                                    fontSize: { xs: 12, sm: 13, md: 14 },
                                    lineHeight: 1.5,
                                    textAlign: "left",
                                }}
                            >
                                {order?.shipping?.city || "-"},{" "}
                                {order?.shipping?.state || "-"} -{" "}
                                {order?.shipping?.postal_code || "-"}
                            </Typography>

                            <Typography
                                sx={{
                                    color: "text.secondary",
                                    fontSize: { xs: 12, sm: 13, md: 14 },
                                    lineHeight: 1.5,
                                    textAlign: "left",
                                }}
                            >
                                {order?.shipping?.country || "-"}
                            </Typography>

                            <Typography
                                sx={{
                                    mt: 1,
                                    color: "text.secondary",
                                    fontSize: { xs: 12, sm: 13, md: 14 },
                                    lineHeight: 1.5,
                                    textAlign: "left",
                                }}
                            >
                                Phone: {order?.shipping?.phone || "-"}
                            </Typography>
                        </Box>
                    </Paper>

                    <Paper
                        variant="outlined"
                        sx={{
                            p: 3,
                            mb: 3,
                            borderRadius: 2,
                            bgcolor: "background.paper",
                            boxShadow: 0,
                            textAlign: "left",
                            border: "1px solid #E3BEBE4D", // 👈 added here
                        }}
                    >
                        <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            mb={1}
                        >
                            <Typography variant="h6">Payment Method</Typography>

                        </Box>
                        <Divider sx={{ mb: 2 }} />

                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <Typography
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: { xs: 13, sm: 14, md: 15 },
                                        lineHeight: 1.4,
                                        textAlign: "left",
                                    }}
                                >
                                    Card Details
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "text.secondary",
                                        mt: 1,
                                        fontSize: { xs: 12, sm: 13, md: 14 },
                                        lineHeight: 1.5,
                                        textAlign: "left",
                                    }}
                                >
                                    {order.payment.method?.toUpperCase() || "CARD"}
                                </Typography>
                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }}>
                                <Typography
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: { xs: 13, sm: 14, md: 15 },
                                        lineHeight: 1.4,
                                        textAlign: "left",
                                    }}
                                >
                                    Billing Address
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "text.secondary",
                                        mt: 1,
                                        fontSize: { xs: 12, sm: 13, md: 14 },
                                        lineHeight: 1.5,
                                        textAlign: "left",
                                    }}
                                >
                                    Same as shipping address
                                </Typography>
                            </Grid>
                        </Grid>
                    </Paper>

                    <Typography variant="h6" sx={{ mb: 2 }}>
                        Bag Items ({order.items.length})
                    </Typography>

                    <Box display="flex" flexDirection="column" gap={2}>
                        {order.items.map((it) => (
                            <Paper
                                key={it.id}
                                variant="outlined"
                                sx={{
                                    p: 2,
                                    borderRadius: 2,
                                    display: "flex",
                                    alignItems: "center",
                                }}
                            >
                                <Grid container spacing={2} alignItems="center">
                                    <Grid>
                                        <Card
                                            sx={{
                                                width: 80,
                                                height: 80,
                                                borderRadius: 1.5,
                                                overflow: "hidden",
                                                boxShadow: "none",
                                                border: "1px solid",
                                                borderColor: "divider",
                                            }}
                                        >
                                            <CardMedia
                                                component="img"
                                                image={
                                                    it.image ||
                                                    it.product?.main_image_url ||
                                                    (it.product?.images && it.product.images[0]?.image_url) ||
                                                    ""
                                                }
                                                alt={it.name}
                                                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                                            />
                                        </Card>
                                    </Grid>

                                    <Grid sx={{ textAlign: "left" }}>
                                        <Typography
                                            sx={{
                                                fontWeight: 700,
                                                fontSize: { xs: 13, sm: 14, md: 15 },
                                                lineHeight: 1.4,
                                                textAlign: "left",
                                            }}
                                        >
                                            {it.name}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                color: "text.secondary",
                                                fontSize: { xs: 12, sm: 13, md: 14 },
                                                lineHeight: 1.5,
                                                textAlign: "left",
                                            }}
                                        >
                                            Size: {it.size || "-"} | Qty: {it.quantity}
                                        </Typography>
                                    </Grid>

                                    <Grid sx={{ marginLeft: "auto", textAlign: "left" }}>
                                        <Typography
                                            sx={{
                                                color: "#C81F4A",
                                                fontWeight: 700,
                                                fontSize: { xs: 13, sm: 14, md: 15 },
                                                lineHeight: 1.4,
                                                textAlign: "left",
                                            }}
                                        >
                                            ₹{Number(it.price).toLocaleString("en-IN")}
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </Paper>
                        ))}
                    </Box>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Paper
                        variant="outlined"
                        sx={{
                            p: 3,
                            mb: 3,
                            borderRadius: 2,
                            bgcolor: "background.paper",
                            boxShadow: 0,
                            textAlign: "left",
                            border: "1px solid #E3BEBE4D",
                        }}
                    >
                        <Typography
                            sx={{
                                mb: 2,
                                fontWeight: 600,
                                fontSize: { xs: 14, sm: 15, md: 16 },
                                lineHeight: 1.4,
                                textAlign: "left",
                            }}
                        >
                            Order Summary
                        </Typography>

                        <Typography
                            sx={{
                                mb: 1.5,
                                fontSize: { xs: 12, sm: 13, md: 14 },
                                lineHeight: 1.5,
                                textAlign: "left",
                            }}
                        >
                            <strong>Subtotal:</strong>{" "}
                            ₹{order.summary.subtotal.toLocaleString("en-IN")}
                        </Typography>

                        <Typography
                            sx={{
                                mb: 1.5,
                                fontSize: { xs: 12, sm: 13, md: 14 },
                                lineHeight: 1.5,
                                textAlign: "left",
                            }}
                        >
                            <strong>Shipping:</strong>{" "}
                            ₹{order.summary.shipping.toLocaleString("en-IN")}
                        </Typography>

                        <Typography
                            sx={{
                                mb: 1.5,
                                fontSize: { xs: 12, sm: 13, md: 14 },
                                lineHeight: 1.5,
                                textAlign: "left",
                            }}
                        >
                            <strong>Estimated Tax:</strong>{" "}
                            ₹{Number(order.summary.tax || 0).toLocaleString("en-IN")}
                        </Typography>

                        {order.summary.discount > 0 && (
                            <Typography
                                sx={{
                                    mb: 1.5,
                                    color: "success.main",
                                    fontSize: { xs: 12, sm: 13, md: 14 },
                                    lineHeight: 1.5,
                                    textAlign: "left",
                                }}
                            >
                                <strong>Discount:</strong> -₹
                                {Number(order.summary.discount).toLocaleString("en-IN")}
                            </Typography>
                        )}

                        <Divider sx={{ my: 2 }} />

                        <Typography
                            sx={{
                                fontWeight: 700,
                                color: "#C81F4A",
                                mb: 2,
                                fontSize: { xs: 16, sm: 17, md: 18 },
                                lineHeight: 1.4,
                                textAlign: "left",
                            }}
                        >
                            Total: ₹{Number(order.summary.total).toLocaleString("en-IN")}
                        </Typography>

                        <Typography
                            sx={{
                                color: "text.secondary",
                                mb: 2,
                                fontSize: { xs: 12, sm: 13, md: 14 },
                                lineHeight: 1.6,
                                textAlign: "left",
                            }}
                        >
                            Complimentary luxury packaging included with all orders.
                            <br />
                            Free returns within 14 days.
                        </Typography>

                        <Divider sx={{ mb: 2 }} />

                        <Typography
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                mb: 1,
                                fontSize: { xs: 12, sm: 13, md: 14 },
                                lineHeight: 1.5,
                                textAlign: "left",
                            }}
                        >
                            ✅ Secure SSL encrypted checkout
                        </Typography>

                        <Typography
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                mb: 1,
                                fontSize: { xs: 12, sm: 13, md: 14 },
                                lineHeight: 1.5,
                                textAlign: "left",
                            }}
                        >
                            ✅ Authentic handcrafted heritage
                        </Typography>

                        <Typography
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                fontSize: { xs: 12, sm: 13, md: 14 },
                                lineHeight: 1.5,
                                textAlign: "left",
                            }}
                        >
                            ✅ 30-day luxury returns
                        </Typography>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
}