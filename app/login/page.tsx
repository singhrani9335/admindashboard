"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) return;
    login(email, password);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-slate-100 dark:bg-slate-950">
      
      {/* Login Card */}
      <div className="w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-6">
        
        <h1 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-2">
          Admin Login
        </h1>

        <p className="text-center text-slate-500 dark:text-slate-400 mb-5">
          Sign in to continue
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-3 rounded-lg border bg-white dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg border bg-white dark:bg-slate-800 dark:border-slate-700 text-slate-900 dark:text-white"
        />

        <button
          onClick={handleLogin}
          className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition"
        >
          Login
        </button>

      </div>
    </div>
  );
}