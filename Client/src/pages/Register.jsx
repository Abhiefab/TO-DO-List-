import { useState } from "react";
import { registerUser } from "../api";

function Register({ goToLogin }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser(email, password);

      setMsg("Registration Successful ✅");

      // auto switch to login
      setTimeout(() => {
        goToLogin();
      }, 1200);

    } catch (err) {
      setMsg("Registration Failed ❌");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2 className="auth-title">Create Account ✨</h2>

        <form onSubmit={handleSubmit} className="auth-form">

          <input
            type="email"
            placeholder="Email address"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="auth-btn">
            Register
          </button>

        </form>

        {msg && <p className="auth-msg">{msg}</p>}

        <p className="auth-switch">
          Already have an account?
          <span onClick={goToLogin}> Login</span>
        </p>

      </div>
    </div>
  );
}

export default Register;