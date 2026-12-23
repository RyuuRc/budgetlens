import { Wallet, TrendingDown, Award } from "lucide-react";
import { formatRupiah } from "../utils/format";

export default function SummaryCards({
  totalSpend,
  budget,
  onBudgetChange,
  topCategory,
}) {
  const remaining = budget - totalSpend;
  const usagePercent = budget > 0 ? Math.round((totalSpend / budget) * 100) : 0;

  const progressColor =
    usagePercent > 100
      ? "bg-rose-500"
      : usagePercent >= 80
      ? "bg-amber-500"
      : "bg-emerald-500";

  const cardClass =
    "rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900";

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Total Pengeluaran + Progress Bar */}
      <div className={cardClass}>
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
          <span className="text-sm font-medium">Total Pengeluaran</span>
          <TrendingDown className="h-4 w-4 text-rose-500" />
        </div>
        <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
          {formatRupiah(totalSpend)}
        </p>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${progressColor}`}
            style={{ width: `${Math.min(usagePercent, 100)}%` }}
          />
        </div>
        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
          {usagePercent}% dari budget bulanan
        </p>
      </div>

      {/* Sisa Budget */}
      <div className={cardClass}>
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
          <span className="text-sm font-medium">Sisa Budget</span>
          <Wallet className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        </div>
        <p
          className={`mt-2 text-2xl font-bold ${
            remaining < 0
              ? "text-rose-600 dark:text-rose-400"
              : "text-emerald-600 dark:text-emerald-400"
          }`}
        >
          {formatRupiah(remaining)}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {remaining < 0 ? "Melebihi batas!" : "Masih aman"}
        </p>
      </div>

      {/* Kategori Terbesar */}
      <div className={cardClass}>
        <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
          <span className="text-sm font-medium">Kategori Terbesar</span>
          <Award className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
        </div>
        <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
          {topCategory.name}
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          {formatRupiah(topCategory.amount)}
        </p>
      </div>

      {/* Input Target Budget */}
      <div className={cardClass}>
        <label
          htmlFor="budget-input"
          className="text-sm font-medium text-slate-500 dark:text-slate-400"
        >
          Target Budget (Rp)
        </label>
        <input
          id="budget-input"
          type="number"
          min="0"
          step="50000"
          value={budget}
          onChange={(e) => onBudgetChange(Number(e.target.value) || 0)}
          className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-lg font-semibold text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-indigo-900"
        />
        <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
          Ubah kapan saja, otomatis tersimpan
        </p>
      </div>
    </div>
  );
}