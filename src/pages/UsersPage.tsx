import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { toast } from "sonner";
import { StatCard } from "@/components/StatCard";
import { UsersTable } from "@/components/UsersTable";
import { UserFormModal } from "@/components/UserFormModal";
import { QueryState } from "@/components/QueryState";
import { PrimeIcon } from "@/components/PrimeIcon";
import type { DashboardOutletContext } from "@/layouts/dashboardOutletContext";
import {
  useCreateUserMutation,
  useDeleteUserMutation,
  useUsersQuery,
} from "@/hooks/useUsers";
import { useUserStats } from "@/lib/usersExport";
import type { UserFormValues } from "@/schemas/userSchema";

export function UsersPage() {
  const { userSearch, clearUserSearch } =
    useOutletContext<DashboardOutletContext>();
  const [formOpen, setFormOpen] = useState(false);

  const { data, isLoading, isError, error, refetch } =
    useUsersQuery(userSearch);
  const createMutation = useCreateUserMutation();
  const deleteMutation = useDeleteUserMutation();
  const stats = useUserStats(data ?? []);

  async function handleCreate(values: UserFormValues) {
    try {
      await createMutation.mutateAsync(values);
      toast.success("Utilisateur créé (mock API)");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Erreur à la création");
      throw e;
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Utilisateur supprimé");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Suppression impossible");
    }
  }

  function handleReset() {
    clearUserSearch();
    toast.success("Recherche effacée", {
      description: "Tous les utilisateurs sont affichés.",
    });
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFormOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
          >
            <PrimeIcon name="plus" />
            Ajouter
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <PrimeIcon name="refresh" />
            Réinitialiser
          </button>
        </div>

        <QueryState
          isLoading={isLoading}
          isError={isError}
          error={error}
          onRetry={() => refetch()}
          isEmpty={!isLoading && !isError && (data?.length ?? 0) === 0}
          emptyMessage="Aucun utilisateur ne correspond à la recherche."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Résultats (recherche)"
              value={String(stats.total)}
              delta={userSearch.trim() ? "Filtre actif" : "Répertoire complet"}
              positive
              icon="filter"
              tone="indigo"
              deltaVariant="muted"
            />
            <StatCard
              title="Actifs (filtrés)"
              value={String(stats.active)}
              delta="Selon recherche"
              positive
              icon="check-circle"
              tone="emerald"
              deltaVariant="muted"
            />
            <StatCard
              title="Admins (filtrés)"
              value={String(stats.admins)}
              delta="Selon recherche"
              positive
              icon="key"
              tone="amber"
              deltaVariant="muted"
            />
            <StatCard
              title="Inactifs (filtrés)"
              value={String(stats.inactive)}
              delta="Selon recherche"
              icon="ban"
              tone="rose"
              deltaVariant="muted"
            />
          </div>
          <UsersTable
            users={data ?? []}
            onDelete={handleDelete}
            deletePendingId={
              deleteMutation.isPending ? deleteMutation.variables : undefined
            }
          />
        </QueryState>
      </div>

      <UserFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleCreate}
        isPending={createMutation.isPending}
      />
    </>
  );
}
