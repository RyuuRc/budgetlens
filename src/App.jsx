import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  LogOut,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  Trash2,
} from "lucide-react";
import { supabase } from "./lib/supabase";
import { INITIAL_EXPENSES } from "./data/sampleExpenses";
import { exportToCSV } from "./utils/format";
import AuthForm from "./components/AuthForm";
import SummaryCards from "./components/SummaryCards";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseTable from "./components/ExpenseTable";
import Charts from "./components/Charts";

export default function App() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [dataLoading, setDataLoading] = useState(false);

  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState(1000000);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("budgetlens_theme") === "dark"
  );

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [editingItem, setEditingItem] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem("budgetlens_theme", darkMode ? "dark" : "light");
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Listen to auth state changes
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load user's expenses & budget when signed in
  useEffect(() => {
    if (!session?.user) {
      setExpenses([]);
      return;
    }

    const fetchData = async () => {
      setDataLoading(true);
      const userId = session.user.id;

      const [expRes, setRes] = await Promise.all([
        supabase
          .from("expenses")
          .select("*")
          .eq("user_id", userId)
          .order("date", { ascending: false }),
        supabase
          .from("user_settings")
          .select("monthly_budget")
          .eq("user_id", userId)
          .maybeSingle(),
      ]);

      if (!expRes.error) setExpenses(expRes.data || []);
      if (!setRes.error && setRes.data) {
        setBudget(Number(setRes.data.monthly_budget));
      }
      setDataLoading(false);
    };

    fetchData();
  }, [session]);

  const showToast = (message) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2500);
  };

  const handleBudgetChange = async (newBudget) => {
    setBudget(newBudget);
    if (!session?.user) return;
    await supabase.from("user_settings").upsert({
      user_id: session.user.id,
      monthly_budget: newBudget,
    });
  };

  const handleSaveExpense = async (item) => {
    const userId = session.user.id;
    const payload = {
      user_id: userId,
      name: item.name,
      amount: item.amount,
      category: item.category,
      cycle: item.cycle,
      date: item.date,
    };

    if (editingItem) {
      const { data, error } = await supabase
        .from("expenses")
        .update(payload)
        .eq("id", editingItem.id)
        .select()
        .single();
      if (!error && data) {
        setExpenses((prev) =>
          prev.map((old) => (old.id === data.id ? data : old))
        );
        setEditingItem(null);
        showToast("Pengeluaran berhasil diperbarui");
      }
    } else {
      const { data, error } = await supabase
        .from("expenses")
        .insert(payload)
        .select()
        .single();
      if (!error && data) {
        setExpenses((prev) => [data, ...prev]);
        showToast("Pengeluaran baru ditambahkan");
      }
    }
  };

  const handleDeleteExpense = async (id) => {
    const { error } = await supabase.from("expenses").delete().eq("id", id);
    if (!error) {
      setExpenses((prev) => prev.filter((item) => item.id !== id));
      if (editingItem?.id === id) setEditingItem(null);
      showToast("Pengeluaran dihapus");
    }
  };

  const handleResetDemo = async () => {
    const userId = session.user.id;
    await supabase.from("expenses").delete().eq("user_id", userId);

    const rows = INITIAL_EXPENSES.map(({ name, amount, category, cycle, date }) => ({
      user_id: userId,
      name,
      amount,
      category,
      cycle,
      date,
    }));

    const { data, error } = await supabase.from("expenses").insert(rows).select();
    if (!error) setExpenses(data || []);

    await handleBudgetChange(1000000);
    setEditingItem(null);
    setSearch("");
    setSelectedCategory("Semua");
    showToast("Data direset ke contoh awal");
  };

  const handleClearAll = async () => {
    const confirmed = window.confirm(
      "Yakin ingin mengosongkan semua data pengeluaran dan mereset budget ke Rp0?"
    );
    if (!confirmed) return;

    await supabase.from("expenses").delete().eq("user_id", session.user.id);
    setExpenses([]);
    await handleBudgetChange(0);
    setEditingItem(null);
    setSearch("");
    setSelectedCategory("Semua");
    showToast("Semua data berhasil dikosongkan");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setEditingItem(null);
    setSearch("");
    setSelectedCategory("Semua");
  };

  const totalSpend = useMemo(
    () => expenses.reduce((sum, item) => sum + Number(item.amount), 0),
    [expenses]
  );

  const usagePercent = budget > 0 ? (totalSpend / budget) * 100 : 0;

  const categoryData = useMemo(() => {
    const grouped = expenses.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + Number(item.amount);
      return acc;
    }, {});
    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [expenses]);

  const topCategory = categoryData[0]
    ? { name: categoryData[0].name, amount: categoryData[0].value }
    : { name: "-", amount: 0 };

  const insightText = useMemo(() => {
    if (totalSpend === 0) return "Belum ada pengeluaran yang tercatat bulan ini.";
    const subSpend = expenses
      .filter((e) => e.category === "Langganan")
      .reduce((sum, e) => sum + Number(e.amount), 0);
    if (subSpend > 0) {
      const subShare = Math.round((subSpend / totalSpend) * 100);
      return `Langganan rutin menyumbang ${subShare}% dari total pengeluaranmu bulan ini.`;
    }
    const topShare = Math.round((topCategory.amount / totalSpend) * 100);
    return `Kategori terbesar adalah ${topCategory.name} (${topShare}% dari total pengeluaran).`;
  }, [expenses, totalSpend, topCategory]);

  const filteredExpenses = useMemo(() => {
    return expenses.filter((item) => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [expenses, search, selectedCategory]);

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500 dark:bg-slate-950 dark:text-slate-400">
        Memuat BudgetLens...
      </div>
    );
  }

  if (!session) {
    return <AuthForm darkMode={darkMode} />;
  }

  const buttonClass =
    "inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800";

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              BudgetLens
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Masuk sebagai <span className="font-medium">{session.user.email}</span>
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
              <Sparkles className="h-3.5 w-3.5" />
              {dataLoading ? "Menyinkronkan data..." : insightText}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              className={buttonClass}
            >
              {darkMode ? (
                <>
                  <Sun className="h-4 w-4 text-amber-400" /> Terang
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-indigo-600" /> Gelap
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                exportToCSV(expenses);
                showToast("Berhasil export ke CSV");
              }}
              className={buttonClass}
            >
              <Download className="h-4 w-4" /> Export CSV
            </button>
            <button type="button" onClick={handleResetDemo} className={buttonClass}>
              <RotateCcw className="h-4 w-4" /> Reset Contoh
            </button>
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-sm font-medium text-rose-700 transition hover:bg-rose-100 active:scale-[0.98] dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-900/60"
            >
              <Trash2 className="h-4 w-4" /> Kosongkan Data
            </button>
            <button type="button" onClick={handleLogout} className={buttonClass}>
              <LogOut className="h-4 w-4" /> Keluar
            </button>
          </div>
        </header>

        {/* Budget Alert Banner */}
        {budget > 0 && usagePercent >= 80 && (
          <div
            className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
              usagePercent > 100
                ? "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200"
                : "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-200"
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

        <SummaryCards
          totalSpend={totalSpend}
          budget={budget}
          onBudgetChange={handleBudgetChange}
          topCategory={topCategory}
        />

        <Charts
          categoryData={categoryData}
          totalSpend={totalSpend}
          budget={budget}
          darkMode={darkMode}
        />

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

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      )}
    </div>
  );
}