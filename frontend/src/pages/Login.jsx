import { useState } from "react";

import axios from "axios";

import {
  useNavigate,
  Link,
} from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      alert("Login Failed");
    }
  };

  return (

    <div
      className="
        d-flex
        justify-content-center
        align-items-center
      "
      style={{
        minHeight: "90vh",
      }}
    >

      <div
        className="card shadow-lg p-5"
        style={{
          width: "400px",
          borderRadius: "15px",
        }}
      >

        <h2
          className="
            text-center
            mb-4
            fw-bold
          "
        >
          Login
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">

            <label className="form-label">
              Email
            </label>

            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter Email"
              onChange={handleChange}
            />

          </div>

          <div className="mb-3">

            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter Password"
              onChange={handleChange}
            />

          </div>

          <button
            type="submit"
            className="
              btn
              btn-primary
              w-100
              mt-3
            "
          >
            Login
          </button>

        </form>

        <p className="text-center mt-3">

          Don't have an account?

          {" "}

          <Link to="/signup">
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;