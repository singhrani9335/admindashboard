"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", revenue: 4000 },
  { month: "Feb", revenue: 3200 },
  { month: "Mar", revenue: 5400 },
  { month: "Apr", revenue: 7200 },
  { month: "May", revenue: 6100 },
  { month: "Jun", revenue: 8800 },
];

export default function RevenueChart() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-700 p-8 mt-6">

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 mb-8">

        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
            Revenue Analytics
          </h2>

          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Track your business growth and performance
          </p>
        </div>

        <div className="bg-green-50 dark:bg-slate-800 border border-green-200 dark:border-slate-700 px-4 py-3 rounded-2xl">

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Monthly Growth
          </p>

          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
            +12.5%
          </p>

        </div>

      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

        <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition">
          <p className="text-slate-600 dark:text-slate-400 font-medium text-sm">
            Total Revenue
          </p>

          <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white mt-2">
            $33.5K
          </h3>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition">
          <p className="text-slate-600 dark:text-slate-400 font-medium text-sm">
            Orders
          </p>

          <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white mt-2">
            1,245
          </h3>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition">
          <p className="text-slate-600 dark:text-slate-400 font-medium text-sm">
            Active Customers
          </p>

          <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white mt-2">
            845
          </h3>
        </div>

      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={380}>
        <LineChart data={data}>

          <CartesianGrid
            strokeDasharray="4 4"
            vertical={false}
            stroke="#334155"
          />

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94a3b8" }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#94a3b8" }}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#4f46e5"
            strokeWidth={5}
            dot={{
              r: 6,
              fill: "#4f46e5",
            }}
            activeDot={{
              r: 10,
            }}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}