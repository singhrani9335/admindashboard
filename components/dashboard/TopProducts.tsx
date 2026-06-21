const products = [
  {
    name: "MacBook Pro",
    sales: 245,
  },
  {
    name: "iPhone 17 Pro",
    sales: 198,
  },
  {
    name: "AirPods Pro",
    sales: 167,
  },
  {
    name: "iPad Air",
    sales: 143,
  },
];

export default function TopProducts() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-lg p-6 h-full">

      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
        Top Products
      </h2>

      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
        Best performing products this month
      </p>

      <div className="space-y-4">

        {products.map((product) => (
          <div
            key={product.name}
            className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-3"
          >

            <div>
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                {product.name}
              </p>
            </div>

            <span className="bg-indigo-100 dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-sm font-medium">
              {product.sales} Sales
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}