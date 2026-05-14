import { useState } from "react";

import { signupUser } from "../services/api";

import {
  useNavigate,
  Link,
} from "react-router-dom";

export default function Signup() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "EMPLOYEE",
  });

  const navigate = useNavigate();

  const handleSignup = async () => {

    try {

      await signupUser(form);

      alert("Signup successful");

      navigate("/");

    } catch (err) {

      console.error(err);

      alert("Signup failed");

    }
  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h2>Register</h2>

        {/* NAME */}

        <input
          placeholder="Name"
          onChange={(e) =>
            setForm({
              ...form,
              name: e.target.value,
            })
          }
        />

        {/* EMAIL */}

        <input
          placeholder="Email"
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        {/* PASSWORD */}

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        {/* ROLE */}

        <select
          onChange={(e) =>
            setForm({
              ...form,
              role: e.target.value,
            })
          }
        >

          <option value="EMPLOYEE">
            Employee
          </option>

          <option value="ADMIN">
            Admin
          </option>

        </select>

        {/* BUTTON */}

        <button onClick={handleSignup}>
          Signup
        </button>

        {/* LOGIN */}

        <p>

          Already have account?

          {" "}

          <Link to="/">
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}