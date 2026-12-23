import { Pencil, Trash2, Search } from "lucide-react";
import { CATEGORIES } from "../data/sampleExpenses";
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
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-base font-semibold text-slate-900">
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
              className="w-full rounded-lg border border-slate-300 py-1.5 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:w-48"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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
            <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
              <th className="py-2.5 pr-4">Nama</th>
              <th className="py-2.5 pr-4">Kategori</th>
              <th className="py-2.5 pr-4">Siklus</th>
              <th className="py-2.5 pr-4">Tanggal</th>
              <th className="py-2.5 pr-4 text-right">Nominal</th>
              <th className="py-2.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {expenses.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="py-8 text-center text-sm text-slate-400"
                >
                  Belum ada data pengeluaran yang cocok.
                </td>
              </tr>
            ) : (
              expenses.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="py-3 pr-4 font-medium text-slate-900">
                    {item.name}
                  </td>
                  <td className="py-3 pr-4">
                    <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{item.cycle}</td>
                  <td className="py-3 pr-4 text-slate-500">{item.date}</td>
                  <td className="py-3 pr-4 text-right font-semibold text-slate-900">
                    {formatRupiah(item.amount)}
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        title="Edit"
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        title="Hapus"
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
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