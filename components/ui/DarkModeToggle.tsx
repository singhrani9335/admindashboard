"use client";

import { useTheme } from "@/components/providers/ThemeProvider";

export default function DarkModeToggle() {
  const { dark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition"
    >
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}