"use client";

import Link from "next/link";
import { FaGithub, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-white to-slate-100 dark:from-slate-950 dark:to-slate-900 border-t border-slate-200 dark:border-slate-800">
      {/* Glow Background */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute -top-10 left-20 w-72 h-72 bg-indigo-500 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-20 w-72 h-72 bg-sky-500 blur-3xl rounded-full"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-14">
        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* BRAND */}
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Admin<span className="text-indigo-500">Pro</span>
            </h1>

            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Modern admin dashboard built with Next.js & Tailwind CSS for
              powerful UI and performance.
            </p>

            <div className="mt-5 inline-block px-3 py-1 text-xs rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300">
              ⚡ Fast • Secure • Scalable
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-5">
              Quick Links
            </h2>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/dashboard"
                  className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition"
                >
                  Dashboard
                </Link>
              </li>

              <li>
                <Link
                  href="/dashboard/users"
                  className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition"
                >
                  Users
                </Link>
              </li>

              <li>
                <Link
                  href="/dashboard/orders"
                  className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition"
                >
                  Orders
                </Link>
              </li>

              <li>
                <Link
                  href="/dashboard/settings"
                  className="text-slate-600 dark:text-slate-400 hover:text-indigo-500 transition"
                >
                  Settings
                </Link>
              </li>
            </ul>
          </div>

          {/* CONNECT */}
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-5">
              Connect
            </h2>

            <p className="text-sm text-slate-600 dark:text-slate-400">
              support@adminpro.com
            </p>

            <div className="flex gap-4 mt-5">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white hover:scale-110 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-sky-500 hover:scale-110 transition"
              >
                <FaTwitter />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:scale-110 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:support@adminpro.com"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-red-500 hover:scale-110 transition"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between text-sm text-slate-400 border-t border-slate-700 pt-4">
          <p>© 2026 AdminPro</p>
          <p>Built with Next.js + Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
