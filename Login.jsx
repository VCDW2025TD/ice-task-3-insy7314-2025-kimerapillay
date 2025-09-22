import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/form.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await API.post("/auth/login", { email, password });
      const token = res.data?.token;
      if (token) {
        localStorage.setItem("token", token);
        setMsg("Login successful. Redirecting...");
        navigate("/dashboard");
      } else {
        setMsg("Login succeeded but no token returned.");
      }
    } catch (err) {
      const m = err?.response?.data?.message || err?.response?.data?.error || "Invalid credentials";
      setMsg(m);
    }
  };

  return (
    <div className="form-container">
      <h1>Login</h1>
      {msg && <div className="alert">{msg}</div>}
      <form onSubmit={onSubmit} noValidate>
        <label>Email</label>
        <input
          type="email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@example.com"
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
