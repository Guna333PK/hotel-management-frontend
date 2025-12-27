import { useState } from "react";
import { api } from "../api";
import "./login.css";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleRegister = async () => {
    try {
      await api.post("/api/auth/register", form);
      alert("Account created. Now login.");
    } catch (e) {
      alert("Registration failed");
    }
  };

  return (
    <div className="login-container">
      <h2>Create Account</h2>

      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}
