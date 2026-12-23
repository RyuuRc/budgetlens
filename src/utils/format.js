export const formatRupiah = (angka) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka || 0);

export const exportToCSV = (expenses) => {
  const header = ["Nama", "Nominal", "Kategori", "Siklus", "Tanggal"];
  const rows = expenses.map((e) => [
    `"${String(e.name).replace(/"/g, '""')}"`,
    e.amount,
    e.category,
    e.cycle,
    e.date,
  ]);

  const csvContent = [header, ...rows].map((row) => row.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "budgetlens-pengeluaran.csv";
  link.click();
  URL.revokeObjectURL(url);
};