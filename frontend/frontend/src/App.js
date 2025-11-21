import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Users from "./components/Users";
import Tasks from "./components/Tasks";
import Login from "./components/Login";
import "./App.css";

function PrivateLayout({ children }) {
  const token = localStorage.getItem("auth_token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

function App() {
  // sync theme with html class on mount
  useEffect(() => {
    const d = localStorage.getItem("theme") || "light";
    document.documentElement.classList.toggle("dark", d === "dark");
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/*" element={
          <PrivateLayout>
            <div className="layout">
              <Sidebar />
              <div className="main">
                <Navbar />
                <div className="grid">
                  <div className="card"><Users /></div>
                  <div className="card"><Tasks /></div>
                </div>
              </div>
            </div>
          </PrivateLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
