import React, { useState } from "react";
import axios from "axios";

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await axios.post("http://localhost:10000/api/users/login", {
        username,
        password
      });
      if (res.data.user) {
        onLogin(res.data.user, res.data.token);
      } else {
        setMsg("Invalid response from server");
      }
    } catch (err) {
      setMsg("Login failed: Check username/password.");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "60px auto", padding: 18, border: "1px solid #ddd", borderRadius: 8 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Username:
          <input value={username} onChange={e => setUsername(e.target.value)} required style={{ margin: '7px 0', width: "100%" }} />
        </label>
        <label>
          Password:
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required style={{ margin: '7px 0', width: "100%" }} />
        </label>
        <button type="submit" style={{ marginTop: 13 }}>Login</button>
      </form>
      {msg && <div style={{ color: "red", marginTop: 11 }}>{msg}</div>}
    </div>
  );
}

export default LoginPage;
