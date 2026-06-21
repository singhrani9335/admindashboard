"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();

  const [settings, setSettings] = useState({
    darkMode: true,
    emailNotifications: true,
    pushNotifications: false,
    marketingEmails: true,
    twoFactorAuth: false,
  });

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      router.push("/login");
    }
  }, [router]);

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Settings
        </h1>

        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Manage your account preferences, notifications and security.
        </p>
      </div>

      {/* Profile Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-bold">
            A
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Admin User
            </h2>

            <p className="text-slate-500 dark:text-slate-400">
              admin@example.com
            </p>

            <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300">
              Administrator
            </span>
          </div>
        </div>
      </div>

      {/* Account Information */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl p-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Account Information
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            defaultValue="Admin User"
            placeholder="Full Name"
            className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />

          <input
            type="email"
            defaultValue="admin@example.com"
            placeholder="Email"
            className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />

          <input
            type="tel"
            defaultValue="+91 9876543210"
            placeholder="Phone Number"
            className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Security */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl p-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Security
        </h2>

        <div className="space-y-5">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-4">
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                Two Factor Authentication
              </p>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Add an extra layer of security
              </p>
            </div>

            <button
              onClick={() => toggleSetting("twoFactorAuth")}
              className={`px-4 py-2 rounded-xl font-medium ${
                settings.twoFactorAuth
                  ? "bg-green-600 text-white"
                  : "bg-slate-200 dark:bg-slate-700 dark:text-white"
              }`}
            >
              {settings.twoFactorAuth ? "Enabled" : "Disabled"}
            </button>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                Last Login
              </p>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                Today at 10:30 AM
              </p>
            </div>

            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition">
              Change Password
            </button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl p-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Notifications
        </h2>

        <div className="space-y-5">
          <div className="flex justify-between items-center">
            <span className="text-slate-900 dark:text-white">
              Email Notifications
            </span>

            <button
              onClick={() => toggleSetting("emailNotifications")}
              className={`px-4 py-2 rounded-xl ${
                settings.emailNotifications
                  ? "bg-green-600 text-white"
                  : "bg-slate-200 dark:bg-slate-700 dark:text-white"
              }`}
            >
              {settings.emailNotifications ? "Enabled" : "Disabled"}
            </button>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-900 dark:text-white">
              Push Notifications
            </span>

            <button
              onClick={() => toggleSetting("pushNotifications")}
              className={`px-4 py-2 rounded-xl ${
                settings.pushNotifications
                  ? "bg-green-600 text-white"
                  : "bg-slate-200 dark:bg-slate-700 dark:text-white"
              }`}
            >
              {settings.pushNotifications ? "Enabled" : "Disabled"}
            </button>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-900 dark:text-white">
              Marketing Emails
            </span>

            <button
              onClick={() => toggleSetting("marketingEmails")}
              className={`px-4 py-2 rounded-xl ${
                settings.marketingEmails
                  ? "bg-green-600 text-white"
                  : "bg-slate-200 dark:bg-slate-700 dark:text-white"
              }`}
            >
              {settings.marketingEmails ? "Enabled" : "Disabled"}
            </button>
          </div>
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl p-6">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
          Appearance
        </h2>

        <div className="flex justify-between items-center">
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">
              Dark Mode
            </p>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Switch dashboard theme
            </p>
          </div>

          <button
            onClick={() => toggleSetting("darkMode")}
            className={`px-4 py-2 rounded-xl ${
              settings.darkMode
                ? "bg-indigo-600 text-white"
                : "bg-slate-200 dark:bg-slate-700 dark:text-white"
            }`}
          >
            {settings.darkMode ? "Enabled" : "Disabled"}
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium shadow-lg transition">
          Save Changes
        </button>
      </div>
    </div>
  );
}