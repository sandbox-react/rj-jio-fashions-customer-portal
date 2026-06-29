import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

import MainLayout from "../Component/Layout/Layout";
import Home from "../Pages/Home/Home";
import Women from "../Pages/Women/Women";
import Men from "../Pages/Men/Men";
import Kids from "../Pages/Kids/KIds";
import Accessories from "../Pages/Accessories/Accessories";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import ForgotPassword from "../Pages/Forgot/Forgot";
import ResetPassword from "../Pages/Reset/Reset";
import Wishlist from "../Pages/Wishlist/Wishlist";
import ProductDetails from "../Pages/ProductDetails/ProductDetails";
import Cart from "../Pages/Cart/Cart";
import Shipping from "../Pages/Shipping/Shipping";
import PaymentPage from "../Pages/Payment/Payment";
import ReviewOrderPage from "../Pages/Review/Review";
import ContactUs from "../Pages/Inquiry/Inquiry";
import MyAccount from "../Component/AccountTabs/MyAccount";
import Dashboard from "../Pages/Dashboard/Dashboard";
import OrderHistory from "../Pages/OrderHistory/OrderHistory";
import Address from "../Pages/Address/Address";
import PaymentMethods from "../Pages/PaymentMethod/PaymentMethod";
import AccountProfile from "../Pages/Profile/Profile";

// Scroll To Top Component
function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth", // use "auto" if you don't want animation
        });
    }, [pathname]);

    return null;
}

const AppRouter = () => {
    return (
        <BrowserRouter>
            <ScrollToTop />

            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/home" element={<Home />} />
                    <Route path="/" element={<Navigate to="/home" replace />} />

                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />

                    <Route path="/men" element={<Men />} />
                    <Route path="/women" element={<Women />} />
                    <Route path="/kids" element={<Kids />} />
                    <Route path="/accessories" element={<Accessories />} />
                    <Route
                        path="/product/:id"
                        element={<ProductDetails />}
                    />

                    <Route path="/cart" element={<Cart />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/shipping" element={<Shipping />} />
                    <Route path="/payment" element={<PaymentPage />} />

                    <Route path="/profile" element={<h1>Profile</h1>} />
                    <Route path="/address" element={<h1>Address</h1>} />

                    <Route path="/checkout" element={<h1>Checkout</h1>} />

                    <Route path="/orders" element={<h1>Orders</h1>} />
                    <Route
                        path="/review/:orderId"
                        element={<ReviewOrderPage />}
                    />
                    <Route path="/contact" element={<ContactUs />} />

                    <Route path="/account" element={<MyAccount />}>
                        <Route index element={<Dashboard />} />
                        <Route path="orders" element={<OrderHistory />} />
                        <Route path="addresses" element={<Address />} />
                        <Route path="payments" element={<PaymentMethods />} />
                        <Route path="settings" element={<AccountProfile />} />
                    </Route>
                </Route>

                <Route path="*" element={<h1>404 - Page Not Found</h1>} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;