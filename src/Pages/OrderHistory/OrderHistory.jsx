

import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

import { getData } from "../../Axios/axios";

function safeDate(dateLike) {
  if (!dateLike) return "-";
  // handle numeric timestamps, ISO strings or other formats
  const d = new Date(dateLike);
  if (isNaN(d.getTime())) return dateLike || "-";
  return d.toLocaleDateString();
}
function safeDateTime(dateLike) {
  if (!dateLike) return "-";
  const d = new Date(dateLike);
  if (isNaN(d.getTime())) return dateLike || "-";
  return d.toLocaleString();
}

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    loadOrders();
  }, []);

  const normalizeResponse = (resp) => {
    // resp.data might be an array containing objects which themselves have data arrays
    // Example payload you provided: { success:true, data: [ { data: [ ...items ] } ] }
    if (!resp) return [];
    const d = resp.data;
    // If top-level data is array of orders
    if (Array.isArray(d) && d.length && d.every((x) => x.id && x.order_number)) {
      return d;
    }
    // If top-level data is array wrapping an object with data array
    if (Array.isArray(d) && d.length && Array.isArray(d[0].data)) {
      return d[0].data;
    }
    // If data is directly an array of orders
    if (Array.isArray(d)) return d;
    // fallback empty
    return [];
  };

  const loadOrders = async () => {
    try {
      const response = await getData("/user/order-history");
      if (response && response.success) {
        const normalized = normalizeResponse(response);
        setOrders(normalized);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.log(err);
      setOrders([]);
    }
  };

  const handleView = (order) => {
    setSelectedOrder(order);
    setOpen(true);
  };

  const closeModal = () => {
    setOpen(false);
    setSelectedOrder(null);
  };

  // helper to get order date from common fields
  const getOrderDate = (order) =>
    order.createdAt || order.created_at || order.date || order.order_date || null;

  const getOrderItems = (order) => {
    // try various naming conventions
    if (!order) return [];
    if (Array.isArray(order.OrderItems) && order.OrderItems.length) return order.OrderItems;
    if (Array.isArray(order.items) && order.items.length) return order.items;
    if (Array.isArray(order.data) && order.data.length) return order.data;
    // sometimes API returns nested object: order.data.items
    if (order.data && Array.isArray(order.data.items)) return order.data.items;
    return [];
  };

  return (
    <>
      <Paper
        elevation={0}
        variant="outlined"
        sx={{
          mt: 4,
          borderRadius: 2,
        }}
      >
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Order ID</b></TableCell>
                <TableCell><b>Date</b></TableCell>
                <TableCell><b>Status</b></TableCell>
                <TableCell><b>Total</b></TableCell>
                <TableCell align="center"><b>Action</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">No orders found.</TableCell>
                </TableRow>
              ) : (
                orders.map((order) => (
                  <TableRow key={order.id ?? order.order_number} hover>
                    <TableCell>#{order.order_number ?? order.id ?? "-"}</TableCell>

                    <TableCell>
                      {safeDate(getOrderDate(order))}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={order.order_status ?? order.status ?? order.payment_status ?? "-"}
                        color={
                          (order.order_status || order.status || "").toString().toLowerCase() === "delivered"
                            ? "success"
                            : (order.order_status || order.status || "").toString().toLowerCase() === "cancelled"
                            ? "error"
                            : "primary"
                        }
                      />
                    </TableCell>

                    <TableCell>
                      ₹{Number(order.final_amount ?? order.total ?? order.summary?.total ?? 0).toLocaleString("en-IN")}
                    </TableCell>

                    <TableCell align="center">
                      <Button
                        variant="contained"
                        onClick={() => handleView(order)}
                        sx={{
                          bgcolor: "#C81F4A",
                          "&:hover": { bgcolor: "#a4153d" },
                        }}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Dialog open={open} onClose={closeModal} fullWidth maxWidth="md">
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h5" fontWeight={700}>Order Details</Typography>
            <IconButton onClick={closeModal}><CloseIcon /></IconButton>
          </Box>
        </DialogTitle>

        <DialogContent>
          {selectedOrder ? (
            <>
              <Typography mb={1}><b>Order :</b> {selectedOrder.order_number ?? selectedOrder.id}</Typography>

              <Typography mb={1}><b>Date :</b> {safeDateTime(getOrderDate(selectedOrder))}</Typography>

              <Typography mb={1}><b>Status :</b> {selectedOrder.order_status ?? selectedOrder.status ?? "-"}</Typography>

              <Typography mb={3}><b>Payment :</b> {selectedOrder.payment_status ?? "-"}</Typography>

              <Divider sx={{ mb: 3 }} />

              {getOrderItems(selectedOrder).map((item) => (
                <Paper key={item.id ?? item.product_id ?? JSON.stringify(item)} variant="outlined" sx={{ p: 2, mb: 3 }}>
                  <Grid container spacing={3} alignItems="center">
                    <Grid item>
                      <Box
                        component="img"
                        src={
                          // try multiple image fields and support base64
                          item.image ||
                          item.Product?.main_image_url ||
                          item.product?.main_image_url ||
                          item.product_image ||
                          (item.Product && (item.Product.image || item.Product.main_image_url)) ||
                          "/placeholder-product.png"
                        }
                        sx={{ width: 120, height: 140, objectFit: "cover", borderRadius: 2 }}
                        alt={item.product_name ?? item.product_name ?? "product"}
                      />
                    </Grid>

                    <Grid item xs>
                      <Typography variant="h6" fontWeight={700}>{item.product_name ?? item.product_name ?? item.name ?? "-"}</Typography>
                      <Typography>Size : {item.size ?? "-"}</Typography>
                      <Typography>Color : {item.color ?? "-"}</Typography>
                      <Typography>Quantity : {item.quantity ?? item.qty ?? 1}</Typography>
                    </Grid>

                    <Grid item>
                      <Typography>Price</Typography>
                      <Typography fontWeight={700}>₹{Number(item.price ?? item.unit_price ?? 0).toLocaleString("en-IN")}</Typography>

                      <Typography mt={2} color="#C81F4A" fontWeight={700}>Total</Typography>
                      <Typography fontWeight={700} fontSize={18}>₹{Number(item.subtotal ?? item.total ?? (item.quantity * (item.price || 0)) ).toLocaleString("en-IN")}</Typography>
                    </Grid>
                  </Grid>
                </Paper>
              ))}

              <Divider />

              <Box mt={3} textAlign="right">
                <Typography variant="h5" fontWeight={700} color="#C81F4A">
                  Grand Total : ₹{Number(selectedOrder.final_amount ?? selectedOrder.total ?? selectedOrder.summary?.total ?? 0).toLocaleString("en-IN")}
                </Typography>
              </Box>
            </>
          ) : (
            <Typography>No order selected.</Typography>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}