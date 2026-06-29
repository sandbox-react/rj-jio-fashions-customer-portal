import React, { useEffect, useState } from "react";
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Grid,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    Checkbox,
    FormControlLabel,
    IconButton,
    Divider,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    Chip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import HomeIcon from "@mui/icons-material/Home";
import WorkIcon from "@mui/icons-material/Work";
import CloseIcon from "@mui/icons-material/Close";

import { getData, postData, putData, deleteData } from "../../Axios/axios";
// ensure these helpers exist and wrap axios appropriately

export default function Address() {
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(false);

    const [formOpen, setFormOpen] = useState(false);
    const [editing, setEditing] = useState(null); // address object when editing

    const [form, setForm] = useState({
        full_name: "",
        phone: "",
        flat_house_no: "",
        building_name: "",
        street_address: "",
        landmark: "",
        city: "",
        state: "",
        pincode: "",
        country: "India",
        is_default: false,
        address_type: "", // optional: "Home" | "Work" | ""
    });

    const [error, setError] = useState("");

    useEffect(() => {
        loadAddresses();
    }, []);

    const loadAddresses = async () => {
        try {
            setLoading(true);
            const res = await getData("/user/addresses");
            if (res?.success) setAddresses(res.data || []);
            else setAddresses([]);
        } catch (err) {
            console.error(err);
            setAddresses([]);
        } finally {
            setLoading(false);
        }
    };

    const openCreate = () => {
        setEditing(null);
        setForm({
            full_name: "",
            phone: "",
            flat_house_no: "",
            building_name: "",
            street_address: "",
            landmark: "",
            city: "",
            state: "",
            pincode: "",
            country: "India",
            is_default: false,
            address_type: "",
        });
        setError("");
        setFormOpen(true);
    };

    const openEdit = (addr) => {
        setEditing(addr);
        setForm({
            full_name: addr.full_name || "",
            phone: addr.phone || "",
            flat_house_no: addr.flat_house_no || "",
            building_name: addr.building_name || "",
            street_address: addr.street_address || "",
            landmark: addr.landmark || "",
            city: addr.city || "",
            state: addr.state || "",
            pincode: addr.pincode || "",
            country: addr.country || "India",
            is_default: !!addr.is_default,
            address_type: addr.address_type || "",
        });
        setError("");
        setFormOpen(true);
    };

    const closeForm = () => {
        setFormOpen(false);
        setEditing(null);
        setError("");
    };

    const validate = () => {
        if (!form.full_name.trim()) return "Full name is required";
        if (!form.phone.trim()) return "Phone is required";
        if (!form.flat_house_no.trim()) return "Flat / House No. is required";
        if (!form.street_address.trim()) return "Street address is required";
        if (!form.city.trim()) return "City is required";
        if (!form.state.trim()) return "State is required";
        if (!form.pincode.trim()) return "Pincode is required";
        return null;
    };

    const saveAddress = async (e) => {
        e.preventDefault();
        const err = validate();
        if (err) {
            setError(err);
            return;
        }
        try {
            setLoading(true);
            const payload = { ...form };
            let res;
            if (editing && editing.id) {
                res = await putData(`/user/addresses/${editing.id}`, payload);
            } else {
                res = await postData("/user/addresses", payload);
            }
            if (res?.success) {
                await loadAddresses();
                closeForm();
            } else {
                setError(res?.message || "Failed to save address");
            }
        } catch (err) {
            console.error(err);
            setError("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const confirmDelete = async (id) => {
        if (!window.confirm("Delete this address?")) return;
        try {
            setLoading(true);
            const res = await deleteData(`/user/addresses/${id}`);
            if (res?.success) {
                await loadAddresses();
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

    const setDefault = async (addr) => {
        if (!addr?.id) return;
        try {
            setLoading(true);
            const res = await putData(`/user/addresses/${addr.id}`, {
                ...addr,
                is_default: true,
            });
            if (res?.success) {
                await loadAddresses();
            } else {
                alert(res?.message || "Could not set default");
            }
        } catch (err) {
            console.error(err);
            alert("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box>
            <Paper variant="outlined" sx={{ p: 3, mb: 3 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="h6">My Addresses</Typography>
                    <Button variant="contained" onClick={openCreate} sx={{ bgcolor: "#C81F4A", "&:hover": { bgcolor: "#a4153d" } }}>
                        Add Address
                    </Button>
                </Box>

                <Divider sx={{ mb: 2 }} />

                <List>
                    {addresses.length === 0 ? (
                        <ListItem>
                            <ListItemText primary="No addresses found." />
                        </ListItem>
                    ) : (
                        addresses.map((addr) => (
                            <ListItem key={addr.id} sx={{ alignItems: "flex-start" }}>
                                <ListItemText
                                    primary={
                                        <Box display="flex" gap={1} alignItems="center">
                                            <Typography fontWeight={700}>
                                                {addr.full_name}
                                            </Typography>
                                            {addr.is_default && <Chip label="Default" size="small" color="primary" />}
                                            {addr.address_type && (
                                                <Chip
                                                    icon={addr.address_type === "Home" ? <HomeIcon /> : <WorkIcon />}
                                                    label={addr.address_type}
                                                    size="small"
                                                    sx={{ ml: 1 }}
                                                />
                                            )}
                                        </Box>
                                    }
                                    secondary={
                                        <Box component="span">
                                            <Typography component="div" sx={{ color: "#555" }}>
                                                {addr.flat_house_no}{addr.building_name ? `, ${addr.building_name}` : ""}<br />
                                                {addr.street_address}<br />
                                                {addr.landmark ? `${addr.landmark} • ` : ""}{addr.city}, {addr.state} - {addr.pincode}<br />
                                                {addr.country} • {addr.phone}
                                            </Typography>
                                        </Box>
                                    }
                                />

                                <ListItemSecondaryAction>
                                    <Box display="flex" flexDirection="column" alignItems="flex-end">
                                        <Box>
                                            <IconButton edge="end" onClick={() => openEdit(addr)}><EditIcon /></IconButton>
                                            <IconButton edge="end" onClick={() => confirmDelete(addr.id)}><DeleteIcon /></IconButton>
                                        </Box>

                                        <Box mt={1}>
                                            {!addr.is_default ? (
                                                <Button size="small" onClick={() => setDefault(addr)}>Set as default</Button>
                                            ) : (
                                                <Typography variant="caption" color="text.secondary">Default</Typography>
                                            )}
                                        </Box>
                                    </Box>
                                </ListItemSecondaryAction>
                            </ListItem>
                        ))
                    )}
                </List>
            </Paper>

            {/* FORM DIALOG */}
            <Dialog open={formOpen} onClose={closeForm} fullWidth maxWidth="md">
                <DialogTitle>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Typography>{editing ? "Edit Address" : "Add Address"}</Typography>
                        <IconButton onClick={closeForm}><CloseIcon /></IconButton>
                    </Box>
                </DialogTitle>

                <DialogContent dividers>
                    <Box component="form" onSubmit={saveAddress} sx={{ mt: 1 }}>
                        <Grid container spacing={2}>
                            <Grid size={{xs:12,md:6}}>
                                <TextField label="Full Name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} fullWidth size="small" />
                            </Grid>

                            <Grid size={{xs:12,md:6}}>
                                <TextField label="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} fullWidth size="small" />
                            </Grid>

                            <Grid size={{xs:12,md:6}}>
                                <TextField label="Flat / House No." value={form.flat_house_no} onChange={(e) => setForm({ ...form, flat_house_no: e.target.value })} fullWidth size="small" />
                            </Grid>

                            <Grid size={{xs:12,md:6}}>
                                <TextField label="Building Name" value={form.building_name} onChange={(e) => setForm({ ...form, building_name: e.target.value })} fullWidth size="small" />
                            </Grid>

                            <Grid size={{xs:12,}}>
                                <TextField label="Street Address" value={form.street_address} onChange={(e) => setForm({ ...form, street_address: e.target.value })} fullWidth size="small" />
                            </Grid>

                            <Grid size={{xs:12,}}>
                                <TextField label="Landmark (Optional)" value={form.landmark} onChange={(e) => setForm({ ...form, landmark: e.target.value })} fullWidth size="small" />
                            </Grid>

                            <Grid size={{xs:12,sm:4}}>
                                <TextField label="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} fullWidth size="small" />
                            </Grid>

                            <Grid size={{xs:12,md:4}}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="State"
                                    value={form.state}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            state: e.target.value,
                                        })
                                    }
                                />
                            </Grid>

                            <Grid size={{xs:12,sm:4}}>
                                <TextField label="Pincode" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} fullWidth size="small" />
                            </Grid>

                            <Grid size={{xs:12,md:6}}>
                                <FormControl fullWidth size="small">
                                    <InputLabel id="addr-type-label">Address Type</InputLabel>
                                    <Select labelId="addr-type-label" label="Address Type" value={form.address_type} onChange={(e) => setForm({ ...form, address_type: e.target.value })}>
                                        <MenuItem value="">None</MenuItem>
                                        <MenuItem value="Home">Home</MenuItem>
                                        <MenuItem value="Work">Work</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid size={{xs:12,md:6}}>
                                <FormControlLabel
                                    control={<Checkbox checked={!!form.is_default} onChange={(e) => setForm({ ...form, is_default: e.target.checked })} />}
                                    label="Set as default shipping address"
                                />
                            </Grid>
                        </Grid>

                        {error && (
                            <Box mt={2} sx={{ color: "error.main" }}>
                                {error}
                            </Box>
                        )}
                    </Box>
                </DialogContent>

                <DialogActions>
                    <Button onClick={closeForm}>Cancel</Button>
                    <Button variant="contained" onClick={saveAddress} sx={{ bgcolor: "#C81F4A", "&:hover": { bgcolor: "#a4153d" } }}>
                        {editing ? "Update Address" : "Save Address"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}