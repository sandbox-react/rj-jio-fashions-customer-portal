import { useState } from "react";
import {
    Box,
    Grid,
    Typography,
    TextField,
    Button,
    Checkbox,
    FormControlLabel,
    IconButton,
    InputAdornment,
    CircularProgress,
} from "@mui/material";

import {
    Visibility,
    VisibilityOff,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { postData } from "../../Axios/axios";

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);

    const [showPassword, setShowPassword] =
        useState(false);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const response = await postData(
                "/user/auth/login",
                {
                    email,
                    password,
                }
            );
            console.log(response);

            if (response?.success) {
                localStorage.setItem(
                    "token",
                    response.data.token
                );

                localStorage.setItem(
                    "user",
                    JSON.stringify(response.data.user)
                );

                navigate("/");
            } else {
                setError(
                    response?.message ||
                    "Login failed"
                );
            }
        } catch (error) {
            console.log(error);

            setError(
                error?.response?.data?.message ||
                "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#ffffff",
                p: 2,
                py: 6
            }}
        >
            <Grid
                container
                sx={{
                    maxWidth: 1400,
                    minHeight: {
                        xs: "auto",
                        md: 760,
                    },
                    bgcolor: "#fff",
                }}
            >
                {/* LEFT SIDE IMAGE */}

                <Grid
                    size={{ xs: 12, md: 6 }}
                    sx={{
                        position: "relative",
                        minHeight: {
                            xs: 400,
                            md: 760,
                        },
                    }}
                >
                    <Box
                        component="img"
                        src="/Images/login.png"
                        alt="login"
                        sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                        }}
                    />


                </Grid>

                {/* RIGHT SIDE LOGIN */}

                <Grid
                    size={{ xs: 12, md: 6 }}
                    sx={{
                        background: "#FBF9F8",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        p: {
                            xs: 4,
                            md: 8,
                        },
                    }}
                >
                    <Box
                        sx={{
                            width: "100%",
                            maxWidth: 430,
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: {
                                    xs: 36,
                                    md: 52,
                                },
                                fontWeight: 700,
                                color: "#222",
                                mb: 1,
                            }}
                        >
                            Welcome Back
                        </Typography>

                        <Typography
                            sx={{
                                color: "#666",
                                mb: 6,
                            }}
                        >
                            Please enter your
                            credentials to access
                            your account.
                        </Typography>

                        <Box
                            component="form"
                            onSubmit={handleLogin}
                        >
                            <Typography
                                sx={{
                                    fontSize: 12,
                                    color: "#666",
                                    mb: 1,
                                    letterSpacing:
                                        "1px",
                                    textAlign: "left"
                                }}
                            >
                                EMAIL ADDRESS
                            </Typography>

                            <TextField
                                fullWidth
                                variant="standard"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) =>
                                    setEmail(
                                        e.target.value
                                    )
                                }
                                sx={{
                                    mb: 4,
                                }}
                            />

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent:
                                        "space-between",
                                    mb: 1,
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontSize: 12,
                                        color: "#666",
                                        letterSpacing:
                                            "1px",
                                    }}
                                >
                                    PASSWORD
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 12,
                                        color:
                                            "#5673C8",
                                        cursor:
                                            "pointer",
                                    }}
                                    onClick={() =>
                                        navigate(
                                            "/forgot-password"
                                        )
                                    }
                                >
                                    Forgot
                                    Password?
                                </Typography>
                            </Box>

                            <TextField
                                fullWidth
                                variant="standard"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() =>
                                                    setShowPassword(
                                                        !showPassword
                                                    )
                                                }
                                            >
                                                {showPassword ? (
                                                    <VisibilityOff />
                                                ) : (
                                                    <Visibility />
                                                )}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            {error && (
                                <Typography
                                    color="error"
                                    sx={{
                                        mt: 2,
                                    }}
                                >
                                    {error}
                                </Typography>
                            )}

                            <FormControlLabel
                                sx={{
                                    mt: 3,
                                    mb: 4,
                                }}
                                control={
                                    <Checkbox
                                        checked={
                                            remember
                                        }
                                        onChange={(
                                            e
                                        ) =>
                                            setRemember(
                                                e
                                                    .target
                                                    .checked
                                            )
                                        }
                                        sx={{
                                            color:
                                                "#D44A62",
                                        }}
                                    />
                                }
                                label="Keep me signed in"
                            />

                            <Button
                                type="submit"
                                fullWidth
                                disabled={loading}
                                sx={{
                                    height: 56,
                                    borderRadius: 1,
                                    color: "#fff",
                                    fontWeight: 600,
                                    background:
                                        "linear-gradient(90deg,#C41E3A 0%,#F66A4A 100%)",
                                    "&:hover": {
                                        background:
                                            "linear-gradient(90deg,#C41E3A 0%,#F66A4A 100%)",
                                    },
                                }}
                            >
                                {loading ? (
                                    <CircularProgress
                                        size={22}
                                        color="inherit"
                                    />
                                ) : (
                                    "SIGN IN"
                                )}
                            </Button>

                            <Typography
                                sx={{
                                    mt: 5,
                                    textAlign:
                                        "center",
                                    color: "#555",
                                }}
                            >
                                Don't have an
                                account?{" "}
                                <Box
                                    component="span"
                                    sx={{
                                        color:
                                            "#C41E3A",
                                        fontWeight:
                                            600,
                                        cursor:
                                            "pointer",
                                    }}
                                    onClick={() =>
                                        navigate(
                                            "/register"
                                        )
                                    }
                                >
                                    Register Now
                                </Box>
                            </Typography>
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}