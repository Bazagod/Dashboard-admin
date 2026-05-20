import { PrimeIcon } from "./PrimeIcon";

type StatCardProps = {
  title: string;
  value: string;
  delta: string;
  positive?: boolean;
  icon: string;
  tone: "indigo" | "emerald" | "amber" | "rose";
  deltaVariant?: "trend" | "muted";
};

const toneMap = {
  indigo: "bg-indigo-600",
  emerald: "bg-emerald-600",
  amber: "bg-amber-500",
  rose: "bg-rose-600",
};

export function StatCard({
  title,
  value,
  delta,
  positive = true,
  icon,
  tone,
  deltaVariant = "trend",
}: StatCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div
        className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm ${toneMap[tone]}`}
      >
        <PrimeIcon name={icon} className="text-xl" />
      </div>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {title}
      </p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
        {value}
      </p>
      <p
        className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
          deltaVariant === "muted"
            ? "text-slate-500 dark:text-slate-400"
            : positive
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-rose-600 dark:text-rose-400"
        }`}
      >
        {deltaVariant === "trend" && (
          <PrimeIcon
            name={positive ? "arrow-up" : "arrow-down"}
            className="text-[10px]"
          />
        )}
        {delta}
      </p>
    </div>
  );
}
