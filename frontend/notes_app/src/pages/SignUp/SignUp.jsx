import { useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import PasswordInput from "../../components/Input/PasswordInput";
import { Link, useNavigate } from "react-router-dom";
import { validateEmail } from "../../utils/helper";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!name) {
      setError("Please enter your name");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name, email, password }),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        setError(data.message || "Signup failed");
        setLoading(false);
        return;
      }

      setSuccess("Account created successfully! Redirecting to login...");
      setLoading(false);

      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      console.error("Signup error:", err);
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg px-8 py-10 animate-fadeInScale">
          <form onSubmit={handleSignUp} className="space-y-6">
            <h4 className="text-2xl font-bold text-center text-slate-800">
              Create Your Account
            </h4>
            <p className="text-sm text-slate-500 text-center">
              Start your journey with Notes today
            </p>

            {/* Name input */}
            <div className="flex flex-col">
              <label htmlFor="name" className="text-xs font-medium text-slate-600 mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Enter your name"
                className="w-full text-sm border border-slate-300 rounded-lg px-4 py-3 outline-none
                           focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400
                           transition-all duration-300 ease-in-out"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Email input */}
            <div className="flex flex-col">
              <label htmlFor="email" className="text-xs font-medium text-slate-600 mb-1">
                Email
              </label>
              <input
                type="email"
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
              <label htmlFor="password" className="text-xs font-medium text-slate-600 mb-1">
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

            {/* Success message */}
            {success && (
              <p className="text-green-500 text-xs font-medium animate-pulse">
                {success}
              </p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-indigo-600 text-white font-semibold shadow-md
                         hover:bg-indigo-700 hover:shadow-lg hover:scale-[1.02]
                         transition-transform duration-300 disabled:opacity-50"
            >
              {loading ? "Signing up..." : "Sign Up"}
            </button>

            {/* Login link */}
            <p className="text-sm text-center mt-4 text-slate-600">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-indigo-600 hover:underline">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}