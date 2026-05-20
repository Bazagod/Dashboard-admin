import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartOptions,
} from "chart.js";
import { Doughnut, Line } from "react-chartjs-2";
import { useTheme } from "@/context/ThemeContext";
import { useMemo } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
);

const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"];

export function DashboardCharts() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const gridColor = isDark
    ? "rgba(148, 163, 184, 0.15)"
    : "rgba(15, 23, 42, 0.06)";
  const textColor = isDark ? "#94a3b8" : "#64748b";

  const lineOptions: ChartOptions<"line"> = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isDark ? "#1e293b" : "#ffffff",
          titleColor: isDark ? "#f8fafc" : "#0f172a",
          bodyColor: isDark ? "#cbd5e1" : "#334155",
          borderColor: isDark ? "#334155" : "#e2e8f0",
          borderWidth: 1,
        },
      },
      scales: {
        x: {
          grid: { color: gridColor },
          ticks: { color: textColor },
        },
        y: {
          grid: { color: gridColor },
          ticks: { color: textColor },
        },
      },
    }),
    [gridColor, isDark, textColor],
  );

  const lineData = useMemo(
    () => ({
      labels: months,
      datasets: [
        {
          label: "Nouveaux utilisateurs",
          data: [120, 190, 160, 240, 210, 280],
          borderColor: "rgb(79, 70, 229)",
          backgroundColor: "transparent",
          fill: false,
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 3,
          pointHoverRadius: 5,
        },
      ],
    }),
    [],
  );

  const doughnutData = useMemo(
    () => ({
      labels: ["Admin", "Éditeur", "Lecteur"],
      datasets: [
        {
          data: [18, 42, 40],
          backgroundColor: [
            "rgba(79, 70, 229, 0.9)",
            "rgba(16, 185, 129, 0.9)",
            "rgba(245, 158, 11, 0.9)",
          ],
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }),
    [],
  );

  const doughnutOptions: ChartOptions<"doughnut"> = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: "68%",
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: textColor,
            padding: 16,
            usePointStyle: true,
          },
        },
        tooltip: {
          backgroundColor: isDark ? "#1e293b" : "#ffffff",
          titleColor: isDark ? "#f8fafc" : "#0f172a",
          bodyColor: isDark ? "#cbd5e1" : "#334155",
          borderColor: isDark ? "#334155" : "#e2e8f0",
          borderWidth: 1,
        },
      },
    }),
    [isDark, textColor],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Activité
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Inscriptions sur 6 mois
            </p>
          </div>
        </div>
        <div className="h-64">
          <Line data={lineData} options={lineOptions} />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Rôles
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Répartition des accès
          </p>
        </div>
        <div className="mx-auto h-56 max-w-[280px]">
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </div>
    </div>
  );
}
