"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaHome,
  FaUsers,
  FaShoppingCart,
  FaCog,
} from "react-icons/fa";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", href: "/dashboard", icon: <FaHome /> },
    { name: "Users", href: "/dashboard/users", icon: <FaUsers /> },
    { name: "Orders", href: "/dashboard/orders", icon: <FaShoppingCart /> },
    { name: "Settings", href: "/dashboard/settings", icon: <FaCog /> },
  ];

  return (
    <div className="w-64 h-screen sticky top-0 bg-slate-900 dark:bg-slate-950 text-white p-5 flex flex-col shadow-2xl">

      {/* Logo */}
      <div className="mb-8 border-b border-slate-700 pb-5">
        <h1 className="text-3xl font-extrabold tracking-wide">
          Admin<span className="text-indigo-400">Pro</span>
        </h1>

        <p className="text-slate-400 text-sm mt-2">
          Management Dashboard
        </p>
      </div>

      {/* Navigation */}
      <ul className="space-y-3 flex-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800 dark:hover:bg-slate-700"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Version Card */}
      <div className="bg-slate-800 dark:bg-slate-900 rounded-2xl p-4 border border-slate-700 dark:border-slate-600 mt-4">

        <p className="text-sm text-slate-300 dark:text-slate-400">
          Dashboard Version
        </p>

        <h3 className="text-lg font-bold mt-1 text-white">
          v1.0.0
        </h3>

        <p className="text-xs text-slate-400 mt-2">
          Built with Next.js & Tailwind CSS
        </p>

      </div>
    </div>
  );
}