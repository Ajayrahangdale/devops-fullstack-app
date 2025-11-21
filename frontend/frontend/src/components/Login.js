import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function submit(e){
    e.preventDefault();
    // simple demo auth: accept any non-empty credentials
    if(!email || !password) return alert("Enter email and password");
    // set token (in real app use server auth)
    localStorage.setItem("auth_token", btoa(email));
    navigate("/", { replace: true });
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        <h2>Welcome back</h2>
        <p className="muted">Sign in to manage your app</p>

        <form onSubmit={submit} className="login-form">
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button type="submit">Sign in</button>
        </form>
      </div>
    </div>
  );
}
