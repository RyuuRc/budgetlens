import { Pencil, Trash2, Search } from "lucide-react";
import { CATEGORIES, CATEGORY_BADGE_STYLES } from "../data/sampleExpenses";
import { formatRupiah } from "../utils/format";

export default function ExpenseTable({
  expenses,
  search,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onEdit,
  onDelete,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          Daftar Pengeluaran ({expenses.length})
        </h2>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Cari pengeluaran..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-48 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-indigo-900"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-indigo-900"
          >
            <option value="Semua">Semua Kategori</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <th className="py-2.5 pr-4">Nama</th>
              <th className="py-2.5 pr-4">Kategori</th>
              <th className="py-2.5 pr-4">Siklus</th>
              <th className="py-2.5 pr-4">Tanggal</th>
              <th className="py-2.5 pr-4 text-right">Nominal</th>
              <th className="py-2.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {expenses.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="py-8 text-center text-sm text-slate-400 dark:text-slate-500"
                >
                  Belum ada data pengeluaran yang cocok.
                </td>
              </tr>
            ) : (
              expenses.map((item) => (
                <tr
                  key={item.id}
                  className="transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
                >
                  <td className="py-3 pr-4 font-medium text-slate-900 dark:text-slate-100">
                    {item.name}
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                        CATEGORY_BADGE_STYLES[item.category] ||
                        "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-400">
                    {item.cycle}
                  </td>
                  <td className="py-3 pr-4 text-slate-500 dark:text-slate-400">
                    {item.date}
                  </td>
                  <td className="py-3 pr-4 text-right font-semibold text-slate-900 dark:text-white">
                    {formatRupiah(item.amount)}
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        title="Edit"
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600 active:scale-95 dark:text-slate-400 dark:hover:bg-indigo-950/60 dark:hover:text-indigo-400"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        title="Hapus"
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 active:scale-95 dark:text-slate-400 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}