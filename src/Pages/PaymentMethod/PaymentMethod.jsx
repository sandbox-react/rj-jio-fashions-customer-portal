import React, { useEffect, useState } from "react";
import {
    Box,
    Paper,
    Typography,
    Button,
    Grid,
    IconButton,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    Chip,
    Stack,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import StarIcon from "@mui/icons-material/Star";
import AddIcon from "@mui/icons-material/Add";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

import { getData, postData, putData, deleteData } from "../../Axios/axios";
// Ensure these helpers exist and wrap axios appropriately.

export default function PaymentMethods() {
    const [methods, setMethods] = useState([]);
    const [loading, setLoading] = useState(false);

    const [dialogOpen, setDialogOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const [form, setForm] = useState({
        payment_type: "card", // card | upi | wallet
        card_holder_name: "",
        card_last4: "",
        card_brand: "visa",
        expiry_month: "",
        expiry_year: "",
        upi_id: "",
        wallet_name: "",
        is_default: false,
    });

    const loadMethods = async () => {
        try {
            setLoading(true);
            const res = await getData("/user/payment-methods");
            if (res?.success) setMethods(res.data || []);
            else setMethods([]);
        } catch (err) {
            console.error(err);
            setMethods([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadMethods();
    }, []);

    const openCreate = () => {
        setEditing(null);
        setForm({
            payment_type: "card",
            card_holder_name: "",
            card_last4: "",
            card_brand: "visa",
            expiry_month: "",
            expiry_year: "",
            upi_id: "",
            wallet_name: "",
            is_default: false,
        });
        setDialogOpen(true);
    };

    const openEdit = (m) => {
        setEditing(m);
        setForm({
            payment_type: m.payment_type || "card",
            card_holder_name: m.card_holder_name || "",
            card_last4: m.card_last4 || (m.card_last4 ? m.card_last4 : ""),
            card_brand: m.card_brand || "visa",
            expiry_month: m.expiry_month || "",
            expiry_year: m.expiry_year || "",
            upi_id: m.upi_id || "",
            wallet_name: m.wallet_name || "",
            is_default: !!m.is_default,
        });
        setDialogOpen(true);
    };

    const closeDialog = () => {
        setDialogOpen(false);
        setEditing(null);
    };

    const handleSave = async () => {
        try {
            setLoading(true);
            const payload = { ...form };
            let res;
            if (editing && editing.id) {
                res = await putData(`/user/payment-methods/${editing.id}`, payload);
            } else {
                res = await postData("/user/payment-methods", payload);
            }
            if (res?.success) {
                await loadMethods();
                closeDialog();
            } else {
                alert(res?.message || "Save failed");
            }
        } catch (err) {
            console.error(err);
            alert("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this payment method?")) return;
        try {
            setLoading(true);
            const res = await deleteData(`/user/payment-methods/${id}`);
            if (res?.success) {
                await loadMethods();
            } else {
                alert(res?.message || "Delete failed");
            }
        } catch (err) {
            console.error(err);
            alert("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    const setDefault = async (id) => {
        try {
            setLoading(true);
            const res = await putData(`/user/payment-methods/${id}`, { is_default: true });
            if (res?.success) await loadMethods();
            else alert(res?.message || "Failed");
        } catch (err) {
            console.error(err);
            alert("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    const renderCard = (m) => {
        const last4 = m.card_last4 || "****";
        const brandLabel = (m.card_brand || "").toUpperCase();
        const expire = m.expiry_month && m.expiry_year ? `${m.expiry_month}/${m.expiry_year}` : "-";
        return (
            <Paper
                key={m.id}
                variant="outlined"
                sx={{
                    p: 3,
                    borderRadius: 3,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                    bgcolor: "#F9F7F6",
                    border: "1px solid #E3BEBE4D",
                }}
            >
                {/* LEFT ICON */}
                <Box
                    sx={{
                        width: 44,
                        height: 44,
                        borderRadius: 2,
                        bgcolor: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 20,
                        flexShrink: 0,
                        border: "1px solid #eee",
                    }}
                >
                    {m.payment_type === "card"
                        ? "💳"
                        : m.payment_type === "upi"
                            ? "🔗"
                            : "👝"}
                </Box>

                {/* MIDDLE CONTENT (RIGHT SIDE BLOCK) */}
                <Box sx={{ flex: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                    {/* TEXT SECTION */}
                    <Box>
                        <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="h6" fontWeight={700}>
                                {m.payment_type === "card"
                                    ? `•••• •••• ${last4}`
                                    : m.payment_type === "upi"
                                        ? m.upi_id
                                        : m.wallet_name}
                            </Typography>

                            {m.is_default && (
                                <Chip
                                    icon={<CheckIcon />}
                                    label="DEFAULT"
                                    size="small"
                                    color="success"
                                />
                            )}
                        </Box>

                        {/* secondary info */}
                        {m.payment_type === "card" && (
                            <Box display="flex" gap={3}>
                                <Typography variant="caption" color="text.secondary">
                                    EXPIRES {expire}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {brandLabel}
                                </Typography>
                            </Box>
                        )}

                        {m.payment_type === "upi" && (
                            <Typography variant="body2" color="text.secondary">
                                UPI ID: {m.upi_id}
                            </Typography>
                        )}

                        {m.payment_type === "wallet" && (
                            <Typography variant="body2" color="text.secondary">
                                Wallet: {m.wallet_name} • Balance: ₹
                                {Number(m.wallet_balance || 0).toLocaleString("en-IN")}
                            </Typography>
                        )}
                    </Box>

                    {/* ACTIONS (RIGHT SIDE) */}
                    <Box display="flex" alignItems="center" gap={1}>
                        <IconButton size="small" onClick={() => openEdit(m)}>
                            <EditIcon />
                        </IconButton>

                        <IconButton size="small" onClick={() => handleDelete(m.id)}>
                            <DeleteIcon />
                        </IconButton>

                        {!m.is_default && (
                            <Button
                                size="small"
                                variant="outlined"
                                onClick={() => setDefault(m.id)}
                                startIcon={<StarIcon />}
                            >
                                Set Default
                            </Button>
                        )}
                    </Box>
                </Box>
            </Paper>
        );
};

return (
    <Box>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} sx={{mb:"40px"}}>
            <Box>
                <Typography variant="h5" fontWeight={700}>Saved Payment Methods</Typography>
                <Typography variant="body2" color="text.secondary">Manage your saved payment methods</Typography>
            </Box>

            <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate} sx={{ bgcolor: "#C81F4A", "&:hover": { bgcolor: "#a4153d" } }}>
                Add New Payment Method
            </Button>
        </Box>

        <Grid container spacing={2}>
            {methods.length === 0 ? (
                <Grid size={{ xs: 12 }}>
                    <Paper variant="outlined" sx={{ p: 4, textAlign: "center" }}>
                        <Typography>No saved payment methods.</Typography>
                    </Paper>
                </Grid>
            ) : (
                methods.map((m) => (
                    <Grid key={m.id} size={{ xs: 12, md: 6 }} sx={{mb:"30px"}}>
                        {renderCard(m)}
                    </Grid>
                ))
            )}
        </Grid>

        {/* Dialog: add / edit */}
        <Dialog open={dialogOpen} onClose={closeDialog} fullWidth maxWidth="sm">
            <DialogTitle>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography>{editing ? "Edit Payment Method" : "Add Payment Method"}</Typography>
                    <IconButton onClick={closeDialog}><CloseIcon /></IconButton>
                </Box>
            </DialogTitle>

            <DialogContent dividers>
                <Stack spacing={2} mt={1}>
                    <FormControl fullWidth size="small">
                        <InputLabel id="ptype-label">Payment Type</InputLabel>
                        <Select
                            labelId="ptype-label"
                            label="Payment Type"
                            value={form.payment_type}
                            onChange={(e) => setForm((s) => ({ ...s, payment_type: e.target.value }))}
                        >
                            <MenuItem value="card">Card</MenuItem>
                            <MenuItem value="upi">UPI</MenuItem>
                            <MenuItem value="wallet">Wallet</MenuItem>
                        </Select>
                    </FormControl>

                    {form.payment_type === "card" && (
                        <>
                            <TextField
                                label="Card Holder Name"
                                size="small"
                                fullWidth
                                value={form.card_holder_name}
                                onChange={(e) => setForm((s) => ({ ...s, card_holder_name: e.target.value }))}
                            />
                            <TextField
                                label="Card Last 4 Digits"
                                size="small"
                                fullWidth
                                value={form.card_last4}
                                onChange={(e) => setForm((s) => ({ ...s, card_last4: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                            />
                            <FormControl size="small" fullWidth>
                                <InputLabel id="brand-label">Card Brand</InputLabel>
                                <Select
                                    labelId="brand-label"
                                    label="Card Brand"
                                    value={form.card_brand}
                                    onChange={(e) => setForm((s) => ({ ...s, card_brand: e.target.value }))}
                                >
                                    <MenuItem value="visa">Visa</MenuItem>
                                    <MenuItem value="mastercard">Mastercard</MenuItem>
                                    <MenuItem value="rupay">RuPay</MenuItem>
                                    <MenuItem value="amex">Amex</MenuItem>
                                    <MenuItem value="discover">Discover</MenuItem>
                                    <MenuItem value="other">Other</MenuItem>
                                </Select>
                            </FormControl>

                            <Box display="flex" gap={2}>
                                <TextField
                                    label="Expiry Month (MM)"
                                    size="small"
                                    value={form.expiry_month}
                                    onChange={(e) => setForm((s) => ({ ...s, expiry_month: e.target.value.replace(/\D/g, "").slice(0, 2) }))}
                                    sx={{ flex: 1 }}
                                />
                                <TextField
                                    label="Expiry Year (YYYY)"
                                    size="small"
                                    value={form.expiry_year}
                                    onChange={(e) => setForm((s) => ({ ...s, expiry_year: e.target.value.replace(/\D/g, "").slice(0, 4) }))}
                                    sx={{ flex: 1 }}
                                />
                            </Box>
                        </>
                    )}

                    {form.payment_type === "upi" && (
                        <TextField
                            label="UPI ID"
                            size="small"
                            fullWidth
                            value={form.upi_id}
                            onChange={(e) => setForm((s) => ({ ...s, upi_id: e.target.value }))}
                        />
                    )}

                    {form.payment_type === "wallet" && (
                        <TextField
                            label="Wallet Name"
                            size="small"
                            fullWidth
                            value={form.wallet_name}
                            onChange={(e) => setForm((s) => ({ ...s, wallet_name: e.target.value }))}
                        />
                    )}

                    <FormControl fullWidth size="small">
                        <Select
                            value={form.is_default ? "yes" : "no"}
                            onChange={(e) => setForm((s) => ({ ...s, is_default: e.target.value === "yes" }))}
                        >
                            <MenuItem value="no">Not Default</MenuItem>
                            <MenuItem value="yes">Set as Default</MenuItem>
                        </Select>
                    </FormControl>
                </Stack>
            </DialogContent>

            <DialogActions>
                <Button onClick={closeDialog}>Cancel</Button>
                <Button variant="contained" onClick={handleSave} sx={{ bgcolor: "#C81F4A", "&:hover": { bgcolor: "#a4153d" } }}>
                    {editing ? "Update" : "Save"}
                </Button>
            </DialogActions>
        </Dialog>
    </Box>
);
}