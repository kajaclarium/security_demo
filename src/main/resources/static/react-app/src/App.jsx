import { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import Products from "./components/Products";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Cart from "./components/Cart";
import Payments from "./components/Payments";
import { Drawer, IconButton, List, ListItem, ListItemText } from "@mui/material";
import Orders from "./components/Orders";
import Header from "./pages/Header";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isLogin, setLogin] = useState(false);
  const [accountName, setAccountName] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const username = accountName || "Guest";
  

  
  // 🛒 Add to Cart
  const addToCart = (product) => {
    if (cartItems.some((item) => item.id === product.id)) {
      alert("Product is already in the cart");
    } else {
      alert("Product added to the cart");
      setCartItems((prev) => [...prev, product]);
    }
  };

  // ❌ Remove from Cart
  const removeFromCart = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  

  useEffect(() => {
    setAccountName(isLogin ? accountName : "Guest");
  }, [isLogin]);

  // 📱 Drawer Menu Items
  const menuItems = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: `My Cart (${cartItems.length})`, path: "/cart" },
    { label: "My Orders", path: "/orders" },
    { label: "Contact", path: "/contact" },
    
  ];

  return (
    <>
      <Header setDrawerOpen = {setDrawerOpen} accountName={accountName} isLogin={isLogin} setLogin={setLogin}/>

      {/* 📂 Drawer Menu (Mobile / Sidebar) */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <List sx={{ width: 250 }}>
          {menuItems.map((item) => (
            <ListItem
              button
              key={item.label}
              onClick={() => {
                navigate(item.path);
                setDrawerOpen(false);
              }}
            >
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* 🧭 Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products"
          element={<Products addToCart={addToCart} cartItems={cartItems} />}
        />
        <Route
          path="/cart"
          element={
            <Cart
              items={cartItems}
              removeFromCart={removeFromCart}
              isLogin={isLogin}
            />
          }
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/checkout" element={<Payments />} />
        <Route path="/orders" element ={<Orders />}/>
        <Route path="/header" element ={<Header />}/>
        <Route
          path="/login"
          element={<Login isLogin={isLogin} setLogin={setLogin} setAccountName={setAccountName}/>}
        />
      </Routes>
    </>
  );
}

export default App;
