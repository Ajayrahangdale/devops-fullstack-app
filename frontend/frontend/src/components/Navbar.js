import React, { useState, useEffect } from "react";
import { FiMoon, FiSun, FiLogOut } from "react-icons/fi";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  function logout() {
    localStorage.removeItem("auth_token");
    navigate("/login");
  }

  return (
    <div className="navbar-top">
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <h3 style={{color:"var(--text)"}}>Dashboard</h3>
        <small style={{color:"var(--muted)"}}>Manage users & tasks</small>
      </div>

      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <button className="ghost" onClick={() => setDark(d => !d)}>
          {dark ? <FiSun /> : <FiMoon />} &nbsp; {dark ? "Light" : "Dark"}
        </button>

        <div className="profile-box">👤 Ajay</div>
        <button onClick={logout} title="Logout" style={{background:"transparent", border:"none", color:"var(--muted)"}}>
          <FiLogOut />
        </button>
      </div>
    </div>
  );
}

export default Navbar;
