import React, { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({});
  const nav = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const res = await API.post("/auth/login", { email: form.email, password: form.password });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data));
        nav("/");
      } else {
        const res = await API.post("/auth/register", { username: form.username, email: form.email, password: form.password, avatar: form.avatar });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data));
        nav("/");
      }
    } catch (err) { alert(err.response?.data?.message || "Error"); }
  };

  return (
    <div style={{ maxWidth:420, margin:"70px auto" }}>
      <h2>{isLogin ? "Login" : "Register"}</h2>
      <form onSubmit={submit} style={{ display:"grid", gap:8 }}>
        {!isLogin && <input name="username" placeholder="Username" onChange={change} required />}
        <input name="email" placeholder="Email" type="email" onChange={change} required />
        <input name="password" placeholder="Password" type="password" onChange={change} required />
        {!isLogin && <input name="avatar" placeholder="Avatar URL" onChange={change} />}
        <button type="submit">{isLogin ? "Login" : "Register"}</button>
      </form>
      <div style={{ marginTop:8 }}>
        <button onClick={()=> setIsLogin(!isLogin)}>{isLogin ? "Create account" : "Have account? Login"}</button>
      </div>
    </div>
  );
}
