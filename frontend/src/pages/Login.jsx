import { useState } from "react";

import { loginUser } from "../services/api";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import "../styles/auth.css";

export default function Login() {

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      setLoading(true);

      const token = await loginUser(form);

      localStorage.setItem(
        "token",
        token
      );

      navigate("/dashboard");

    } catch (err) {

      console.log(err);

      alert("Invalid credentials");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <button
          className="auth-btn"
          onClick={handleLogin}
          disabled={loading}
        >
          {
            loading
              ? "Loading..."
              : "Login"
          }
        </button>

        <p className="auth-text">

          Don't have account?

          <Link to="/signup">
            {" "}Sign Up
          </Link>

        </p>

      </div>

    </div>
  );
}