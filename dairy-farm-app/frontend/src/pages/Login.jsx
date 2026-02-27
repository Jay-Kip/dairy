import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    API.post("/login", { email, password })
      .then(res => {
        localStorage.setItem("token", res.data.token);
        navigate("/dashboard");
      })
      .catch(err => alert("Login failed"));
  };

  return (
    <form onSubmit={handleLogin} style={{ padding: 20 }}>
      <h1>Login</h1>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><br/>
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} /><br/>
      <button type="submit">Login</button>
    </form>
  );
}