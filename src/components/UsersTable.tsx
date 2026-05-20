import { useEffect, useMemo, useState } from "react";
import type { User } from "@/types/user";
import { PrimeIcon } from "./PrimeIcon";
import { exportUsersPdf } from "@/lib/usersExport";
import { toast } from "sonner";

type UsersTableProps = {
  users: User[];
  onDelete?: (id: string) => void;
  deletePendingId?: string;
};

const PAGE_SIZE_OPTIONS = [5, 10, 25] as const;

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const AVATAR_BG = [
  "bg-indigo-600",
  "bg-slate-600",
  "bg-emerald-600",
  "bg-amber-600",
  "bg-rose-600",
  "bg-cyan-600",
] as const;

function avatarTone(seed: string) {
  const i =
    seed.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_BG.length;
  return AVATAR_BG[i];
}

export function UsersTable({
  users,
  onDelete,
  deletePendingId,
}: UsersTableProps) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(10);

  useEffect(() => {
    setPage(1);
  }, [users.length, pageSize]);

  const totalPages = Math.max(1, Math.ceil(users.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const pageRows = useMemo(
    () => users.slice(start, start + pageSize),
    [users, start, pageSize],
  );

  useEffect(() => {
    if (page !== safePage) setPage(safePage);
  }, [page, safePage]);

  const roleBadge = (role: User["role"]) => {
    const styles: Record<User["role"], string> = {
      admin:
        "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-200",
      editor:
        "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-200",
      viewer:
        "bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-100",
    };
    const labels: Record<User["role"], string> = {
      admin: "Admin",
      editor: "Éditeur",
      viewer: "Lecteur",
    };
    return (
      <span
        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[role]}`}
      >
        {labels[role]}
      </span>
    );
  };

  return (
    <section id="users" className="scroll-mt-24">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Utilisateurs
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {users.length} résultat(s) — recherche globale dans la barre du haut
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <span className="sr-only">Lignes par page</span>
            <PrimeIcon name="list" className="text-slate-400" />
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
            >
              {PAGE_SIZE_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n} / page
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => {
              if (users.length === 0) {
                toast.error("Aucun utilisateur à exporter");
                return;
              }
              exportUsersPdf(users);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <PrimeIcon name="file-pdf" />
            Export PDF
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/80">
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">
                  Utilisateur
                </th>
                <th className="hidden px-4 py-3 font-semibold text-slate-700 sm:table-cell dark:text-slate-200">
                  Rôle
                </th>
                <th className="hidden px-4 py-3 font-semibold text-slate-700 md:table-cell dark:text-slate-200">
                  Statut
                </th>
                <th className="hidden px-4 py-3 font-semibold text-slate-700 lg:table-cell dark:text-slate-200">
                  Inscription
                </th>
                {onDelete && (
                  <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">
                    <span className="sr-only">Actions</span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {pageRows.map((u) => (
                <tr
                  key={u.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm ring-2 ring-white dark:ring-slate-900 ${avatarTone(u.avatarSeed)}`}
                        aria-hidden
                      >
                        {initials(u.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-900 dark:text-white">
                          {u.name}
                        </p>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {u.email}
                        </p>
                        <div className="mt-1 flex flex-wrap gap-1 sm:hidden">
                          {roleBadge(u.role)}
                          <span
                            className={
                              u.status === "active"
                                ? "inline-flex rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                                : "inline-flex rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                            }
                          >
                            {u.status === "active" ? "Actif" : "Inactif"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    {roleBadge(u.role)}
                  </td>
                  <td className="hidden px-4 py-3 md:table-cell">
                    <span
                      className={
                        u.status === "active"
                          ? "inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "inline-flex items-center gap-1 rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                      }
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          u.status === "active"
                            ? "bg-emerald-500"
                            : "bg-slate-500"
                        }`}
                      />
                      {u.status === "active" ? "Actif" : "Inactif"}
                    </span>
                  </td>
                  <td className="hidden whitespace-nowrap px-4 py-3 text-slate-600 lg:table-cell dark:text-slate-300">
                    {new Date(u.joined).toLocaleDateString("fr-FR")}
                  </td>
                  {onDelete && (
                    <td className="whitespace-nowrap px-4 py-3">
                      <button
                        type="button"
                        disabled={deletePendingId === u.id}
                        onClick={() => {
                          if (window.confirm(`Supprimer ${u.name} ?`))
                            onDelete(u.id);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-50 disabled:opacity-50 dark:border-slate-700 dark:text-rose-400 dark:hover:bg-rose-950/40"
                        title="Supprimer"
                      >
                        {deletePendingId === u.id ? (
                          <PrimeIcon
                            name="spinner"
                            className="pi-spin text-[10px]"
                          />
                        ) : (
                          <PrimeIcon name="trash" className="text-[10px]" />
                        )}
                        <span className="hidden sm:inline">Suppr.</span>
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Affichage {users.length === 0 ? 0 : start + 1}–
            {Math.min(start + pageSize, users.length)} sur {users.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <PrimeIcon name="chevron-left" className="text-xs" />
              Précédent
            </button>
            <span className="text-sm text-slate-600 dark:text-slate-300">
              Page {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Suivant
              <PrimeIcon name="chevron-right" className="text-xs" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
