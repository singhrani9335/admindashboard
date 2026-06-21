const activities = [
  "Ravi Kumar placed a new order",
  "Amit Singh updated profile",
  "New user registered",
  "Order #ORD-1024 completed",
  "Payment received from Priya",
];

export default function RecentActivity() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-lg p-6 h-full">

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
        Recent Activity
      </h2>

      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
        Latest updates from your dashboard
      </p>

      <div className="space-y-4">

        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex items-start gap-3 group"
          >
            {/* Dot */}
            <div className="w-3 h-3 mt-1 rounded-full bg-green-500 dark:bg-green-400 shadow-md"></div>

            {/* Text */}
            <p className="text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition">
              {activity}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}