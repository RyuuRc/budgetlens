import { useEffect, useState } from "react";
import { Plus, Save, X } from "lucide-react";
import { CATEGORIES, CYCLES } from "../data/sampleExpenses";

const emptyForm = {
  name: "",
  amount: "",
  category: CATEGORIES[0],
  cycle: CYCLES[0],
  date: new Date().toISOString().split("T")[0],
};

export default function ExpenseForm({ onSubmit, editingItem, onCancelEdit }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingItem) {
      setForm({
        name: editingItem.name,
        amount: String(editingItem.amount),
        category: editingItem.category,
        cycle: editingItem.cycle,
        date: editingItem.date,
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || Number(form.amount) <= 0) return;

    onSubmit({
      ...form,
      name: form.name.trim(),
      amount: Number(form.amount),
      id: editingItem ? editingItem.id : Date.now(),
    });

    setForm(emptyForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900">
          {editingItem ? "Edit Pengeluaran" : "Tambah Pengeluaran"}
        </h2>
        {editingItem && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            <X className="h-3.5 w-3.5" /> Batal
          </button>
        )}
      </div>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-600">
            Nama Pengeluaran
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Spotify, Kopi, Kuota"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Nominal (Rp)
            </label>
            <input
              type="number"
              required
              min="1"
              placeholder="50000"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Tanggal
            </label>
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Kategori
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600">
              Siklus
            </label>
            <select
              value={form.cycle}
              onChange={(e) => setForm({ ...form, cycle: e.target.value })}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              {CYCLES.map((cycle) => (
                <option key={cycle} value={cycle}>
                  {cycle}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          {editingItem ? (
            <>
              <Save className="h-4 w-4" /> Simpan Perubahan
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" /> Tambah Data
            </>
          )}
        </button>
      </div>
    </form>
  );
}