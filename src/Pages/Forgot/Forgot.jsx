
import React, { useState } from "react";
import {
    Box,
    Typography,
    TextField,
    Button,
    Link,
    Snackbar,
    Alert,
} from "@mui/material";

import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";

import { useNavigate } from "react-router-dom";
import { postData } from "../../Axios/axios";

export default function ForgotPassword() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [loading, setLoading] = useState(false);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email.trim()) {
            return setSnackbar({
                open: true,
                message: "Email is required",
                severity: "error",
            });
        }

        try {
            setLoading(true);

            const response = await postData(
                "/user/auth/forgot-password",
                {
                    email,
                }
            );

            setSnackbar({
                open: true,
                message:
                    response?.message ||
                    "Reset link sent successfully",
                severity: "success",
            });

            setEmail("");

            setTimeout(() => {
                navigate("/reset-password");
            }, 1500);
        } catch (error) {
            setSnackbar({
                open: true,
                message:
                    error?.response?.data?.message ||
                    "Failed to send reset link",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "#FBF9F8",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                px: 2,
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    maxWidth: "580px",
                    bgcolor: "#FCFAF9",
                    px: {
                        xs: 4,
                        md: 7,
                    },
                    py: {
                        xs: 5,
                        md: 8,
                    },
                }}
            >
                <Box textAlign="center">
                    <Typography
                        sx={{
                            display: "inline-block",
                            bgcolor: "#FFECEF",
                            color: "#C81F4A",
                            fontSize: "12px",
                            fontWeight: 700,
                            letterSpacing: "1.5px",
                            px: 2,
                            py: 0.8,
                            mb: 4,
                        }}
                    >
                        ACCOUNT RECOVERY
                    </Typography>

                    <Typography
                        sx={{
                            fontFamily: "Roboto",
                            fontWeight: 500,
                            fontSize: "40px",
                            lineHeight: "48px",
                            letterSpacing: "0px",
                            textAlign: "center",
                            verticalAlign: "middle",
                            color: "#222",
                            mb: 2,
                        }}
                    >
                        Forgot Password?
                    </Typography>

                    <Typography
                        sx={{
                            color: "#666",
                            fontSize: "15px",
                            lineHeight: 1.9,
                            maxWidth: "420px",
                            mx: "auto",
                            mb: 6,
                        }}
                    >
                        No worries. Enter the email
                        address associated with your
                        account and we'll send you a
                        secure link to reset your
                        password.
                    </Typography>
                </Box>

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                >
                    <Typography
                        sx={{
                            fontSize: "11px",
                            fontWeight: 600,
                            color: "#777",
                            letterSpacing: "1px",
                            mb: 1,
                            textAlign: "left"
                        }}
                    >
                        EMAIL ADDRESS
                    </Typography>

                    <TextField
                        fullWidth
                        variant="standard"
                        value={email}
                        onChange={(e) =>
                            setEmail(
                                e.target.value
                            )
                        }
                        placeholder="e.g. name@luxemail.com"
                        InputProps={{
                            disableUnderline: false,
                        }}
                        sx={{
                            mb: 5,
                            "& .MuiInputBase-input": {
                                fontSize: "15px",
                                py: 1,
                            },
                        }}
                    />

                    <Button
                        fullWidth
                        type="submit"
                        disabled={loading}
                        endIcon={
                            <EastIcon />
                        }
                        sx={{
                            height: 56,
                            borderRadius: "4px",
                            color: "#fff",
                            fontWeight: 700,
                            letterSpacing: "1px",
                            background:
                                "linear-gradient(90deg,#C81F4A 0%,#FF8A50 100%)",
                            boxShadow:
                                "0 10px 24px rgba(200,31,74,0.25)",
                            textTransform:
                                "uppercase",

                            "&:hover": {
                                background:
                                    "linear-gradient(90deg,#C81F4A 0%,#FF8A50 100%)",
                            },
                        }}
                    >
                        {loading
                            ? "Sending..."
                            : "Send Reset Link"}
                    </Button>
                </Box>

                <Box
                    sx={{
                        mt: 6,
                        pt: 4,
                        borderTop:
                            "1px solid #F0D8D8",
                        textAlign: "center",
                    }}
                >
                    <Link
                        component="button"
                        underline="none"
                        onClick={() =>
                            navigate("/login")
                        }
                        sx={{
                            color: "#555",
                            fontSize: "14px",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 1,
                            cursor: "pointer",
                        }}
                    >
                        <WestIcon sx={{ fontSize: 16 }} />
                        Back to Login
                    </Link>
                </Box>
            </Box>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() =>
                    setSnackbar(
                        (prev) => ({
                            ...prev,
                            open: false,
                        })
                    )
                }
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
            >
                <Alert
                    severity={
                        snackbar.severity
                    }
                    variant="filled"
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}
