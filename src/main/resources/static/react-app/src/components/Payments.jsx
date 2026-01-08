import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../css/pages.css";

export default function Payments() {
    const location = useLocation();
    const navigate = useNavigate();
    const totalAmount = location.state?.totalAmount || 0;

    function SubmitPayment() {
        const paymentMethod = document.querySelector(".page-input").value;
        if (!paymentMethod) {
            alert("Please select a payment method.");
            return;
        }
        const paymentDetails = {
            amount: totalAmount,
            method: paymentMethod,
            date: new Date().toISOString(),
        };
        alert("Payment Successful! Thank you for your purchase.");
        navigate("/orders",{
            state:{ paymentDetails : paymentDetails,paymentStatus: true }
        })
    }

    return <div className="page-container">
        <div className="page-content">
            <h1>Your Payment</h1>
            <h1><span>Total: </span>{totalAmount}</h1>
            <select className="page-input">
                <option value="" disabled selected>Select Payment Method</option>
                <option value="credit-card">Credit Card</option>
                <option value="debit-card">Debit Card</option>
                <option value="net-banking">Cash On Delivery</option>
                <option value="upi">UPI</option>
            </select>
            <button className="page-btn" onClick={SubmitPayment}>Proceed to Pay</button>
        </div>
    </div>;
}   