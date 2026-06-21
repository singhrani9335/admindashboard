export default function Header() {
  return (
    <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm">

      {/* Left */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
          Welcome back 👋
        </h1>

        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Here’s your business summary for today.
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">

        <div className="px-4 py-2 rounded-xl bg-indigo-50 dark:bg-slate-800 border border-indigo-100 dark:border-slate-700">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Today
          </p>
          <p className="font-bold text-indigo-600 dark:text-indigo-400">
            Live Dashboard
          </p>
        </div>

        <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition">
          Download Report
        </button>

      </div>

    </div>
  );
}