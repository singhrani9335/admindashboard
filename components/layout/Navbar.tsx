"use client";

import { FaBell, FaSearch } from "react-icons/fa";
import DarkModeToggle from "@/components/ui/DarkModeToggle";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="w-full h-16 sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-md px-4 md:px-6 flex items-center justify-between">

      {/* Search */}
      <div className="flex items-center gap-3 border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 px-3 py-2 rounded-xl w-full max-w-[320px]">
        <FaSearch className="text-slate-500 dark:text-slate-300" />

        <input
          type="text"
          placeholder="Search users, orders..."
          className="w-full bg-transparent outline-none text-slate-800 dark:text-white"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4 md:gap-6">

        <DarkModeToggle />

        <div className="relative cursor-pointer">
          <FaBell className="text-xl" />
          <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs flex items-center justify-center rounded-full">
            3
          </span>
        </div>

        <div className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-700">

          <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
            {user?.name?.charAt(0) || "A"}
          </div>

          <div className="hidden sm:block">
            <p className="font-semibold">
              {user?.name || "Admin"}
            </p>

            <button onClick={logout} className="text-sm text-red-500">
              Logout
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}