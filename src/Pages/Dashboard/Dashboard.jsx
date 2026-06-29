import { useEffect, useState } from "react";
import {
    Box,
    Paper,
    Typography,
    Grid,
    Button,
    Chip,
} from "@mui/material";

import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CardGiftcardOutlinedIcon from "@mui/icons-material/CardGiftcardOutlined";

import { getData } from "../../Axios/axios";

export default function Dashboard() {
    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const response = await getData("/user/account-dashboard");

            if (response.success) {
                setDashboard(response.data);
            }
        } catch (err) {
            console.log(err);
        }
    };

    if (!dashboard) {
        return (
            <Typography align="center" mt={5}>
                Loading...
            </Typography>
        );
    }

    const recent = dashboard.recentOrder;
    const product = recent?.product;
    const stats = dashboard.stats;

    return (
        <Box mt={4}>
            <Grid container spacing={3}>
                {/* Recent Order */}

                <Grid size={{ xs: 12 }}>
                    <Paper
                        variant="outlined"
                        sx={{
                            p: { xs: 2, md: 4 },
                            borderRadius: 3,
                            border: "1px solid #E3BEBE4D",
                            bgcolor: "#F6F3F2"
                        }}
                    >
                        <Box
                            display="flex"
                            justifyContent="space-between"
                            alignItems="center"
                            mb={3}
                        >
                            <Typography
                                sx={{
                                    fontWeight: 700,
                                    fontSize: { xs: 16, sm: 18, md: 20 },
                                    lineHeight: 1.4,
                                }}
                            >
                                Recent Order
                            </Typography>

                            <Chip
                                label={recent?.status?.toUpperCase()}
                                sx={{
                                    bgcolor: "#EEF2FF",
                                    color: "#3B5CCC",
                                    fontWeight: 600,
                                    fontSize: { xs: 10, sm: 11, md: 12 },
                                    height: 26,
                                }}
                            />
                        </Box>

                        {recent ? (
                            <Grid container spacing={4} alignItems="center">
                                {/* Product Image */}
                                <Grid>
                                    <Box
                                        component="img"
                                        src={product?.image || "/placeholder-product.png"}
                                        sx={{
                                            width: { xs: 90, sm: 110, md: 120 },
                                            height: { xs: 120, sm: 140, md: 150 },
                                            objectFit: "cover",
                                            borderRadius: 2,
                                            border: "1px solid #E3BEBE4D",
                                        }}
                                    />
                                </Grid>

                                {/* Product Details */}
                                <Grid
                                    size="grow"
                                    sx={{
                                        textAlign: "left",
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "flex-start",
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            color: "#777",
                                            fontWeight: 500,
                                            fontSize: { xs: 11, sm: 12, md: 13 },
                                        }}
                                    >
                                        Order #{recent.order_number} —{" "}
                                        {new Date(recent.createdAt).toLocaleDateString()}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            mt: 0.8,
                                            fontWeight: 700,
                                            fontSize: { xs: 14, sm: 16, md: 18 },
                                            lineHeight: 1.3,
                                        }}
                                    >
                                        {product?.name}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            mt: 1.5,
                                            color: "#666",
                                            fontSize: { xs: 12, sm: 13, md: 14 },
                                        }}
                                    >
                                        Brand: {product?.brand}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "text.secondary",
                                            fontSize: { xs: 12, sm: 13, md: 14 },
                                        }}
                                    >
                                        SKU: {product?.sku}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "text.secondary",
                                            fontSize: { xs: 12, sm: 13, md: 14 },
                                        }}
                                    >
                                        Qty: {product?.quantity}
                                    </Typography>

                                    {recent.expected_delivery && (
                                        <Typography
                                            sx={{
                                                mt: 1,
                                                color: "text.secondary",
                                                fontSize: { xs: 12, sm: 13, md: 14 },
                                            }}
                                        >
                                            Estimated Delivery:{" "}
                                            {new Date(recent.expected_delivery).toLocaleDateString()}
                                        </Typography>
                                    )}
                                </Grid>

                                <Grid
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "flex-end",
                                        justifyContent: "center",
                                        minWidth: 160,
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            color: "#999",
                                            textDecoration: "line-through",
                                            fontSize: { xs: 13, sm: 14, md: 16 },
                                        }}
                                    >
                                        ₹{Number(product?.base_price).toLocaleString("en-IN")}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "#C81F4A",
                                            fontWeight: 700,
                                            fontSize: { xs: 20, sm: 26, md: 30 },
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        ₹{Number(product?.discount_price).toLocaleString("en-IN")}
                                    </Typography>


                                </Grid>
                            </Grid>
                        ) : (
                            <Typography>No recent orders found.</Typography>
                        )}
                    </Paper>
                </Grid>



                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{ mb: "10px" }}
                >
                    <Paper
                        variant="outlined"
                        sx={{
                            p: { xs: 2, md: 4 },
                            borderRadius: 3,
                            textAlign: "center",
                            border: "1px solid #E3BEBE4D",
                            background: "#F6F3F2",
                        }}
                    >
                        <LocalOfferOutlinedIcon
                            sx={{
                                color: "#C81F4A",
                                fontSize: { xs: 32, md: 40 },
                            }}
                        />

                        <Typography
                            sx={{
                                mt: 2,
                                color: "#777",
                                letterSpacing: 1,
                                fontSize: { xs: 11, md: 13 },
                            }}
                        >
                            REWARD POINTS
                        </Typography>

                        <Typography
                            sx={{
                                mt: 1,
                                fontSize: { xs: 24, md: 32 },
                                fontWeight: 700,
                            }}
                        >
                            {stats.rewardPoints}
                        </Typography>
                    </Paper>
                </Grid>

                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{ mb: "10px" }}
                >
                    <Paper
                        variant="outlined"
                        sx={{
                            p: { xs: 2, md: 4 },
                            borderRadius: 3,
                            textAlign: "center",
                            border: "1px solid #E3BEBE4D",
                            background: "#F6F3F2",
                        }}
                    >
                        <Inventory2OutlinedIcon
                            sx={{
                                color: "#C81F4A",
                                fontSize: { xs: 32, md: 40 },
                            }}
                        />

                        <Typography
                            sx={{
                                mt: 2,
                                color: "#777",
                                letterSpacing: 1,
                                fontSize: { xs: 11, md: 13 },
                            }}
                        >
                            TOTAL ORDERS
                        </Typography>

                        <Typography
                            sx={{
                                mt: 1,
                                fontSize: { xs: 24, md: 32 },
                                fontWeight: 700,
                            }}
                        >
                            {stats.totalOrders}
                        </Typography>
                    </Paper>
                </Grid>

                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{ mb: "10px" }}
                >
                    <Paper
                        variant="outlined"
                        sx={{
                            p: { xs: 2, md: 4 },
                            borderRadius: 3,
                            textAlign: "center",
                            border: "1px solid #E3BEBE4D",
                            background: "#F6F3F2",
                        }}
                    >
                        <CardGiftcardOutlinedIcon
                            sx={{
                                color: "#C81F4A",
                                fontSize: { xs: 32, md: 40 },
                            }}
                        />

                        <Typography
                            sx={{
                                mt: 2,
                                color: "#777",
                                letterSpacing: 1,
                                fontSize: { xs: 11, md: 13 },
                            }}
                        >
                            WALLET CREDITS
                        </Typography>

                        <Typography
                            sx={{
                                mt: 1,
                                fontSize: { xs: 24, md: 32 },
                                fontWeight: 700,
                            }}
                        >
                            ₹{Number(stats.credits).toLocaleString("en-IN")}
                        </Typography>
                    </Paper>
                </Grid>


            </Grid>
        </Box>
    );
}