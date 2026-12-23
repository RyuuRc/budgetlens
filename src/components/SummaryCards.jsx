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

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* Total Pengeluaran */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between text-slate-500">
          <span className="text-sm font-medium">Total Pengeluaran</span>
          <TrendingDown className="h-4 w-4 text-rose-500" />
        </div>
        <p className="mt-2 text-2xl font-bold text-slate-900">
          {formatRupiah(totalSpend)}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {usagePercent}% dari budget bulanan
        </p>
      </div>

      {/* Sisa Budget */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between text-slate-500">
          <span className="text-sm font-medium">Sisa Budget</span>
          <Wallet className="h-4 w-4 text-emerald-600" />
        </div>
        <p
          className={`mt-2 text-2xl font-bold ${
            remaining < 0 ? "text-rose-600" : "text-emerald-600"
          }`}
        >
          {formatRupiah(remaining)}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {remaining < 0 ? "Melebihi batas!" : "Masih aman"}
        </p>
      </div>

      {/* Kategori Terbesar */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between text-slate-500">
          <span className="text-sm font-medium">Kategori Terbesar</span>
          <Award className="h-4 w-4 text-indigo-600" />
        </div>
        <p className="mt-2 text-2xl font-bold text-slate-900">
          {topCategory.name}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {formatRupiah(topCategory.amount)}
        </p>
      </div>

      {/* Input Target Budget */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <label
          htmlFor="budget-input"
          className="text-sm font-medium text-slate-500"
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
          className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-lg font-semibold text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
        <p className="mt-1 text-xs text-slate-400">
          Ubah kapan saja, otomatis tersimpan
        </p>
      </div>
    </div>
  );
}