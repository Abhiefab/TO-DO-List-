import { useState } from "react";
import { loginUser } from "../api";

function Login({ onLogin, goToRegister }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setMsg("");

    try {
      const res = await loginUser(email, password);

      // store logged user
      localStorage.setItem(
        "user",
        JSON.stringify(res.data)
      );

      setMsg("Login Successful ✅");

      setEmail("");
      setPassword("");

      setTimeout(() => {
        onLogin();
      }, 700);

    } catch (err) {
      setMsg("Invalid email or password ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2 className="auth-title">Welcome Back 👋</h2>

        <form onSubmit={handleSubmit} className="auth-form">

          <input
            type="email"
            placeholder="Email address"
            className="auth-input"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="auth-input"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button
            className="auth-btn"
            type="submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {msg && <p className="auth-msg">{msg}</p>}

        <p className="auth-switch">
          Don't have an account?
          <span onClick={goToRegister}> Register</span>
        </p>

      </div>
    </div>
  );
}

export default Login;