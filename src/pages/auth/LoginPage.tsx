import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { authApi } from "@/api/auth.api";
import { useAuth } from "@/auth/AuthContext";
import { ErrorMessage } from "@/components/common/ErrorMessage";
import { Gamepad2 } from "lucide-react";

const initialForm = {
  email: "",
  password: "",
};

export const LoginPage = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [form, setForm] = useState(initialForm);

  const [error, setError] = useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    try {
      setError("");
      setIsSubmitting(true);

      await login(form);

      navigate("/dashboard");
    } catch {
      setError("Invalid email or password.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = () => {
    authApi.googleLogin();
  };

  return (
    <section className="relative mx-auto flex w-full max-w-md flex-col justify-center py-8 sm:py-12">
      <div className="rounded-3xl border border-slate-800/80 bg-slate-900/75 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">
        <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-500 shadow-lg shadow-indigo-500/20">
          <Gamepad2 className="h-6 w-6 text-white" />
        </div>

        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
          Player account
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Welcome back
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          Sign in to pick up where your gaming life left off.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-[#0a0c10]/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-300">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700 bg-[#0a0c10]/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              placeholder="Enter your password"
              required
            />
          </div>

          <ErrorMessage message={error} />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-950/40 transition hover:from-indigo-500 hover:to-violet-500 focus:outline-none focus:ring-2 focus:ring-indigo-400/60 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-slate-500">
          <div className="h-px flex-1 bg-slate-800" />
          <span>or continue with</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-950/40 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800/70 focus:outline-none focus:ring-2 focus:ring-indigo-400/40"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5 shrink-0"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path fill="#4285F4" d="M43.6 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11c-.5 2.7-2 5-4.3 6.5v5.5h7c4.1-3.8 6.5-9.4 6.5-16Z" />
            <path fill="#34A853" d="M24 44c5.9 0 10.8-2 14.4-5.5l-7-5.5c-1.9 1.3-4.3 2-7.4 2-5.7 0-10.5-3.8-12.2-9H4.6v5.7C8.2 39 15.5 44 24 44Z" />
            <path fill="#FBBC05" d="M11.8 26c-.4-1.2-.7-2.6-.7-4s.3-2.8.7-4v-5.7H4.6C3.1 15.3 2.2 18.6 2.2 22s.9 6.7 2.4 9.7l7.2-5.7Z" />
            <path fill="#EA4335" d="M24 9c3.2 0 6 1.1 8.2 3.2l6.2-6.2C34.8 2.3 29.9 0 24 0 15.5 0 8.2 5 4.6 12.3l7.2 5.7C13.5 12.8 18.3 9 24 9Z" />
          </svg>
          Continue with Google
        </button>

        <p className="mt-7 text-center text-sm text-slate-400">
          Don't have an account?{" "}
          <Link to="/register" className="font-semibold text-indigo-400 transition hover:text-indigo-300">
            Register
          </Link>
        </p>
      </div>
    </section>
  );
};
