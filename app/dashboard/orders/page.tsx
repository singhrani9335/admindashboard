"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/* ---------------- MOCK DATA ---------------- */
const MOCK_ORDERS = [
  {
    id: "ORD-1001",
    customer: "Ravi Kumar",
    date: "2026-06-18",
    amount: "$120",
    status: "Completed",
  },
  {
    id: "ORD-1002",
    customer: "Amit Singh",
    date: "2026-06-17",
    amount: "$80",
    status: "Pending",
  },
  {
    id: "ORD-1003",
    customer: "Priya Verma",
    date: "2026-06-16",
    amount: "$220",
    status: "Completed",
  },
  {
    id: "ORD-1004",
    customer: "Rahul Sharma",
    date: "2026-06-15",
    amount: "$60",
    status: "Cancelled",
  },
];

export default function OrdersPage() {
  const router = useRouter();

  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  /* 🔒 PROTECTION (LOGIN CHECK) */
  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      router.push("/login");
    }
  }, []);

  /* ---------------- FAKE API LOAD ---------------- */
  useEffect(() => {
    setLoading(true);

    setTimeout(() => {
      setOrders(MOCK_ORDERS);
      setLoading(false);
    }, 800);
  }, []);

  /* ---------------- FILTER LOGIC ---------------- */
  const filteredOrders = orders.filter((order) => {
    const matchSearch =
      order.customer.toLowerCase().includes(search.toLowerCase()) ||
      order.id.toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      status === "All" ? true : order.status === status;

    return matchSearch && matchStatus;
  });

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Orders Management
          </h1>

          <p className="text-slate-500 dark:text-slate-400">
            Track all customer orders easily
          </p>
        </div>

        <div className="flex gap-3 flex-wrap">

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white outline-none"
          />

          {/* STATUS FILTER */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
          >
            <option>All</option>
            <option>Completed</option>
            <option>Pending</option>
            <option>Cancelled</option>
          </select>

        </div>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-12 bg-slate-200 dark:bg-slate-800 rounded-xl animate-pulse"
            />
          ))}
        </div>
      ) : (

        /* TABLE */
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-xl overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800 text-left">
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Date</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
                >
                  <td className="p-4 font-medium">{order.id}</td>
                  <td className="p-4">{order.customer}</td>
                  <td className="p-4 text-slate-500">{order.date}</td>
                  <td className="p-4 font-semibold">{order.amount}</td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        order.status === "Completed"
                          ? "bg-green-100 text-green-700 dark:bg-slate-800"
                          : order.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700 dark:bg-slate-800"
                          : "bg-red-100 text-red-700 dark:bg-slate-800"
                      }`}
                    >
                      {order.status}
                    </span>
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