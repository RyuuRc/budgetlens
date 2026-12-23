import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Download, RotateCcw } from "lucide-react";
import { INITIAL_EXPENSES } from "./data/sampleExpenses";
import { exportToCSV } from "./utils/format";
import SummaryCards from "./components/SummaryCards";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import Charts from "./components/Charts";

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses_data");
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });

  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem("monthly_budget");
    return saved ? Number(saved) : 1000000;
  });

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    localStorage.setItem("expenses_data", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("monthly_budget", String(budget));
  }, [budget]);

  const totalSpend = useMemo(
    () => expenses.reduce((sum, item) => sum + item.amount, 0),
    [expenses]
  );

  const usagePercent = budget > 0 ? (totalSpend / budget) * 100 : 0;

  const categoryData = useMemo(() => {
    const grouped = expenses.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;
      return acc;
    }, {});
    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [expenses]);

  const topCategory = categoryData[0]
    ? { name: categoryData[0].name, amount: categoryData[0].value }
    : { name: "-", amount: 0 };

  const filteredExpenses = useMemo(() => {
    return expenses.filter((item) => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [expenses, search, selectedCategory]);

  const handleSaveExpense = (item) => {
    if (editingItem) {
      setExpenses((prev) =>
        prev.map((old) => (old.id === item.id ? item : old))
      );
      setEditingItem(null);
    } else {
      setExpenses((prev) => [item, ...prev]);
    }
  };

  const handleDeleteExpense = (id) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
    if (editingItem?.id === id) setEditingItem(null);
  };

  const handleResetDemo = () => {
    setExpenses(INITIAL_EXPENSES);
    setBudget(1000000);
    setEditingItem(null);
    setSearch("");
    setSelectedCategory("Semua");
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              BudgetLens 
            </h1>
            <p className="text-sm text-slate-500">
              Visualisasi Pengeluaran & Langganan
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => exportToCSV(expenses)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Download className="h-4 w-4" /> Export CSV
            </button>
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" /> Reset Contoh
            </button>
          </div>
        </header>

        {/* Budget Alert Banner */}
        {budget > 0 && usagePercent >= 80 && (
          <div
            className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
              usagePercent > 100
                ? "border-rose-200 bg-rose-50 text-rose-800"
                : "border-amber-200 bg-amber-50 text-amber-800"
            }`}
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-semibold">
                {usagePercent > 100
                  ? "Pengeluaran melebihi budget bulanan!"
                  : "Peringatan: Pengeluaran mendekati batas budget"}
              </p>
              <p className="mt-0.5">
                Kamu sudah menggunakan{" "}
                <strong>{Math.round(usagePercent)}%</strong> dari target budget
                bulan ini.
              </p>
            </div>
          </div>
        )}

        {/* KPI Cards */}
        <SummaryCards
          totalSpend={totalSpend}
          budget={budget}
          onBudgetChange={setBudget}
          topCategory={topCategory}
        />

        {/* Charts */}
        <Charts
          categoryData={categoryData}
          totalSpend={totalSpend}
          budget={budget}
        />

        {/* Form & Table */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <ExpenseForm
              onSubmit={handleSaveExpense}
              editingItem={editingItem}
              onCancelEdit={() => setEditingItem(null)}
            />
          </div>
          <div className="lg:col-span-2">
            <ExpenseTable
              expenses={filteredExpenses}
              search={search}
              onSearchChange={setSearch}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              onEdit={setEditingItem}
              onDelete={handleDeleteExpense}
            />
          </div>
        </div>
      </div>
    </div>
  );
}