import { useLocation } from "react-router-dom";
import React from "react";
import "../css/orders.css";

const Orders = () => {
    const location = useLocation();
    const paymentDetails = location.state?.paymentDetails || {};
    const paymentStatus = location.state?.paymentStatus || false;
    return <div className="container">
        <div className="card">
         <h2>Your Orders List:</h2>
        <p>Payment Method: {paymentDetails.method || "N/A"}</p>
        <p>Payment Status: {paymentStatus ? "Successful" : "Pending"}</p>
        <p>Paid Amount: ${paymentDetails.amount}</p>
        </div>
    </div>;
    }

export default Orders;