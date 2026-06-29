import React, { useEffect, useState } from "react";
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Grid,
    Divider,
    Stack,
    Alert,
} from "@mui/material";
import { getData, putData, postData } from "../../Axios/axios"; // your helpers

export default function AccountProfile() {
    const [profile, setProfile] = useState({
        full_name: "",
        email: "",
        phone: "",
    });
    const [loading, setLoading] = useState(false);
    const [savingProfile, setSavingProfile] = useState(false);
    const [pwdLoading, setPwdLoading] = useState(false);
    const [feedback, setFeedback] = useState(null);

    // password form
    const [passwords, setPasswords] = useState({
        current_password: "",
        new_password: "",
        confirm_new_password: "",
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            setLoading(true);
            const res = await getData("/user/auth/profile");
            if (res?.success) {
                const data = res.data;
                setProfile({
                    full_name: data.full_name || "",
                    email: data.email || "",
                    phone: data.phone || "",
                });
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleProfileChange = (key) => (e) =>
        setProfile((s) => ({ ...s, [key]: e.target.value }));

    const saveProfile = async (e) => {
        e?.preventDefault();
        setFeedback(null);

        // simple client validation
        if (!profile.full_name.trim()) {
            setFeedback({ type: "error", text: "Full name is required" });
            return;
        }
        if (!profile.email.trim()) {
            setFeedback({ type: "error", text: "Email is required" });
            return;
        }

        try {
            setSavingProfile(true);
            const res = await putData("/user/auth/profile", profile);
            if (res?.success) {
                setFeedback({ type: "success", text: res.message || "Profile updated" });
                await loadProfile();
            } else {
                setFeedback({ type: "error", text: res?.message || "Update failed" });
            }
        } catch (err) {
            console.error(err);
            setFeedback({ type: "error", text: "An error occurred" });
        } finally {
            setSavingProfile(false);
        }
    };

    const handlePwdChange = (key) => (e) =>
        setPasswords((s) => ({ ...s, [key]: e.target.value }));

    const updatePassword = async (e) => {
        e?.preventDefault();
        setFeedback(null);

        if (!passwords.current_password || !passwords.new_password || !passwords.confirm_new_password) {
            setFeedback({ type: "error", text: "All password fields are required" });
            return;
        }
        if (passwords.new_password.length < 6) {
            setFeedback({ type: "error", text: "New password must be at least 6 characters" });
            return;
        }
        if (passwords.new_password !== passwords.confirm_new_password) {
            setFeedback({ type: "error", text: "New passwords do not match" });
            return;
        }

        try {
            setPwdLoading(true);
            const res = await postData("/user/auth/profile/change-password", {
                current_password: passwords.current_password,
                new_password: passwords.new_password,
            });
            if (res?.success) {
                setFeedback({ type: "success", text: res.message || "Password updated" });
                setPasswords({ current_password: "", new_password: "", confirm_new_password: "" });
            } else {
                setFeedback({ type: "error", text: res?.message || "Update failed" });
            }
        } catch (err) {
            console.error(err);
            setFeedback({ type: "error", text: "An error occurred" });
        } finally {
            setPwdLoading(false);
        }
    };

    return (
        <Box>
            <Paper variant="outlined" sx={{ p: 4, mb: 4, borderRadius: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Personal Information
                </Typography>

                {feedback && (
                    <Box mb={2}>
                        <Alert severity={feedback.type === "error" ? "error" : "success"}>
                            {feedback.text}
                        </Alert>
                    </Box>
                )}

                <Box component="form" onSubmit={saveProfile}>
                    <Grid container spacing={3}>

                        {/* Full Name */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography
                                variant="caption"
                                sx={{
                                    color: "#777",
                                    display: "block",
                                    textAlign: "left",
                                    mb: 0.5,
                                }}
                            >
                                Full Name
                            </Typography>

                            <TextField
                                value={profile.full_name}
                                onChange={handleProfileChange("full_name")}
                                placeholder="Full Name"
                                fullWidth
                                size="small"
                                sx={{
                                    "& .MuiInputBase-root": {
                                        height: 38,
                                        fontSize: 13,
                                    },
                                    "& input": {
                                        padding: "8px 10px",
                                        fontSize: 13,
                                    },
                                }}
                            />
                        </Grid>

                        {/* Email */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography
                                variant="caption"
                                sx={{
                                    color: "#777",
                                    display: "block",
                                    textAlign: "left",
                                    mb: 0.5,
                                }}
                            >
                                Email Address
                            </Typography>

                            <TextField
                                value={profile.email}
                                onChange={handleProfileChange("email")}
                                placeholder="Email Address"
                                fullWidth
                                size="small"
                                sx={{
                                    "& .MuiInputBase-root": {
                                        height: 38,
                                        fontSize: 13,
                                    },
                                    "& input": {
                                        padding: "8px 10px",
                                        fontSize: 13,
                                    },
                                }}
                            />
                        </Grid>

                        {/* Phone */}
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography
                                variant="caption"
                                sx={{
                                    color: "#777",
                                    display: "block",
                                    textAlign: "left",
                                    mb: 0.5,
                                }}
                            >
                                Phone Number
                            </Typography>

                            <TextField
                                value={profile.phone}
                                onChange={handleProfileChange("phone")}
                                placeholder="+91 98765 43210"
                                fullWidth
                                size="small"
                                sx={{
                                    "& .MuiInputBase-root": {
                                        height: 38,
                                        fontSize: 13,
                                    },
                                    "& input": {
                                        padding: "8px 10px",
                                        fontSize: 13,
                                    },
                                }}
                            />
                        </Grid>

                        {/* Save Button */}
                        <Grid size={{ xs: 12 }} sx={{ display: "flex", justifyContent: "flex-start" }}>
                            <Button
                                type="submit"
                                variant="contained"
                                disabled={savingProfile}
                                sx={{
                                    mt: 1.5,
                                    px: 3,
                                    py: 1,
                                    textTransform: "none",
                                    background: "linear-gradient(90deg, #C81F4A 0%, #E95D4D 100%)",
                                }}
                            >
                                {savingProfile ? "Saving..." : "Save Profile"}
                            </Button>
                        </Grid>

                    </Grid>
                </Box>
            </Paper>

            <Paper variant="outlined" sx={{ p: 4, borderRadius: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    Password & Security
                </Typography>

                <Box component="form" onSubmit={updatePassword}>
                    <Grid container spacing={3}>

                        {/* Current Password */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Typography
                                variant="caption"
                                sx={{
                                    color: "#777",
                                    display: "block",
                                    textAlign: "left",
                                    mb: 0.5,
                                }}
                            >
                                Current Password
                            </Typography>

                            <TextField
                                type="password"
                                value={passwords.current_password}
                                onChange={handlePwdChange("current_password")}
                                fullWidth
                                size="small"
                            />
                        </Grid>

                        {/* New Password */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Typography
                                variant="caption"
                                sx={{
                                    color: "#777",
                                    display: "block",
                                    textAlign: "left",
                                    mb: 0.5,
                                }}
                            >
                                New Password
                            </Typography>

                            <TextField
                                type="password"
                                value={passwords.new_password}
                                onChange={handlePwdChange("new_password")}
                                fullWidth
                                size="small"
                            />
                        </Grid>

                        {/* Confirm Password */}
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Typography
                                variant="caption"
                                sx={{
                                    color: "#777",
                                    display: "block",
                                    textAlign: "left",
                                    mb: 0.5,
                                }}
                            >
                                Confirm New Password
                            </Typography>

                            <TextField
                                type="password"
                                value={passwords.confirm_new_password}
                                onChange={handlePwdChange("confirm_new_password")}
                                fullWidth
                                size="small"
                            />
                        </Grid>

                        {/* Submit Button */}
                        {/* Submit Button */}
                        <Grid size={{ xs: 12 }}>
                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "flex-start",
                                    mt: 1.5,
                                }}
                            >
                                <Button
                                    type="submit"
                                    variant="outlined"
                                    disabled={pwdLoading}
                                    sx={{
                                        px: 3,
                                        py: 1,
                                        textTransform: "none",
                                        borderColor: "#ccc",
                                    }}
                                >
                                    {pwdLoading ? "Updating..." : "Update Password"}
                                </Button>
                            </Box>
                        </Grid>

                    </Grid>
                </Box>
            </Paper>
        </Box>
    );
}