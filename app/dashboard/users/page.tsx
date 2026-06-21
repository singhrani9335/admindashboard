"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchUsers } from "@/services/userService";
import type { User } from "@/types/user";

export default function UsersPage() {
  const router = useRouter();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  /* LOGIN PROTECTION */
  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      router.push("/login");
      return;
    }

    const loadUsers = async () => {
      try {
        const data = await fetchUsers();
        setUsers(data as User[]);
      } catch (error) {
        console.error("Failed to load users:", error);
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, [router]);

  /* FILTER USERS */
  const filteredUsers = users.filter((user) => {
    const name = user.name?.toLowerCase() || "";
    const email = user.email?.toLowerCase() || "";

    return (
      name.includes(search.toLowerCase()) ||
      email.includes(search.toLowerCase())
    );
  });

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Users Management
          </h1>

          <p className="text-slate-500 dark:text-slate-400">
            Manage and monitor registered users
          </p>
        </div>

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none"
        />

      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-4">

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl p-5">

          <p className="text-slate-500 dark:text-slate-400">
            Total Users
          </p>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
            {users.length}
          </h2>

        </div>

      </div>

      {/* LOADING */}
      {loading ? (
        <div className="space-y-3">

          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-16 bg-slate-200 dark:bg-slate-800 rounded-xl animate-pulse"
            />
          ))}

        </div>
      ) : (

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800 text-left">

                <th className="p-4">User</th>
                <th className="p-4">Email</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Website</th>

              </tr>
            </thead>

            <tbody>

              {filteredUsers.map((user) => (

                <tr
                  key={user.id}
                  className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                >

                  <td className="p-4">

                    <div className="flex items-center gap-3">

                      <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">

                        {user.name?.charAt(0)}

                      </div>

                      <span className="font-medium text-slate-900 dark:text-white">
                        {user.name}
                      </span>

                    </div>

                  </td>

                  <td className="p-4 text-slate-600 dark:text-slate-300">
                    {user.email}
                  </td>

                  <td className="p-4 text-slate-500 dark:text-slate-400">
                    {user.phone || "N/A"}
                  </td>

                  <td className="p-4 text-blue-600 dark:text-blue-400">
                    {user.website || "N/A"}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}