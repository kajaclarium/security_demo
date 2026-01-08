import { Link, useNavigate } from "react-router-dom";
import "../css/pages.css";
import { useState } from "react";

export default function Cart({ items, removeFromCart, isLogin }) {

 const navigate = useNavigate();

  const proccedToCheck = (total) => {
    console.log(total);
    if(!isLogin){
      alert("Please login to proceed to checkout");
      navigate("/login");
    }
    else{
      alert("Proceeding to checkout");
      navigate("/checkout",{ 
        state:{ totalAmount: total}
      });
    }

  }

 
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">
      <div className="cart-content">
        <h2>🛒 My Cart</h2>

        {items.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((item, index) => (
                <li key={index} className="cart-item">
                  <img src={item.img} alt={item.name} className="cart-img" />
                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p className="cart-price">${item.price}</p>
                    <div className="cart-actions">
                      <Link to="/products" className="btn-link">View</Link>
                      <button
                        className="btn-remove"
                        onClick={() => removeFromCart(index)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-summary">
              <h3>Total: ${total.toFixed(2)}</h3>
              <button className="btn-checkout" onClick={()=>proccedToCheck(total)}>Proceed to Checkout</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
