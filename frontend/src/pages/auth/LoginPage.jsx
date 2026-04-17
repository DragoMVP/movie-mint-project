import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useApp } from "../../context/AppContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginUser, loading } = useAuth();
  const { showToast } = useApp();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const user = await loginUser(form);
      showToast("Welcome back");
      navigate(user.role === "admin" ? "/admin" : location.state?.from || "/dashboard");
    } catch (err) {
      showToast(err.response?.data?.message || err.message, "error");
    }
  };

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <form onSubmit={handleSubmit} className="space-y-5 rounded-[2rem] border border-white/10 bg-white/5 p-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-brand-400">Login</p>
          <h1 className="mt-2 text-3xl font-bold text-white">Access your account</h1>
        </div>
        <input
          className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <button className="w-full rounded-full bg-brand-500 px-5 py-3 font-semibold text-white" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>
        <p className="text-sm text-slate-400">
          New here?{" "}
          <Link className="text-brand-400" to="/register">
            Create an account
          </Link>
        </p>
      </form>
    </section>
  );
};

export default LoginPage;
