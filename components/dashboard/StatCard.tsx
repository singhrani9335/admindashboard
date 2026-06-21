type Props = {
  title: string;
  value: string;
};

export default function StatCard({ title, value }: Props) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      <h3 className="text-slate-600 dark:text-slate-400 text-sm font-semibold uppercase tracking-wide">
        {title}
      </h3>

      <p className="text-4xl font-bold mt-3 text-slate-900 dark:text-white">
        {value}
      </p>

    </div>
  );
}