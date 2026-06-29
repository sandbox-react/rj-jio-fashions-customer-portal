
import React, { useState } from "react";
import {
    Box,
    Grid,
    Typography,
    TextField,
    Button,
    Snackbar,
    Alert,
    InputAdornment,
    IconButton,
    Link,
} from "@mui/material";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import { useNavigate } from "react-router-dom";
import { postData } from "../../Axios/axios";

export default function ResetPassword() {
    const navigate = useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [showPassword, setShowPassword] =
        useState(false);

    const [
        showConfirmPassword,
        setShowConfirmPassword,
    ] = useState(false);

    const [snackbar, setSnackbar] =
        useState({
            open: false,
            message: "",
            severity: "success",
        });

    const [formData, setFormData] =
        useState({
            email: "",
            otp: "",
            password: "",
            confirmPassword: "",
        });

    const handleChange = (e) => {
        const { name, value } =
            e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email.trim()) {
            return setSnackbar({
                open: true,
                message:
                    "Email is required",
                severity: "error",
            });
        }

        if (!formData.otp.trim()) {
            return setSnackbar({
                open: true,
                message:
                    "OTP is required",
                severity: "error",
            });
        }

        if (!formData.password) {
            return setSnackbar({
                open: true,
                message:
                    "Password is required",
                severity: "error",
            });
        }

        if (
            formData.password.length < 6
        ) {
            return setSnackbar({
                open: true,
                message:
                    "Password must be at least 6 characters",
                severity: "error",
            });
        }

        if (
            formData.password !==
            formData.confirmPassword
        ) {
            return setSnackbar({
                open: true,
                message:
                    "Passwords do not match",
                severity: "error",
            });
        }

        try {
            setLoading(true);

            const response =
                await postData(
                    "/user/auth/reset-password",
                    {
                        email:
                            formData.email,
                        otp: formData.otp,
                        new_password:
                            formData.password,
                    }
                );

            if (
                response?.success
            ) {
                setSnackbar({
                    open: true,
                    message:
                        response.message ||
                        "Password updated successfully",
                    severity:
                        "success",
                });

                setTimeout(() => {
                    navigate(
                        "/login"
                    );
                }, 1500);
            }
        } catch (error) {
            setSnackbar({
                open: true,
                message:
                    error?.response
                        ?.data
                        ?.message ||
                    "Failed to update password",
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
                bgcolor:
                    "#FFFFFF",
                display: "flex",
                alignItems:
                    "center",
                justifyContent:
                    "center",
                py: 4,
                px: 2,
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    maxWidth:
                        "1450px",
                    bgcolor:
                        "#FBF9F8",
                }}
            >
                <Grid container>
                    {/* LEFT IMAGE */}
                    <Grid
                        size={{
                            xs: 12,
                            md: 6,
                        }}
                    >
                        <Box
                            sx={{
                                position:
                                    "relative",
                                height: {
                                    xs: 500,
                                    md: 900,
                                },
                                overflow:
                                    "hidden",
                            }}
                        >
                            <Box
                                component="img"
                                src="/Images/Reset.svg"
                                alt="Reset Password"
                                sx={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit:
                                        "cover",
                                }}
                            />

                           
                        </Box>
                    </Grid>

                    {/* RIGHT FORM */}
                    <Grid
                        size={{
                            xs: 12,
                            md: 6,
                        }}
                    >
                        <Box
                            sx={{
                                height:
                                    "100%",
                                display:
                                    "flex",
                                alignItems:
                                    "center",
                                justifyContent:
                                    "center",
                                px: {
                                    xs: 3,
                                    md: 8,
                                },
                                py: {
                                    xs: 5,
                                    md: 8,
                                },
                            }}
                        >
                            <Box
                                sx={{
                                    width: "100%",
                                    maxWidth:
                                        "520px",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize:
                                            "12px",
                                        color:
                                            "#C81F4A",
                                        fontWeight: 700,
                                        letterSpacing:
                                            "1px",
                                        textTransform:
                                            "uppercase",
                                        mb: 3,
                                        textAlign:
                                            "left",
                                    }}
                                >
                                    Security
                                    Protocol
                                </Typography>

                                <Typography
                                    sx={{
                                        fontFamily:
                                            "Roboto",
                                        fontWeight: 500,
                                        fontSize:
                                            {
                                                xs: "34px",
                                                md: "40px",
                                            },
                                        lineHeight:
                                            "48px",
                                        color:
                                            "#222",
                                        mb: 2,
                                        textAlign:
                                            "left",
                                    }}
                                >
                                    Reset Your
                                    Password
                                </Typography>

                                <Typography
                                    sx={{
                                        color:
                                            "#666",
                                        mb: 5,
                                        fontSize:
                                            "15px",
                                        lineHeight: 1.8,
                                    }}
                                >
                                    Almost
                                    there.
                                    Please
                                    enter a
                                    new
                                    secure
                                    password
                                    for your
                                    JIO
                                    Fashions
                                    account
                                    to finish
                                    the
                                    recovery
                                    process.
                                </Typography>

                                <Box
                                    component="form"
                                    onSubmit={
                                        handleSubmit
                                    }
                                >
                                    <Typography
                                        sx={{
                                            fontSize:
                                                "11px",
                                            color:
                                                "#999",
                                            fontWeight: 600,
                                            mb: 1,
                                            textAlign:
                                                "left",
                                        }}
                                    >
                                        EMAIL
                                        ADDRESS
                                    </Typography>

                                    <TextField
                                        fullWidth
                                        variant="standard"
                                        name="email"
                                        value={
                                            formData.email
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        sx={{
                                            mb: 4,
                                        }}
                                    />

                                    <Typography
                                        sx={{
                                            fontSize:
                                                "11px",
                                            color:
                                                "#999",
                                            fontWeight: 600,
                                            mb: 1,
                                            textAlign:
                                                "left",
                                        }}
                                    >
                                        OTP
                                        CODE
                                    </Typography>

                                    <TextField
                                        fullWidth
                                        variant="standard"
                                        name="otp"
                                        value={
                                            formData.otp
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        sx={{
                                            mb: 4,
                                        }}
                                    />

                                    <Typography
                                        sx={{
                                            fontSize:
                                                "11px",
                                            color:
                                                "#999",
                                            fontWeight: 600,
                                            mb: 1,
                                            textAlign:
                                                "left",
                                        }}
                                    >
                                        NEW
                                        PASSWORD
                                    </Typography>

                                    <TextField
                                        fullWidth
                                        variant="standard"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="password"
                                        value={
                                            formData.password
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        InputProps={{
                                            endAdornment:
                                                (
                                                    <InputAdornment position="end">
                                                        <IconButton
                                                            onClick={() =>
                                                                setShowPassword(
                                                                    !showPassword
                                                                )
                                                            }
                                                        >
                                                            {showPassword ? (
                                                                <VisibilityOffOutlinedIcon />
                                                            ) : (
                                                                <VisibilityOutlinedIcon />
                                                            )}
                                                        </IconButton>
                                                    </InputAdornment>
                                                ),
                                        }}
                                        sx={{
                                            mb: 4,
                                        }}
                                    />

                                    <Typography
                                        sx={{
                                            fontSize:
                                                "11px",
                                            color:
                                                "#999",
                                            fontWeight: 600,
                                            mb: 1,
                                            textAlign:
                                                "left",
                                        }}
                                    >
                                        CONFIRM
                                        NEW
                                        PASSWORD
                                    </Typography>

                                    <TextField
                                        fullWidth
                                        variant="standard"
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="confirmPassword"
                                        value={
                                            formData.confirmPassword
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        InputProps={{
                                            endAdornment:
                                                (
                                                    <InputAdornment position="end">
                                                        <IconButton
                                                            onClick={() =>
                                                                setShowConfirmPassword(
                                                                    !showConfirmPassword
                                                                )
                                                            }
                                                        >
                                                            {showConfirmPassword ? (
                                                                <VisibilityOffOutlinedIcon />
                                                            ) : (
                                                                <VisibilityOutlinedIcon />
                                                            )}
                                                        </IconButton>
                                                    </InputAdornment>
                                                ),
                                        }}
                                        sx={{
                                            mb: 5,
                                        }}
                                    />

                                    <Button
                                        fullWidth
                                        type="submit"
                                        variant="contained"
                                        disabled={
                                            loading
                                        }
                                        sx={{
                                            height: 56,
                                            background:
                                                "linear-gradient(90deg,#C81F4A 0%,#FF8A50 100%)",
                                            textTransform:
                                                "uppercase",
                                            letterSpacing:
                                                "2px",
                                            fontWeight: 700,
                                            boxShadow:
                                                "0px 8px 20px rgba(200,31,74,0.25)",
                                        }}
                                    >
                                        {loading
                                            ? "Updating..."
                                            : "Update Password"}
                                    </Button>

                                    <Box
                                        sx={{
                                            mt: 5,
                                        }}
                                    >
                                        <Link
                                            component="button"
                                            underline="none"
                                            onClick={() =>
                                                navigate(
                                                    "/login"
                                                )
                                            }
                                            sx={{
                                                display:
                                                    "flex",
                                                alignItems:
                                                    "center",
                                                gap: 1,
                                                color:
                                                    "#666",
                                                fontSize:
                                                    "14px",
                                            }}
                                        >
                                            <ArrowBackIcon fontSize="small" />
                                            Back
                                            to
                                            Login
                                        </Link>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Box>

            <Snackbar
                open={
                    snackbar.open
                }
                autoHideDuration={
                    3000
                }
                onClose={() =>
                    setSnackbar(
                        (
                            prev
                        ) => ({
                            ...prev,
                            open: false,
                        })
                    )
                }
                anchorOrigin={{
                    vertical:
                        "top",
                    horizontal:
                        "right",
                }}
            >
                <Alert
                    severity={
                        snackbar.severity
                    }
                    variant="filled"
                >
                    {
                        snackbar.message
                    }
                </Alert>
            </Snackbar>
        </Box>
    );
}
