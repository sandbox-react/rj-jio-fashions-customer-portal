import React, { useEffect, useState } from "react";
import {
    Box,
    Container,
    Typography,
    Card,
    CardContent,
    TextField,
    Grid,
    FormControlLabel,
    Checkbox,
    Button,
    Paper,
    Divider,
} from "@mui/material";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import { getData, postData, putData } from "../../Axios/axios";
import { useNavigate } from "react-router-dom";
import CheckoutStepper from "../../Component/Stepper/Stepper";

export default function PaymentPage() {
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");
    const [nameOnCard, setNameOnCard] = useState("");
    const [billingSame, setBillingSame] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const [orderId, setOrderId] = useState(null);
    const [orderSummary, setOrderSummary] = useState({ items: [], subtotal: 0, shipping: 0, total: 0 });
    const [couponCode, setCouponCode] = useState("");
    const [couponMessage, setCouponMessage] = useState("");
    const [couponApplied, setCouponApplied] = useState(false);
    const [couponDiscount, setCouponDiscount] = useState(0);
    const [couponData, setCouponData] = useState(null);
    useEffect(() => {
        const loadOrder = async () => {
            try {
                const storedOrderId = localStorage.getItem("orderId");

                if (!storedOrderId) {
                    setError("No order found.");
                    return;
                }

                setOrderId(Number(storedOrderId));

                const res = await getData(
                    `/user/orders/${storedOrderId}`
                );

                if (res?.success) {
                    const order = res.data;

                    const items = (order.items || []).map((it) => ({
                        id: it.id,
                        name: it.product_name,
                        quantity: it.quantity,
                        price: Number(it.price),
                        size: it.size,
                        color: it.color,
                        image:
                            it.product?.main_image_url ||
                            it.product?.images?.[0]?.image_url ||
                            null,
                        images: it.product?.images || [],
                        main_image_url:
                            it.product?.main_image_url || null,
                    }));

                    setCouponDiscount(
                        Number(order.discount_amount || 0)
                    );

                    if (order.coupon) {
                        setCouponApplied(true);
                        setCouponData(order.coupon);
                        setCouponCode(order.coupon.code);
                    }

                    setOrderSummary({
                        items,
                        subtotal: Number(order.total_amount || 0),
                        shipping: 0,
                        total: Number(order.final_amount || 0),
                    });
                }
            } catch (err) {
                console.log(err);

                setError(
                    err?.response?.data?.message ||
                    "Unable to load order."
                );
            }
        };

        loadOrder();
    }, []);

    const formatCard = (val) => {
        const v = val.replace(/\D/g, "").slice(0, 16);
        return v.replace(/(.{4})/g, "$1 ").trim();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (!cardNumber || cardNumber.replace(/\s/g, "").length < 12) {
            setError("Enter a valid card number");
            return;
        }
        if (!expiry || !/^\d{2}\/\d{2}$/.test(expiry)) {
            setError("Enter expiry as MM/YY");
            return;
        }
        if (!cvv || cvv.length < 3) {
            setError("Enter CVV");
            return;
        }
        if (!nameOnCard) {
            setError("Enter name on card");
            return;
        }
        if (!orderId) {
            setError("No cart/order found to pay");
            return;
        }

        const [exp_month, exp_year] = expiry.split("/").map((s) => s.trim());
        const card = {
            number: cardNumber.replace(/\s/g, ""),
            exp_month,
            exp_year,
            cvv,
            name: nameOnCard,
        };

        try {
            setLoading(true);
            const res = await postData(`/user/orders/${orderId}/pay`, { card, card_brand: "card" });
            if (res?.success) {
                setError(null);
                // refresh cart/order summary after payment
                const updated = await getData("/user/orders");
                if (updated?.data && Array.isArray(updated.data) && updated.data.length) {
                    const ord = updated.data.find((o) => o.id === orderId) || updated.data[0];
                    const items = (ord.items || []).map((it) => ({
                        id: it.id,
                        name: it.product_name || it.product?.name,
                        quantity: it.quantity,
                        price: it.price,
                        size: it.size,
                        image: it.product?.main_image_url || (it.product?.images && it.product.images[0]?.image_url) || null,
                        images: it.product?.images || [],
                        main_image_url: it.product?.main_image_url || null,
                    }));

                    setOrderSummary({
                        items,
                        subtotal: Number(ord.total_amount || 0),
                        shipping: 0,
                        total: Number(ord.final_amount || ord.total_amount || 0),
                    });
                    if (res?.success) {

                        // localStorage.removeItem("orderId");

                        alert("Payment Successful");

                        navigate(`/review/${orderId}`);
                    }
                }
                alert("Payment successful");
            } else {
                setError(res?.message || "Payment failed");
            }
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Payment error");
        } finally {
            setLoading(false);
        }
    };

    const applyCoupon = async () => {
        if (!couponCode.trim()) {
            setCouponApplied(false);
            setCouponMessage("Please enter coupon code.");
            return;
        }

        try {
            console.log("orderId:", orderId);
            console.log("couponCode:", couponCode);
            const response = await putData(
                `/user/orders/${orderId}/apply-coupon`,
                {
                    coupon_code: couponCode,
                }
            );

            if (response?.success) {
                const order = response.data;

                setCouponApplied(true);

                setCouponMessage("Coupon applied successfully!");

                setCouponDiscount(
                    Number(order.discount_amount || 0)
                );

                setCouponData({
                    id: order.coupon_id,
                    code: couponCode,
                });

                setOrderSummary((prev) => ({
                    ...prev,
                    subtotal: Number(order.total_amount || 0),
                    total: Number(order.final_amount || 0),
                }));
            }
        } catch (error) {
            console.error(error);

            setCouponApplied(false);

            setCouponDiscount(0);

            setCouponData(null);

            setCouponMessage(
                error?.response?.data?.message ||
                "Invalid coupon"
            );

            // Restore original order values
            setOrderSummary((prev) => ({
                ...prev,
                total: prev.subtotal,
            }));
        }
    };

    const tax = Math.round(orderSummary.subtotal * 0.12);

    const grandTotal =
        orderSummary.subtotal +
        tax +
        orderSummary.shipping -
        couponDiscount;

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <CheckoutStepper activeStep={2} />
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 8 }}>
                    <Typography
                        variant="h5"
                        gutterBottom
                        sx={{
                            fontFamily: "Roboto",
                            fontWeight: 500,
                            fontSize: "40px",
                            lineHeight: "48px",
                            letterSpacing: "0px",
                            color: "#B61333",
                            textAlign: "left",
                        }}
                    >
                        Payment Method
                    </Typography>
                    <form onSubmit={handleSubmit}>
                        <Paper
                            variant="outlined"
                            sx={{
                                p: 3,
                                mb: 2,
                                border: "1px solid #E3BEBE",
                                borderRadius: "8px",
                                boxShadow: "none",
                                backgroundColor: "#fff",
                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "flex-start",
                                    gap: 1,
                                    mb: 2,
                                    width: "100%",
                                }}
                            >
                                <CreditCardIcon
                                    sx={{
                                        color: "#B61333",
                                        fontSize: 22,
                                    }}
                                />

                                <Typography
                                    sx={{
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: {
                                            xs: "14px",
                                            md: "16px",
                                        },
                                        lineHeight: {
                                            xs: "22px",
                                            md: "24px",
                                        },
                                        letterSpacing: "1.6px",
                                        textTransform: "uppercase",
                                        color: "#1B1C1C",
                                        textAlign: "left",
                                    }}
                                >
                                    Credit / Debit Card
                                </Typography>
                            </Box>

                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        variant="standard"
                                        label="Card Number"
                                        placeholder="0000 0000 0000 0000"
                                        value={cardNumber}
                                        onChange={(e) => setCardNumber(formatCard(e.target.value))}
                                        fullWidth
                                        inputProps={{ inputMode: "numeric" }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        variant="standard"
                                        label="Expiry (MM/YY)"
                                        placeholder="MM/YY"
                                        value={expiry}
                                        onChange={(e) => {
                                            const v = e.target.value.replace(/\D/g, "").slice(0, 4);
                                            if (v.length >= 3) {
                                                setExpiry(v.slice(0, 2) + "/" + v.slice(2));
                                            } else {
                                                setExpiry(v);
                                            }
                                        }}
                                        fullWidth
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        variant="standard"
                                        label="CVV"
                                        placeholder="***"
                                        value={cvv}
                                        onChange={(e) =>
                                            setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
                                        }
                                        fullWidth
                                        inputProps={{ inputMode: "numeric" }}
                                    />
                                </Grid>

                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        variant="standard"
                                        label="Name on Card"
                                        value={nameOnCard}
                                        onChange={(e) => setNameOnCard(e.target.value)}
                                        fullWidth
                                    />
                                </Grid>
                            </Grid>

                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={billingSame}
                                        onChange={(e) => setBillingSame(e.target.checked)}
                                        sx={{
                                            color: "#B61333",
                                            "&.Mui-checked": {
                                                color: "#B61333",
                                            },
                                        }}
                                    />
                                }
                                label="Billing address same as shipping"
                                sx={{
                                    mt: 2,
                                    width: "100%",
                                    display: "flex",
                                    justifyContent: "flex-start",
                                    alignItems: "center",
                                    ml: 0,
                                    "& .MuiFormControlLabel-label": {
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: {
                                            xs: "14px",
                                            md: "16px",
                                        },
                                        lineHeight: "24px",
                                        color: "#5B4040",
                                    },
                                }}
                            />

                            {error && (
                                <Typography color="error" sx={{ mt: 2 }}>
                                    {error}
                                </Typography>
                            )}

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "flex-start",
                                    mt: 3,
                                }}
                            >
                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={loading}
                                    sx={{
                                        px: 4,
                                        py: 1.2,
                                        borderRadius: "4px",
                                        background: "linear-gradient(90deg, #B61333 0%, #F98950 100%)",
                                        color: "#fff",
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: {
                                            xs: "14px",
                                            md: "16px",
                                        },
                                        lineHeight: "20px",
                                        letterSpacing: "0.7px",
                                        textTransform: "uppercase",
                                        boxShadow: "none",
                                        "&:hover": {
                                            background: "linear-gradient(90deg, #B61333 0%, #F98950 100%)",
                                            boxShadow: "none",
                                        },
                                    }}
                                >
                                    {loading ? "Processing..." : "Pay"}
                                </Button>
                            </Box>
                        </Paper>
                    </form>

                    <Paper
                        variant="outlined"
                        sx={{
                            p: 3,
                            mt: 3,
                            border: "1px solid #E3BEBE",
                            borderRadius: "8px",
                            boxShadow: "none",
                            backgroundColor: "#fff",
                        }}
                    >
                        <Typography
                            sx={{
                                fontFamily: "Roboto",
                                fontWeight: 500,
                                fontSize: {
                                    xs: "14px",
                                    md: "16px",
                                },
                                lineHeight: {
                                    xs: "22px",
                                    md: "24px",
                                },
                                letterSpacing: "1.6px",
                                textTransform: "uppercase",
                                color: "#B61333",
                                mb: 1,
                                textAlign: "left",
                            }}
                        >
                            Guaranteed Secure Transaction
                        </Typography>

                        <Typography
                            sx={{
                                fontFamily: "Roboto",
                                fontWeight: 500,
                                fontSize: {
                                    xs: "12px",
                                    md: "14px",
                                },
                                lineHeight: {
                                    xs: "18px",
                                    md: "22px",
                                },
                                letterSpacing: "0px",
                                color: "#5B4040",
                                textAlign: "left",
                            }}
                        >
                            Your payment data is encrypted and not stored on our servers.
                            This is a simulated card payment flow for demo purposes—integrate
                            a real payment gateway for production.
                        </Typography>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 4 }} sx={{ bgcolor: "#FFF2F2", p: 2, borderRadius: 2 }}>
                    <Typography variant="h6" gutterBottom>
                        Order Summary
                    </Typography>

                    <Box display="flex" flexDirection="column" gap={2}>
                        {(orderSummary.items || []).map((item) => (
                            <Card
                                key={item.id}
                                variant="outlined"
                                sx={{
                                    display: "flex",
                                    gap: 2,
                                    p: 1,
                                    borderRadius: 2,
                                    border: "none",
                                    bgcolor: "#FFF2F2",
                                }}
                            >
                                {/* <Box
                                    sx={{
                                        width: 70,
                                        height: 70,
                                        borderRadius: 2,
                                        overflow: "hidden",
                                        bgcolor: "#f5f5f5",
                                    }}
                                >
                                    <img
                                        src={item.main_image_url}
                                        alt={item.name}
                                        style={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                        }}
                                    />
                                </Box> */}

                                <CardContent sx={{ py: 0, px: 0 }}>
                                    <Typography
                                        sx={{
                                            fontFamily: "Roboto",
                                            fontWeight: 500,
                                            fontSize: { xs: "18px", md: "20px" },
                                            lineHeight: "30px",
                                            letterSpacing: "0px",
                                            color: "#1B1C1C",
                                            textAlign: "left",
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                        }}
                                    >
                                        {item.name}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontFamily: "Roboto",
                                            fontWeight: 500,
                                            fontSize: "14px",
                                            lineHeight: "20px",
                                            letterSpacing: "0.7px",
                                            color: "#5B4040",
                                            mt: 0.5,
                                            textAlign: "left",
                                        }}
                                    >
                                        Size: {item.size || "-"} &nbsp; | &nbsp; Qty: {item.quantity}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontFamily: "Roboto",
                                            fontWeight: 500,
                                            fontSize: { xs: "13px", md: "14px" },
                                            lineHeight: "20px",
                                            letterSpacing: "0.7px",
                                            color: "#B61333",
                                            mt: 0.5,
                                            textAlign: "left",
                                            width: "100%",
                                            display: "block",
                                        }}
                                    >
                                        ₹{Number(item.price).toLocaleString("en-IN")}
                                    </Typography>
                                </CardContent>
                            </Card>
                        ))}

                        <Paper
                            sx={{
                                p: 1,
                                borderRadius: 3,
                                border: "none",
                                bgcolor: "#FFF2F2",
                                boxShadow: "none",
                            }}
                        >
                            <Typography
                                sx={{
                                    fontFamily: "Roboto",
                                    fontWeight: 500,
                                    fontSize: { xs: "16px", md: "18px" },
                                    lineHeight: "24px",
                                    letterSpacing: "0px",
                                    color: "#1B1C1C",
                                    textAlign: "left",
                                    width: "100%",
                                    mb: 2,
                                }}
                            >
                                Apply Coupon
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    width: "100%",
                                }}
                            >
                                <TextField
                                    fullWidth
                                    size="small"
                                    placeholder="Enter coupon code"
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                />

                                <Button
                                    variant="contained"
                                    onClick={applyCoupon}
                                    sx={{
                                        minWidth: "90px",
                                        height: "40px",
                                        px: 2,
                                        whiteSpace: "nowrap",
                                        borderRadius: "6px",
                                        backgroundColor: "#D85A6B",
                                        color: "#fff",
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: "14px",
                                        textTransform: "none",
                                        boxShadow: "none",
                                        "&:hover": {
                                            backgroundColor: "#C94D5E",
                                            boxShadow: "none",
                                        },
                                    }}
                                >
                                    Apply
                                </Button>
                            </Box>

                            {couponMessage && (
                                <Typography
                                    sx={{
                                        mt: 1,
                                        color: couponApplied ? "success.main" : "error.main",
                                        fontWeight: 600,
                                    }}
                                >
                                    {couponMessage}
                                </Typography>
                            )}

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    mt: 2,
                                    mb: 1.5,
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: "14px",
                                        lineHeight: "20px",
                                        letterSpacing: "0.7px",
                                        color: "#5B4040",
                                    }}
                                >
                                    Subtotal
                                </Typography>

                                <Typography
                                    sx={{
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: "14px",
                                        lineHeight: "20px",
                                        letterSpacing: "0.7px",
                                        color: "#5B4040",
                                    }}
                                >
                                    ₹{orderSummary.subtotal.toLocaleString("en-IN")}
                                </Typography>
                            </Box>

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    mb: 1.5,
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: "14px",
                                        lineHeight: "20px",
                                        letterSpacing: "0.7px",
                                        color: "#5B4040",
                                    }}
                                >
                                    GST (12%)
                                </Typography>

                                <Typography
                                    sx={{
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: "14px",
                                        lineHeight: "20px",
                                        letterSpacing: "0.7px",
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
                                    alignItems: "center",
                                    mb: 1.5,
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: "14px",
                                        lineHeight: "20px",
                                        letterSpacing: "0.7px",
                                        color: "#5B4040",
                                    }}
                                >
                                    Shipping
                                </Typography>

                                <Typography
                                    sx={{
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: "14px",
                                        lineHeight: "20px",
                                        letterSpacing: "0.7px",
                                        color: "#5B4040",
                                    }}
                                >
                                    FREE
                                </Typography>
                            </Box>

                            {couponApplied && (
                                <Box display="flex" justifyContent="space-between" mb={1.5}>
                                    <Typography color="success.main">Coupon Discount</Typography>

                                    <Typography color="success.main">
                                        - ₹{couponDiscount.toLocaleString("en-IN")}
                                    </Typography>
                                </Box>
                            )}

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    flexWrap: "nowrap",
                                    width: "100%",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: { xs: "22px", md: "28px" },
                                        lineHeight: "36px",
                                        letterSpacing: "0px",
                                        color: "#B61333",
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    Grand Total
                                </Typography>

                                <Typography
                                    sx={{
                                        fontFamily: "Roboto",
                                        fontWeight: 500,
                                        fontSize: { xs: "22px", md: "28px" },
                                        lineHeight: "36px",
                                        letterSpacing: "0px",
                                        color: "#B61333",
                                        whiteSpace: "nowrap",
                                        textAlign: "right",
                                    }}
                                >
                                    ₹{grandTotal.toLocaleString("en-IN")}
                                </Typography>
                            </Box>
                        </Paper>
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );
}