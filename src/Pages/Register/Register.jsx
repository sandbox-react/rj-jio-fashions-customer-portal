import React, { useState } from "react";
import {
    Box,
    Grid,
    Typography,
    TextField,
    Button,
    Checkbox,
    FormControlLabel,
    Link,
    InputAdornment,
    IconButton,
} from "@mui/material";
import { Snackbar, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { postData } from "../../Axios/axios";

import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        newsletter: false,
        terms: false,
    });
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const handleChange = (e) => {
        const { name, value, checked, type } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? checked
                    : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.fullName.trim()) {
            return setSnackbar({
                open: true,
                message: "Full name is required",
                severity: "error",
            });
        }

        if (!formData.email.trim()) {
            return setSnackbar({
                open: true,
                message: "Email is required",
                severity: "error",
            });
        }

        if (!formData.password) {
            return setSnackbar({
                open: true,
                message: "Password is required",
                severity: "error",
            });
        }

        if (formData.password.length < 6) {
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
                message: "Passwords do not match",
                severity: "error",
            });
        }

        if (!formData.terms) {
            return setSnackbar({
                open: true,
                message:
                    "Please accept Terms & Conditions",
                severity: "error",
            });
        }

        try {
            setLoading(true);

            const payload = {
                full_name: formData.fullName,
                email: formData.email,
                password: formData.password,
            };

            const response = await postData(
                "/user/auth/register",
                payload
            );

            if (response?.success) {
                setSnackbar({
                    open: true,
                    message:
                        response.message ||
                        "Registration successful",
                    severity: "success",
                });

                setFormData({
                    fullName: "",
                    email: "",
                    password: "",
                    confirmPassword: "",
                    newsletter: false,
                    terms: false,
                });

                setTimeout(() => {
                    navigate("/login");
                }, 1500);
            }
        } catch (error) {
            setSnackbar({
                open: true,
                message:
                    error?.response?.data?.message ||
                    "Registration failed",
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
                bgcolor: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                py: 4,
                px: 2,
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    maxWidth: "1450px",
                    bgcolor: "#FBF9F8",
                }}
            >
                <Grid container>
                    {/* LEFT IMAGE SECTION */}
                    <Grid
                        size={{
                            xs: 12,
                            md: 6,
                        }}
                    >
                        <Box
                            sx={{
                                position: "relative",
                                height: {
                                    xs: 500,
                                    md: 900,
                                },
                                overflow: "hidden",
                            }}
                        >
                            <Box
                                component="img"
                                src="/Images/Register.svg"
                                alt="Register"
                                sx={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                }}
                            />

                            
                        </Box>
                    </Grid>

                    {/* RIGHT REGISTER SECTION */}
                    <Grid
                        size={{
                            xs: 12,
                            md: 6,
                        }}
                    >
                        <Box
                            sx={{
                                height: "100%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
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
                                    maxWidth: "520px",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: {
                                            xs: "38px",
                                            md: "52px",
                                        },
                                        fontWeight: 700,
                                        color: "#222",
                                        mb: 1,
                                    }}
                                >
                                    Create your account
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "#666",
                                        mb: 5,
                                        fontSize: "15px",
                                    }}
                                >
                                    Step into a world of curated
                                    elegance and exclusive
                                    fashion.
                                </Typography>

                                <Box
                                    component="form"
                                    onSubmit={
                                        handleSubmit
                                    }
                                >
                                    {/* FULL NAME */}
                                    <Typography
                                        sx={{
                                            fontSize:
                                                "11px",
                                            letterSpacing:
                                                "1px",
                                            color:
                                                "#999",
                                            mb: 1,
                                            fontWeight:
                                                600,
                                            textAlign: "left"
                                        }}
                                    >
                                        FULL NAME
                                    </Typography>

                                    <TextField
                                        fullWidth
                                        variant="standard"
                                        name="fullName"
                                        value={
                                            formData.fullName
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        placeholder="Jane Doe"
                                        sx={{
                                            mb: 4,
                                        }}
                                    />

                                    {/* EMAIL */}
                                    <Typography
                                        sx={{
                                            fontSize:
                                                "11px",
                                            letterSpacing:
                                                "1px",
                                            color:
                                                "#999",
                                            mb: 1,
                                            fontWeight:
                                                600,
                                            textAlign: "left"
                                        }}
                                    >
                                        EMAIL ADDRESS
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
                                        placeholder="jane@example.com"
                                        sx={{
                                            mb: 4,
                                        }}
                                    />

                                    {/* PASSWORDS */}
                                    <Grid
                                        container
                                        spacing={3}
                                    >
                                        <Grid
                                            size={{
                                                xs: 12,
                                                sm: 6,
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontSize:
                                                        "11px",
                                                    letterSpacing:
                                                        "1px",
                                                    color:
                                                        "#999",
                                                    mb: 1,
                                                    fontWeight:
                                                        600,
                                                    textAlign: "left"
                                                }}
                                            >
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
                                            />
                                        </Grid>

                                        <Grid
                                            size={{
                                                xs: 12,
                                                sm: 6,
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    fontSize:
                                                        "11px",
                                                    letterSpacing:
                                                        "1px",
                                                    color:
                                                        "#999",
                                                    mb: 1,
                                                    fontWeight:
                                                        600,
                                                    textAlign: "left"
                                                }}
                                            >
                                                CONFIRM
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
                                            />
                                        </Grid>
                                    </Grid>

                                    {/* CHECKBOXES */}
                                    <Box
                                        sx={{
                                            mt: 5,
                                        }}
                                    >
                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    size="small"
                                                    checked={
                                                        formData.newsletter
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    name="newsletter"
                                                />
                                            }
                                            label={
                                                <Typography
                                                    sx={{
                                                        fontSize:
                                                            "13px",
                                                        color:
                                                            "#555",
                                                    }}
                                                >
                                                    Sign me up
                                                    for the
                                                    newsletter
                                                    to receive
                                                    exclusive
                                                    offers and
                                                    trend
                                                    updates.
                                                </Typography>
                                            }
                                        />

                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    size="small"
                                                    checked={
                                                        formData.terms
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    name="terms"
                                                />
                                            }
                                            label={
                                                <Typography
                                                    sx={{
                                                        fontSize:
                                                            "13px",
                                                        color:
                                                            "#555",
                                                    }}
                                                >
                                                    I agree to
                                                    the{" "}
                                                    <Link
                                                        href="#"
                                                        underline="none"
                                                        color="#C81F4A"
                                                    >
                                                        Terms
                                                        of
                                                        Service
                                                    </Link>{" "}
                                                    and{" "}
                                                    <Link
                                                        href="#"
                                                        underline="none"
                                                        color="#C81F4A"
                                                    >
                                                        Privacy
                                                        Policy
                                                    </Link>
                                                    .
                                                </Typography>
                                            }
                                        />
                                    </Box>

                                    {/* BUTTON */}
                                    <Button
                                        fullWidth
                                        type="submit"
                                        variant="contained"
                                        disabled={loading}
                                        sx={{
                                            mt: 4,
                                            height: 56,
                                            borderRadius: "4px",
                                            background:
                                                "linear-gradient(90deg,#C81F4A 0%,#FF8A50 100%)",
                                            fontWeight: 700,
                                            letterSpacing: "1px",
                                            textTransform: "uppercase",
                                            boxShadow:
                                                "0 8px 20px rgba(200,31,74,0.25)",
                                        }}
                                    >
                                        {loading
                                            ? "CREATING ACCOUNT..."
                                            : "CREATE ACCOUNT"}
                                    </Button>

                                    <Typography
                                        align="center"
                                        sx={{
                                            mt: 4,
                                            color:
                                                "#555",
                                            fontSize:
                                                "15px",
                                        }}
                                    >
                                        Already have an
                                        account?{" "}
                                        <Link
                                            component="button"
                                            underline="none"
                                            onClick={() => navigate("/login")}
                                            sx={{
                                                color: "#C81F4A",
                                                fontWeight: 600,
                                                cursor: "pointer",
                                            }}
                                        >
                                            Log in here
                                        </Link>
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Box>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={() =>
                    setSnackbar((prev) => ({
                        ...prev,
                        open: false,
                    }))
                }
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                }}
            >
                <Alert
                    severity={snackbar.severity}
                    variant="filled"
                    onClose={() =>
                        setSnackbar((prev) => ({
                            ...prev,
                            open: false,
                        }))
                    }
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}