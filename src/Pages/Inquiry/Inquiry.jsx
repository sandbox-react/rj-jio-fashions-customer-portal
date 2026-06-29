
import React, { useState } from "react";
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Alert,
    Stack,
    Grid,
    Divider,
} from "@mui/material";
import { postData } from "../../Axios/axios"; // ensure this helper exists and wraps axios.post

// Leaflet / react-leaflet imports
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icon issue with webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
    iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
    shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function ContactUs() {
    const [form, setForm] = useState({
        full_name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState({ type: "", text: "" });

    const handleChange = (key) => (e) =>
        setForm((s) => ({ ...s, [key]: e.target.value }));

    const validate = () => {
        if (!form.full_name.trim()) return "Full name is required";
        if (!form.email.trim()) return "Email is required";
        if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Enter a valid email";
        if (!form.subject.trim()) return "Subject is required";
        if (!form.message.trim()) return "Message is required";
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFeedback({ type: "", text: "" });

        const err = validate();
        if (err) {
            setFeedback({ type: "error", text: err });
            return;
        }

        try {
            setLoading(true);
            const payload = {
                full_name: form.full_name,
                email: form.email,
                subject: form.subject,
                message: form.message,
            };
            console.log(payload);
            const res = await postData("/user/contact", payload);
            console.log(res);

            if (res?.success) {
                setFeedback({ type: "success", text: "Inquiry submitted successfully." });
                setForm({ full_name: "", email: "", subject: "", message: "" });
            } else {
                setFeedback({ type: "error", text: res?.message || "Submission failed." });
            }
        } catch (err) {
            console.error(err);
            setFeedback({ type: "error", text: "An error occurred. Please try again." });
        } finally {
            setLoading(false);
        }
    };

    // Flagship stores with random addresses and coordinates (lat, lng)
    const stores = [
        {
            id: 1,
            city: "Mumbai, India",
            address: "7th Floor, Jio World Plaza, BKC, Mumbai 400051",
            phone: "+91 22 4500 1000",
            coords: [19.07283, 72.88385],
        },
        {
            id: 2,
            city: "New Delhi, India",
            address: "The Emporio, Nelson Mandela Marg, New Delhi 110070",
            phone: "+91 11 6700 2000",
            coords: [28.58288, 77.20764],
        },
        {
            id: 3,
            city: "London, UK",
            address: "150 Bond Street, Mayfair, London W1S 2AS",
            phone: "+44 20 7493 0000",
            coords: [51.51542, -0.14760],
        },
    ];

    return (
        <Box sx={{ maxWidth: 1100, mx: "auto", px: 2, py: 6 }}>
            <Typography
                align="center"
                sx={{ color: "#C81F4A", fontWeight: 700, letterSpacing: 0.5 }}
            >
                CONCIERGE & SUPPORT
            </Typography>

            <Typography align="center" variant="h4" sx={{ fontWeight: 800, mt: 1, mb: 1 }}>
                At Your Service
            </Typography>

            <Typography align="center" sx={{ color: "#666", mb: 4 }}>
                Experience bespoke hospitality. From styling advice to order inquiries,
                our dedicated team is here to assist you in every step of your journey
                with JIO Fashions.
            </Typography>

            <Grid container spacing={4}>
                {/* Left: form */}
                <Grid size={{ xs: 12, md: 7 }}>
                    <Paper
                        component="form"
                        onSubmit={handleSubmit}
                        variant="outlined"
                        sx={{
                            px: 4,
                            py: 4,
                            borderRadius: 2,
                            bgcolor: "#fff",
                            mb:10
                        }}
                    >
                        <Typography sx={{ fontWeight: 700, mb: 2 }}>Send an Inquiry</Typography>

                        <Stack spacing={2}>
                            {feedback.text && (
                                <Alert severity={feedback.type === "error" ? "error" : "success"}>
                                    {feedback.text}
                                </Alert>
                            )}

                            <Box display="flex" gap={2}>
                                <TextField
                                    label="Full Name"
                                    value={form.full_name}
                                    onChange={handleChange("full_name")}
                                    size="small"
                                    fullWidth
                                />
                                <TextField
                                    label="Email Address"
                                    value={form.email}
                                    onChange={handleChange("email")}
                                    size="small"
                                    fullWidth
                                />
                            </Box>

                            <TextField
                                label="Subject"
                                value={form.subject}
                                onChange={handleChange("subject")}
                                size="small"
                                fullWidth
                            />

                            <TextField
                                label="Message"
                                value={form.message}
                                onChange={handleChange("message")}
                                size="small"
                                fullWidth
                                multiline
                                rows={5}
                            />

                            <Box display="flex" justifyContent="flex-start" mt={1}>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    sx={{
                                        background: "linear-gradient(90deg, #C81F4A 0%, #E95D4D 100%)",
                                        color: "#fff",
                                        px: 3,
                                        py: 1,
                                        textTransform: "none",
                                        fontWeight: 700,
                                    }}
                                    disabled={loading}
                                >
                                    {loading ? "Submitting..." : "SUBMIT REQUEST"}
                                </Button>
                            </Box>
                        </Stack>
                    </Paper>

                    <Box mt={10}>
                        <Paper
                            variant="outlined"
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                                p: 4,
                                borderRadius: 2,
                                bgcolor: "#2B2B2B", // Light black
                                color: "#fff",
                                border: "1px solid rgba(255,255,255,0.08)",
                            }}
                        >
                            <Box sx={{ flex: 1 }}>
                                <Typography
                                    variant="h5"
                                    sx={{
                                        fontWeight: 700,
                                        color: "#fff",
                                    }}
                                >
                                    Style Concierge
                                </Typography>

                                <Typography
                                    sx={{
                                        color: "#D6D6D6",
                                        mt: 2,
                                        lineHeight: 1.8,
                                        maxWidth: 550,
                                    }}
                                >
                                    Book a 1-on-1 private appointment with our lead stylists.
                                    Available in-store or virtually for a curated selection tailored
                                    to your occasion.
                                </Typography>

                                <Button
                                    variant="outlined"
                                    sx={{
                                        mt: 3,
                                        color: "#fff",
                                        borderColor: "#fff",
                                        px: 3,
                                        py: 1,
                                        "&:hover": {
                                            bgcolor: "#fff",
                                            color: "#2B2B2B",
                                            borderColor: "#fff",
                                        },
                                    }}
                                >
                                    BOOK APPOINTMENT
                                </Button>
                            </Box>
                        </Paper>
                    </Box>
                </Grid>

                {/* Right: flagship stores */}
                <Grid size={{ xs: 12, md: 5 }}>
                    <Box>
                        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                            <Typography variant="h6">Our Flagship Stores</Typography>
                        </Box>
                        <Divider sx={{ mb: 2 }} />

                        <Stack spacing={2}>
                            {stores.map((s) => (
                                <Paper key={s.id} variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                                    <Box display="flex" gap={2}>
                                        <Box sx={{ width: 10, mt: 0.5 }}>
                                            <Box
                                                component="span"
                                                sx={{
                                                    display: "inline-block",
                                                    width: 12,
                                                    height: 12,
                                                    borderRadius: "50%",
                                                    bgcolor: "#C81F4A",
                                                }}
                                            />
                                        </Box>

                                        <Box sx={{ flex: 1 }}>
                                            <Typography sx={{ fontWeight: 700 }}>{s.city}</Typography>
                                            <Typography sx={{ color: "#666", fontSize: 13 }}>{s.address}</Typography>
                                            <Typography sx={{ color: "#666", fontSize: 13, mt: 0.5 }}>{s.phone}</Typography>

                                            <Box sx={{ mt: 1 }}>
                                                <Paper variant="outlined" sx={{ height: 160, overflow: "hidden", borderRadius: 1 }}>
                                                    <MapContainer
                                                        center={s.coords}
                                                        zoom={13}
                                                        style={{ height: "100%", width: "100%" }}
                                                        scrollWheelZoom={false}
                                                    >
                                                        <TileLayer
                                                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                                        />
                                                        <Marker position={s.coords}>
                                                            <Popup>
                                                                <strong>{s.city}</strong>
                                                                <br />
                                                                {s.address}
                                                            </Popup>
                                                        </Marker>
                                                    </MapContainer>
                                                </Paper>
                                            </Box>
                                        </Box>
                                    </Box>
                                </Paper>
                            ))}
                        </Stack>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
}


