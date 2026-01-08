import React from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from "react-router-dom";
import { Drawer, IconButton, List, ListItem, ListItemText } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const Header = ({setDrawerOpen,accountName,isLogin,setLogin}) => {
    const navigate = useNavigate();
    const location = useLocation();
    const username = accountName || "Guest";
    
  // 🔐 Handle login/logouts navigation
  const handleAccountAction = (action) => {
    if( action === "Account") setAccountName(username);
    if (action === "Login") navigate("/login");
    if (action === "Logout") {
      setLogin(false);
      alert("You have been logged out");
      navigate("/");
    }
  };

  return (
    <div>
        {/* 🧭 Top Navbar */}
      <nav className="navbar">
        <div className="nav-left">
          <IconButton onClick={() => setDrawerOpen(true)}>
            <MenuIcon sx={{ color: "white" }} />
          </IconButton>
          <h2>My Store</h2>
        </div>

        <div className="nav-right">
          <select
            className="selector"
            onChange={(e) => handleAccountAction(e.target.value)}
          >
            <option value="Account">{accountName}</option>
            {!isLogin && <option value="Login">Login</option>}
            {isLogin && <option value="Logout">Logout</option>}
          </select>
        </div>
      </nav>
    </div>
  )
}

export default Header
