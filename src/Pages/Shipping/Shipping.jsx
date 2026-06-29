import { useEffect, useState } from "react";
import {
    Box,
    Container,
    Typography,
    Grid,
    TextField,
    Paper,
    Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import CheckoutStepper from "../../Component/Stepper/Stepper";
import { getData, postData, putData } from "../../Axios/axios";

export default function Shipping() {
    const navigate = useNavigate();

    const [cart, setCart] = useState(null);
    const [address, setAddress] = useState({
        full_name: "",
        address_line1: "",
        city: "",
        state: "",
        pincode: "",
        phone: "",
    });

    const handleAddressChange = (e) => {
        const { name, value } = e.target;

        setAddress((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const fetchData = async () => {
        try {
            const [cartRes, addressRes] = await Promise.all([
                getData("/user/cart"),
                getData("/user/addresses"),
            ]);

            if (cartRes?.success) {
                setCart(cartRes.data);
            }

            if (addressRes?.success) {
                if (addressRes.data.length > 0) {
                    const defaultAddress =
                        addressRes.data.find(a => a.is_default) ||
                        addressRes.data[0];

                    setAddress(defaultAddress);
                }
            }
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const subtotal =
        cart?.items?.reduce(
            (sum, item) =>
                sum + Number(item.subtotal),
            0
        ) || 0;

    const shippingCharge = 0;

    const tax = Math.round(subtotal * 0.12);

    const couponDiscount =
        Number(
            localStorage.getItem(
                "couponDiscount"
            )
        ) || 0;

    const finalTotal =
        subtotal +
        shippingCharge +
        tax -
        couponDiscount;

    const handleContinue = async () => {
        try {

            const payload = {
                full_name: address.full_name,
                address_line1: address.address_line1,
                city: address.city,
                state: address.state,
                pincode: address.pincode,
                phone: address.phone,
                is_default: true,
            };

            // Save Address
            const addressResponse = await postData(
                "/user/addresses",
                payload
            );

            if (!addressResponse.success) {
                alert("Unable to save address");
                return;
            }

            const savedAddress = addressResponse.data;

            // Order id
            const orderId = localStorage.getItem("orderId");

            if (!orderId) {
                alert("Order not found");
                return;
            }

            // Attach Address to Order
            const shippingResponse = await putData(
                `/user/orders/${orderId}/shipping-address`,
                {
                    addressId: savedAddress.id
                }
            );

            if (shippingResponse.success) {
                navigate("/payment");
            }

        } catch (err) {

            console.log(err);

            alert("Something went wrong");

        }
    };

    return (
        <Container
            maxWidth="xl"
            sx={{
                py: 4,
            }}
        >
            <CheckoutStepper activeStep={1} />

            <Grid
                container
                spacing={4}
                sx={{
                    mt: 4,
                }}
            >
                {/* LEFT */}
                <Grid
                    size={{
                        xs: 12,
                        md: 8,
                    }}
                >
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
                                xs: "36px",
                                sm: "40px",
                                md: "44px",
                                lg: "48px",
                            },
                            letterSpacing: "0px",
                            color: "#B61333",
                            textAlign: "left",
                            mb: {
                                xs: 3,
                                sm: 4,
                                md: 5,
                            },
                        }}
                    >
                        Shipping Address
                    </Typography>

                    <Grid
                        container
                        spacing={4}
                    >
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                size="small"
                                name="full_name"
                                label="FULL NAME"
                                variant="standard"
                                value={address.full_name}
                                onChange={handleAddressChange}
                                InputProps={{
                                    sx: {
                                        fontSize: "14px",
                                        py: 0.5,
                                    },
                                }}
                            />
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                size="small"
                                name="address_line1"
                                label="STREET ADDRESS"
                                variant="standard"
                                value={address.address_line1}
                                onChange={handleAddressChange}
                                InputProps={{
                                    sx: {
                                        fontSize: "14px",
                                        py: 0.5,
                                    },
                                }}
                            />
                        </Grid>

                        <Grid size={{ xs: 6 }}>
                            <TextField
                                fullWidth
                                size="small"
                                name="city"
                                label="CITY"
                                variant="standard"
                                value={address.city}
                                onChange={handleAddressChange}
                                InputProps={{
                                    sx: {
                                        fontSize: "14px",
                                        py: 0.5,
                                    },
                                }}
                            />
                        </Grid>

                        <Grid size={{ xs: 6 }}>
                            <TextField
                                fullWidth
                                size="small"
                                name="state"
                                label="STATE"
                                variant="standard"
                                value={address.state}
                                onChange={handleAddressChange}
                                InputProps={{
                                    sx: {
                                        fontSize: "14px",
                                        py: 0.5,
                                    },
                                }}
                            />
                        </Grid>

                        <Grid size={{ xs: 6 }}>
                            <TextField
                                fullWidth
                                size="small"
                                name="pincode"
                                label="ZIP / POSTAL CODE"
                                variant="standard"
                                value={address.pincode}
                                onChange={handleAddressChange}
                                InputProps={{
                                    sx: {
                                        fontSize: "14px",
                                        py: 0.5,
                                    },
                                }}
                            />
                        </Grid>

                        <Grid size={{ xs: 6 }}>
                            <TextField
                                fullWidth
                                size="small"
                                name="phone"
                                label="PHONE NUMBER"
                                variant="standard"
                                value={address.phone}
                                onChange={handleAddressChange}
                                InputProps={{
                                    sx: {
                                        fontSize: "14px",
                                        py: 0.5,
                                    },
                                }}
                            />
                        </Grid>
                    </Grid>

                    {/* Buttons */}

                    <Box
                        sx={{
                            mt: 8,
                            display: "flex",
                            justifyContent:
                                "space-between",
                            alignItems:
                                "center",
                        }}
                    >
                        <Button
                            onClick={() =>
                                navigate(
                                    "/cart"
                                )
                            }
                            sx={{
                                color:
                                    "#444",
                            }}
                        >
                            ← BACK TO BAG
                        </Button>

                        <Button
                            variant="contained"
                            onClick={handleContinue}
                            sx={{
                                width: "30%",
                                py: 1.5,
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
                            CONTINUE TO PAYMENT
                        </Button>
                    </Box>
                </Grid>

                {/* RIGHT */}
                <Grid
                    size={{
                        xs: 12,
                        md: 4,
                    }}
                >
                    <Paper
                        sx={{
                            p: 4,
                            bgcolor:
                                "#FFF5F5",
                            borderRadius:
                                "10px",
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize:
                                    "32px",
                                fontWeight:
                                    600,
                                mb: 3,
                                textAlign:
                                    "left",
                            }}
                        >
                            Order Summary
                        </Typography>

                        {cart?.items?.map((item) => (
                            <Paper
                                key={item.id}
                                sx={{
                                    p: 2,
                                    mb: 2,
                                    display: "flex",
                                    gap: 2,
                                    alignItems: "center",
                                    border: "1px solid #eee",
                                    boxShadow: "none",
                                }}
                            >
                                <Box
                                    component="img"
                                    src={
                                        item?.product?.main_image_url ||
                                        item?.product?.images?.[0]?.image_url
                                    }
                                    alt={item?.product?.name}
                                    onError={(e) => {
                                        e.target.src =
                                            "https://via.placeholder.com/80x100?text=No+Image";
                                    }}
                                    sx={{
                                        width: 60,
                                        height: 80,
                                        minWidth: 60,
                                        objectFit: "cover",
                                        borderRadius: 1,
                                        bgcolor: "#f5f5f5",
                                    }}
                                />

                                <Box sx={{ flex: 1 }}>
                                    <Typography
                                        sx={{
                                            fontWeight: 600,
                                            fontSize: 15,
                                            textAlign: "left",
                                        }}
                                    >
                                        {item?.product?.name}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            color: "#666",
                                            mt: 1,
                                            textAlign: "left",
                                        }}
                                    >
                                        Size: {item?.variant?.size} | Qty: {item?.quantity}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            color: "#666",
                                            textAlign: "left",
                                        }}
                                    >
                                        Color: {item?.variant?.color}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "#C81F4A",
                                            fontWeight: 600,
                                            mt: 1,
                                            textAlign: "left",
                                        }}
                                    >
                                        ₹{Number(item?.subtotal || 0).toLocaleString("en-IN")}
                                    </Typography>
                                </Box>
                            </Paper>
                        ))}

                        <Box
                            sx={{
                                mt: 3,
                                pt: 3,
                                borderTop:
                                    "1px solid #ddd",
                            }}
                        >
                            <Row
                                label="Subtotal"
                                value={`₹${subtotal.toLocaleString(
                                    "en-IN"
                                )}`}
                            />

                            <Row
                                label="Shipping"
                                value="FREE"
                            />

                            <Row
                                label="Estimated Tax"
                                value={`₹${tax.toLocaleString(
                                    "en-IN"
                                )}`}
                            />

                            {couponDiscount >
                                0 && (
                                    <Row
                                        label="Coupon Discount"
                                        value={`-₹${couponDiscount.toLocaleString(
                                            "en-IN"
                                        )}`}
                                        color="success.main"
                                    />
                                )}

                            <Box
                                sx={{
                                    mt: 4,
                                    display:
                                        "flex",
                                    justifyContent:
                                        "space-between",
                                    alignItems:
                                        "center",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize:
                                            36,
                                        fontWeight:
                                            700,
                                        color:
                                            "#C81F4A",
                                    }}
                                >
                                    Total
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize:
                                            36,
                                        fontWeight:
                                            700,
                                        color:
                                            "#C81F4A",
                                    }}
                                >
                                    ₹
                                    {finalTotal.toLocaleString(
                                        "en-IN"
                                    )}
                                </Typography>
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                mt: 3,
                                p: 2,
                                bgcolor:
                                    "#F8F8F8",
                                borderRadius:
                                    1,
                                fontSize:
                                    "12px",
                                color:
                                    "#666",
                            }}
                        >
                            Complimentary
                            luxury packaging
                            included with all
                            orders. Free
                            returns within
                            14 days.
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
}

function Row({
    label,
    value,
    color,
}) {
    return (
        <Box
            sx={{
                display: "flex",
                justifyContent:
                    "space-between",
                mb: 2,
            }}
        >
            <Typography>
                {label}
            </Typography>

            <Typography
                sx={{
                    color,
                }}
            >
                {value}
            </Typography>
        </Box>
    );
}