import { mockReports } from "@/data/mockReports";
import { PrimeIcon } from "./PrimeIcon";

function formatFbu(amount: number): string {
  const n = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(
    amount,
  );
  return `${n}\u00a0Fbu`;
}

function StatusBadge({ status }: { status: "ready" | "draft" }) {
  if (status === "ready") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
        <PrimeIcon name="check" className="text-[10px]" />
        Publié
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200">
      <PrimeIcon name="pencil" className="text-[10px]" />
      Brouillon
    </span>
  );
}

export function ReportsSection() {
  const totalRevenue = mockReports.reduce((s, r) => s + r.revenue, 0);

  return (
    <section className="space-y-4" aria-label="Rapports">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            CA consolidé
          </p>
          <p className="mt-1 break-words text-lg font-semibold leading-snug tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            {formatFbu(totalRevenue)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Rapports publiés
          </p>
          <p className="mt-1 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            {mockReports.filter((r) => r.status === "ready").length}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Brouillons
          </p>
          <p className="mt-1 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            {mockReports.filter((r) => r.status === "draft").length}
          </p>
        </div>
      </div>

      <div className="space-y-3 md:hidden">
        {mockReports.map((r) => (
          <article
            key={r.id}
            className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {r.id}
                </p>
                <h3 className="mt-1 font-semibold text-slate-900 dark:text-white">
                  {r.title}
                </h3>
              </div>
              <StatusBadge status={r.status} />
            </div>
            <dl className="mt-3 grid gap-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400">Période</dt>
                <dd className="text-right text-slate-700 dark:text-slate-300">
                  {r.period}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400">Montant</dt>
                <dd className="text-right font-medium break-words text-slate-900 dark:text-white">
                  {formatFbu(r.revenue)}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400">
                  Évolution
                </dt>
                <dd
                  className={
                    r.growthPct >= 0
                      ? "font-medium text-emerald-600 dark:text-emerald-400"
                      : "font-medium text-rose-600 dark:text-rose-400"
                  }
                >
                  {r.growthPct >= 0 ? "+" : ""}
                  {r.growthPct.toFixed(1)} %
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm md:block dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto overscroll-x-contain [-webkit-overflow-scrolling:touch]">
          <table className="min-w-[44rem] w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/80">
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Réf.
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Titre
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Période
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Montant
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Évol.
                </th>
                <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {mockReports.map((r) => (
                <tr
                  key={r.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                >
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">
                    {r.id}
                  </td>
                  <td className="max-w-[12rem] truncate px-4 py-3 font-medium text-slate-900 lg:max-w-none dark:text-white">
                    {r.title}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                    {r.period}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-slate-800 dark:text-slate-200">
                    {formatFbu(r.revenue)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span
                      className={
                        r.growthPct >= 0
                          ? "font-medium text-emerald-600 dark:text-emerald-400"
                          : "font-medium text-rose-600 dark:text-rose-400"
                      }
                    >
                      {r.growthPct >= 0 ? "+" : ""}
                      {r.growthPct.toFixed(1)} %
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <StatusBadge status={r.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
