export default function QuickStats() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-lg p-6">

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
        Quick Overview
      </h2>

      <div className="grid grid-cols-2 gap-4">

        {/* Sales */}
        <div className="bg-indigo-50 dark:bg-slate-800 rounded-2xl p-4 border border-transparent dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Today's Sales
          </p>

          <h3 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-2">
            $2,450
          </h3>
        </div>

        {/* Customers */}
        <div className="bg-green-50 dark:bg-slate-800 rounded-2xl p-4 border border-transparent dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            New Customers
          </p>

          <h3 className="text-2xl font-bold text-green-600 dark:text-green-400 mt-2">
            32
          </h3>
        </div>

        {/* Orders */}
        <div className="bg-yellow-50 dark:bg-slate-800 rounded-2xl p-4 border border-transparent dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Pending Orders
          </p>

          <h3 className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-2">
            18
          </h3>
        </div>

        {/* Tickets */}
        <div className="bg-red-50 dark:bg-slate-800 rounded-2xl p-4 border border-transparent dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            Support Tickets
          </p>

          <h3 className="text-2xl font-bold text-red-600 dark:text-red-400 mt-2">
            7
          </h3>
        </div>

      </div>

    </div>
  );
}