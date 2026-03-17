import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useAuth();

  const [email, setEmail] = useState(""); // ✅ email
  const [password, setPassword] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const toggleVisibility = () => setIsVisible(!isVisible);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const response = await login(email, password);

    console.log("LOGIN RESPONSE:", response); // 🔍 DEBUG

    if (response.success && response.user) {
      const roleRoutes = {
        admin: "/admin",
        doctor: "/doctor",
        receptionist: "/receptionist",
        patient: "/patient",
      };

      const role = response.user.role?.toLowerCase();

      if (roleRoutes[role]) {
        navigate(roleRoutes[role], { replace: true });
      } else {
        setError("Invalid role received from server");
      }
    } else {
      setError(response.message || "Login failed");
    }

    setLoading(false);
  };

  return (
    <div className="relative w-full">
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-blue shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-semibold text-center mb-6">
            Welcome Back
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email */}
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 rounded-lg border"
            />

            {/* Password */}
            <div className="relative">
              <input
                type={isVisible ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full p-3 rounded-lg border"
              />

              <button
                type="button"
                onClick={toggleVisibility}
                className="absolute right-3 top-3 text-sm"
              >
                {isVisible ? "Hide" : "Show"}
              </button>
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-600 text-sm">{error}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-lg"
            >
              {loading ? "Please wait..." : "Login"}
            </button>
          </form>

          <p className="text-center text-sm mt-4 text-gray-500">
            Use: enrollment@darshan.ac.in / password123
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;