import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { CATEGORY_COLORS } from "../data/sampleExpenses";
import { formatRupiah } from "../utils/format";

export default function Charts({ categoryData, totalSpend, budget, darkMode }) {
  const budgetComparison = [
    { name: "Pengeluaran", nominal: totalSpend },
    { name: "Target Budget", nominal: budget },
  ];

  const axisColor = darkMode ? "#94a3b8" : "#64748b";
  const gridColor = darkMode ? "#1e293b" : "#e2e8f0";
  const tooltipStyle = {
    backgroundColor: darkMode ? "#0f172a" : "#ffffff",
    borderColor: darkMode ? "#334155" : "#e2e8f0",
    color: darkMode ? "#f8fafc" : "#0f172a",
    borderRadius: "0.75rem",
    fontSize: "0.875rem",
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* Donut Chart Kategori */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-base font-semibold text-slate-900 dark:text-white">
          Distribusi per Kategori
        </h2>
        {categoryData.length === 0 ? (
          <p className="py-20 text-center text-sm text-slate-400">
            Tambahkan data untuk melihat grafik.
          </p>
        ) : (
          <div className="relative h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="46%"
                  innerRadius={58}
                  outerRadius={86}
                  paddingAngle={3}
                  isAnimationActive={true}
                >
                  {categoryData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={CATEGORY_COLORS[entry.name] || "#94a3b8"}
                      stroke={darkMode ? "#0f172a" : "#ffffff"}
                      strokeWidth={2}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => formatRupiah(val)}
                  contentStyle={tooltipStyle}
                />
                <Legend wrapperStyle={{ fontSize: "12px", color: axisColor }} />
              </PieChart>
            </ResponsiveContainer>

            {/* Total di tengah donut */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-8">
              <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                Total
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {formatRupiah(totalSpend)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bar Chart Pengeluaran vs Budget */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-base font-semibold text-slate-900 dark:text-white">
          Pengeluaran vs Target Budget
        </h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={budgetComparison}
              margin={{ top: 10, right: 16, left: 16, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke={gridColor}
              />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: axisColor }} />
              <YAxis
                tick={{ fontSize: 11, fill: axisColor }}
                tickFormatter={(val) => `${Math.round(val / 1000)}rb`}
              />
              <Tooltip
                formatter={(val) => formatRupiah(val)}
                contentStyle={tooltipStyle}
                cursor={{ fill: darkMode ? "rgba(148,163,184,0.1)" : "rgba(148,163,184,0.15)" }}
              />
              <Bar
                dataKey="nominal"
                radius={[8, 8, 0, 0]}
                maxBarSize={64}
                isAnimationActive={true}
              >
                <Cell fill={totalSpend > budget ? "#e11d48" : "#4f46e5"} />
                <Cell fill={darkMode ? "#475569" : "#94a3b8"} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}