import { useState } from "react";
import api from "../api/axios";

export default function Login({ onLogin, onRegister, }) {

  const [role, setRole] = useState("farmer");
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        try {
          const response = await api.post("/auth/login", {
            email,
            password,
            role,
          });

          const { token, user } = response.data;

          localStorage.setItem(
            "farmSureToken",
            token
          );

          onLogin(user);

        } catch (error) {
          setError(
            error.response?.data?.message ||
            "Invalid email or password."
          );
        }
};

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="mb-8 text-center">

          <h1 className="text-4xl font-bold text-green-700">
            FarmSure
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Direct farm-to-market connection
          </p>

        </div>

        {/* Login card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">

          <h2 className="text-2xl font-bold text-slate-900">
            Welcome back
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Login to your FarmSure account
          </p>
                    {error && (
            <div className="auth-error">
                {error}
            </div>
            )}
          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-5"
          >

            {/* Email */}
            <div>

              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                required
              />

            </div>

            {/* Password */}
            <div>

              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>

              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                required
              />

            </div>

            {/* Role */}
            <div>

              <label className="mb-2 block text-sm font-medium text-slate-700">
                Login as
              </label>

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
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

            {/* Button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-green-700 py-3 font-semibold text-white transition hover:bg-green-800"
            >
              Login
            </button>
                    <div className="mt-6 text-center text-sm text-slate-500">
                    Don't have an account?{" "}
                    <button
                        type="button"
                        onClick={onRegister}
                        className="font-semibold text-green-700 hover:text-green-800"
                                                            >
                                                                Register
                                                            </button>
        </div>
          </form>

        </div>

      </div>

    </div>
  );
}