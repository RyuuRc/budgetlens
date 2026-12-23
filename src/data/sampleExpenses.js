export const INITIAL_EXPENSES = [
  { id: 1, name: "Kuota Internet", amount: 100000, category: "Utilitas", cycle: "Bulanan", date: "2026-12-01" },
  { id: 2, name: "Langganan Streaming Musik", amount: 35000, category: "Langganan", cycle: "Bulanan", date: "2026-12-03" },
  { id: 3, name: "Kopi & Nongkrong", amount: 75000, category: "Konsumsi", cycle: "Sekali", date: "2026-12-05" },
  { id: 4, name: "Cloud Storage", amount: 29000, category: "Langganan", cycle: "Bulanan", date: "2026-12-08" },
  { id: 5, name: "Makan Harian", amount: 250000, category: "Konsumsi", cycle: "Sekali", date: "2026-12-10" },
  { id: 6, name: "Bensin / Transportasi", amount: 80000, category: "Transportasi", cycle: "Bulanan", date: "2026-12-12" },
  { id: 7, name: "Langganan AI / Tools Kuliah", amount: 150000, category: "Langganan", cycle: "Bulanan", date: "2026-12-15" },
];

export const CATEGORIES = [
  "Langganan",
  "Konsumsi",
  "Utilitas",
  "Transportasi",
  "Lainnya",
];

export const CYCLES = ["Bulanan", "Mingguan", "Sekali"];

export const CATEGORY_COLORS = {
  Langganan: "#4f46e5",
  Konsumsi: "#0ea5e9",
  Utilitas: "#10b981",
  Transportasi: "#f59e0b",
  Lainnya: "#ec4899",
};

export const CATEGORY_BADGE_STYLES = {
  Langganan: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800",
  Konsumsi: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800",
  Utilitas: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
  Transportasi: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
  Lainnya: "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/60 dark:text-pink-300 dark:border-pink-800",
};