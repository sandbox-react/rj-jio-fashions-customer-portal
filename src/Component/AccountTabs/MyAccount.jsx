import { useState } from "react";
import AccountTabs from "./AccountTabs";
import Dashboard from "../../Pages/Dashboard/Dashboard";
import OrderHistory from "../../Pages/OrderHistory/OrderHistory";
import Address from "../../Pages/Address/Address";
import PaymentMethods from "../../Pages/PaymentMethod/PaymentMethod";
import AccountProfile from "../../Pages/Profile/Profile";



export default function MyAccount() {
  const [tab, setTab] = useState(0);

  return (
    <>
      <AccountTabs onTabChange={setTab} />

      {tab === 0 && <Dashboard />}

      {tab === 1 && <OrderHistory />}

      {tab === 2 && <Address />}

      {tab === 3 && <PaymentMethods />}

      {tab === 4 && <AccountProfile />}
    </>
  );
}