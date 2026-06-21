export default function AnalyticsCards() {
  const analytics = [
    {
      title: "Total Sales",
      value: "$24,500",
    },
    {
      title: "Active Users",
      value: "1,250",
    },
    {
      title: "New Orders",
      value: "342",
    },
    {
      title: "Conversion Rate",
      value: "12.4%",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">

      {analytics.map((item) => (
        <div
          key={item.title}
          className="bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-slate-800 dark:to-slate-900 text-white rounded-xl p-6 shadow-lg border border-transparent dark:border-slate-700 hover:scale-[1.02] transition"
        >
          <h3 className="text-sm text-white/80 dark:text-slate-300">
            {item.title}
          </h3>

          <p className="text-3xl font-bold mt-3 text-white dark:text-white">
            {item.value}
          </p>
        </div>
      ))}

    </div>
  );
}