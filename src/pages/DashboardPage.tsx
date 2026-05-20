import { StatCard } from "@/components/StatCard";
import { DashboardCharts } from "@/components/DashboardCharts";
import { useUsersQuery } from "@/hooks/useUsers";
import { useUserStats } from "@/lib/usersExport";
import { QueryState } from "@/components/QueryState";

export function DashboardPage() {
  const { data, isLoading, isError, error, refetch } = useUsersQuery("");
  const stats = useUserStats(data ?? []);

  return (
    <QueryState
      isLoading={isLoading}
      isError={isError}
      error={error}
      onRetry={() => refetch()}
    >
      <div className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Utilisateurs"
            value={String(stats.total)}
            delta="+12,4 % vs mois dernier"
            icon="users"
            tone="indigo"
          />
          <StatCard
            title="Comptes actifs"
            value={String(stats.active)}
            delta="+4,1 % vs mois dernier"
            icon="check-circle"
            tone="emerald"
          />
          <StatCard
            title="Administrateurs"
            value={String(stats.admins)}
            delta="Stable"
            positive
            icon="key"
            tone="amber"
          />
          <StatCard
            title="Inactifs"
            value={String(stats.inactive)}
            delta="-2,0 % vs mois dernier"
            positive={false}
            icon="ban"
            tone="rose"
          />
        </div>
        <DashboardCharts />
      </div>
    </QueryState>
  );
}
