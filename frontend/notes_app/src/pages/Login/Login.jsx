import React, { useState } from "react";
import PasswordInput from "../../components/Input/PasswordInput";
import Navbar from "../../components/Navbar/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { validateEmail } from "../../utils/helper";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter the password.");
      return;
    }

    setError("");

    try {
      // ✅ Call Express backend login route (proxied via Vite)
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include", // important for httpOnly cookie
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        return;
      }

      // ✅ Redirect to dashboard/notes after successful login
      navigate("/dashboard");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg px-8 py-10 animate-fadeInScale">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* Heading */}
            <h4 className="text-2xl font-bold text-center text-slate-800">
              Welcome Back
            </h4>
            <p className="text-sm text-slate-500 text-center">
              Log in to continue to your notes
            </p>

            {/* Email input */}
            <div className="flex flex-col">
              <label
                htmlFor="email"
                className="text-xs font-medium text-slate-600 mb-1"
              >
                Email
              </label>
              <input
                type="text"
                id="email"
                placeholder="Enter your email"
                className="w-full text-sm border border-slate-300 rounded-lg px-4 py-3 outline-none
                           focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400
                           transition-all duration-300 ease-in-out"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password input */}
            <div className="flex flex-col">
              <label
                htmlFor="password"
                className="text-xs font-medium text-slate-600 mb-1"
              >
                Password
              </label>
              <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div>

            {/* Error message */}
            {error && (
              <p className="text-red-500 text-xs font-medium animate-pulse">
                {error}
              </p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-indigo-600 text-white font-semibold shadow-md
                         hover:bg-indigo-700 hover:shadow-lg hover:scale-[1.02]
                         transition-transform duration-300"
            >
              Login
            </button>

            {/* Signup link */}
            <p className="text-sm text-center mt-4 text-slate-600">
              Not registered yet?{" "}
              <Link
                to="/signup"
                className="font-medium text-indigo-600 hover:underline"
              >
                Create an Account
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}