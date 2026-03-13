"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
import {
  TEST_ACCOUNTS,
  ROLES,
  ROLE_LABELS,
  ROLE_COLORS,
  ROLE_ICON_NAMES,
} from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
    selectedRole: null as string | null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const performLogin = (acc: (typeof TEST_ACCOUNTS)[number]) => {
    setLoading(true);
    setTimeout(() => {
      login({ name: acc.name, email: acc.email, role: acc.role });
      router.push("/dashboard");
    }, 1200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email.trim() || !form.password.trim()) {
      setError("Please enter your email and password.");
      return;
    }
    const acc = TEST_ACCOUNTS.find(
      (a) => a.email === form.email && a.password === form.password
    );
    if (!acc) {
      setError("Invalid email or password.");
      return;
    }
    setError("");
    performLogin(acc);
  };

  const quickLogin = (acc: (typeof TEST_ACCOUNTS)[number]) => {
    setForm({ email: acc.email, password: acc.password, selectedRole: acc.role });
    setError("");
    performLogin(acc);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 sm:p-8 bg-gray-100">
      <div className="w-full max-w-[520px] bg-white rounded-[var(--radius-card)] shadow-card shadow-gray-200/50 p-8 sm:p-10 transition-default">
        {/* Logo */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-cyan-500/25">
            P
          </div>
          <div>
            <div className="font-bold text-xl text-slate-800 tracking-tight">
              PMS
            </div>
            <div className="text-slate-500 text-sm font-medium">
              Project Management System
            </div>
          </div>
        </div>

        {form.selectedRole && (
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-semibold mb-5 ${ROLE_COLORS[form.selectedRole]} ring-1 ring-slate-200/50`}
          >
            <Icon name={ROLE_ICON_NAMES[form.selectedRole]} className="w-4 h-4" />
            <span>{ROLE_LABELS[form.selectedRole]}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full px-4 py-3 rounded-[var(--radius-input)] border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-default placeholder:text-gray-400"
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) =>
                setForm((f) => ({ ...f, password: e.target.value }))
              }
              className="w-full px-4 py-3 rounded-[var(--radius-input)] border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-default placeholder:text-gray-400"
              placeholder="••••••••"
            />
            <a
              href="#"
              className="text-sm font-medium text-cyan-600 hover:text-cyan-700 mt-1.5 inline-block transition-default"
            >
              Forgot password?
            </a>
          </div>
          {error && (
            <p className="text-red-600 text-sm font-medium px-1">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-[var(--radius-btn)] font-semibold text-white flex items-center justify-center gap-2 shadow-lg transition-default disabled:opacity-70 disabled:cursor-not-allowed ${
              form.selectedRole === ROLES.ADMIN
                ? "bg-gradient-to-b from-purple-600 to-purple-700 hover:shadow-purple-500/25 hover:-translate-y-0.5"
                : form.selectedRole === ROLES.USER
                  ? "bg-gradient-to-b from-blue-600 to-blue-700 hover:shadow-blue-500/25 hover:-translate-y-0.5"
                  : "bg-gradient-to-b from-cyan-600 to-teal-600 hover:shadow-cyan-500/25 hover:-translate-y-0.5"
            }`}
          >
            {loading ? (
              <>
                <span className="animate-spin inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        <div className="flex items-center gap-4 my-7">
          <div className="flex-1 h-px bg-slate-200" />
          <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">
            Quick login
          </span>
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {TEST_ACCOUNTS.map((acc) => (
            <button
              key={acc.role}
              type="button"
              onClick={() => quickLogin(acc)}
              disabled={loading}
              className="py-2.5 rounded-[var(--radius-btn)] border-2 border-gray-200 bg-white hover:border-cyan-400 hover:bg-cyan-50/50 text-sm font-semibold text-gray-700 disabled:opacity-50 transition-default"
            >
              {ROLE_LABELS[acc.role]}
            </button>
          ))}
        </div>

        <p className="text-center text-slate-400 text-xs font-medium mt-8">
          © PMS Project Management System
        </p>
      </div>
    </div>
  );
}
