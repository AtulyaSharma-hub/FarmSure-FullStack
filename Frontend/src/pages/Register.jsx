import { useState } from "react";
import api from "../api/axios";

export default function Register({ onLogin }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "farmer",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const {
      name,
      email,
      password,
      confirmPassword,
      role,
    } = formData;

    // Password validation
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

        try {
        await api.post("/auth/register", {
          name,
          email,
          password,
          role,
        });

      setSuccess(
        "Account created successfully. You can now login."
      );

      setError("");

      // Your existing redirect-to-login logic should remain here
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );

      setSuccess("");
    }

    // Clear form
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "farmer",
    });
    setTimeout(() => {
        onLogin();
        }, 1000);
  };

  return (
    <div className="auth-page">

      <div className="auth-container">

        {/* Logo */}
        <div className="auth-brand">
          <h1 className="auth-logo">
            FarmSure
          </h1>

          <p className="auth-tagline">
            Direct farm-to-market connection
          </p>
        </div>

        {/* Register Card */}
        <div className="auth-card">

          <div className="auth-heading">
            <h2>
              Create your account
            </h2>

            <p>
              Join FarmSure as a Farmer, Buyer or Admin
            </p>
          </div>

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          {success && (
            <div className="auth-success">
              {success}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="auth-form"
          >

            {/* Name */}
            <div className="form-group">

              <label>
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />

            </div>

            {/* Email */}
            <div className="form-group">

              <label>
                Email
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />

            </div>

            {/* Password */}
            <div className="form-group">

              <label>
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                required
              />

            </div>

            {/* Confirm Password */}
            <div className="form-group">

              <label>
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
              />

            </div>

            {/* Role */}
            <div className="form-group">

              <label>
                Register as
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="farmer">
                  Farmer
                </option>

                <option value="buyer">
                  Buyer
                </option>

                <option value="admin">
                  Admin
                </option>
              </select>

            </div>

            <button
              type="submit"
              className="btn-primary auth-submit"
            >
              Create Account
            </button>

          </form>

          <div className="auth-footer">
            Already have an account?

            <button
              type="button"
              onClick={onLogin}
              className="auth-link"
            >
              Login
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}