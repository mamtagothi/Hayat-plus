import { useAuthVM } from "../viewmodels/useAuthVM";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, login } = useAuthVM();

  // Check if already logged in → redirect immediately
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const role = localStorage.getItem("userRole");

    if (token && role) {
      const redirectMap = {
        superadmin: "/super-admin/dashboard",
        subadmin: "/sub-admin/dashboard",
        accountant: "/sub-admin/dashboard",
        lab: "/lab/dashboard",
      };

      const redirectTo = redirectMap[role];
      if (redirectTo) {
        navigate(redirectTo, { replace: true });
      }
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await login(form);

      if (res?.payload?.status === "success") {
        const { type: role, token } = res.payload.data || {};
        const accessToken = res.payload.token || token;

        if (!role || !accessToken) {
          setError("Invalid response from server");
          return;
        }

        // Store token & role
        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("userRole", role);

        // Define redirect paths
        const redirectMap = {
          superadmin: "/super-admin/dashboard",
          subadmin: "/sub-admin",
          accountant: "/sub-admin/dashboard",
          lab: "/lab/dashboard",
        };

        const redirectTo = redirectMap[role] || "/";

        // Redirect with preserved intended location (if any)
        const from = location.state?.from?.pathname || redirectTo;
        navigate(from, { replace: true });
      } else {
        setError(res?.payload?.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
      console.error("Login error:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-2xl">
        {/* Your existing beautiful UI */}
        <div className="text-center">
          <div className="mx-auto h-12 w-12 bg-indigo-600 rounded-full flex items-center justify-center">
            <svg /* lock icon */ />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Sign In</h2>
          <p className="mt-2 text-sm text-gray-600">Enter your credentials to access the dashboard.</p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <input
              type="email"
              required
              placeholder="Email address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-t-md focus:ring-indigo-500 focus:border-indigo-500"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-b-md focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded text Michelangelo">
              {error}
            </div>
          )}

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-indigo-600" />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            <a href="#" className="text-sm text-indigo-600 hover:text-indigo-500">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 px-4 rounded-md text-white font-medium transition ${
              loading
                ? "bg-indigo-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}