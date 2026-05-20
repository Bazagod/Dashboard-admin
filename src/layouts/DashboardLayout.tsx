import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { Navbar } from "@/components/Navbar";
import { paths } from "@/routes/paths";
import type { DashboardOutletContext } from "./dashboardOutletContext";

const pageMeta: Record<string, { heading: string; sub: string }> = {
  [paths.dashboard]: {
    heading: "Tableau de bord",
    sub: "Vue d’ensemble : indicateurs et activité.",
  },
  [paths.users]: {
    heading: "Utilisateurs",
    sub: "Liste complète des utilisateurs (filtrable et paginée).",
  },
  [paths.reports]: {
    heading: "Rapports",
    sub: "Analyse détaillée des données avec graphiques et export CSV.",
  },
  [paths.settings]: {
    heading: "Paramètres",
    sub: "Configuration de l’application, gestion des rôles et préférences.",
  },
};

export function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [userSearch, setUserSearch] = useState("");
  const { pathname } = useLocation();
  const showSearch = pathname === paths.users;
  const meta = pageMeta[pathname] ?? pageMeta[paths.dashboard];

  useEffect(() => {
    if (pathname !== paths.users) {
      setUserSearch("");
    }
  }, [pathname]);

  const outletContext: DashboardOutletContext = {
    userSearch,
    setUserSearch,
    clearUserSearch: () => setUserSearch(""),
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="flex min-h-screen items-stretch lg:items-start">
        <Sidebar
          open={mobileOpen}
          collapsed={collapsed}
          onClose={() => setMobileOpen(false)}
          onToggleCollapse={() => setCollapsed((c) => !c)}
        />

        <div className="flex min-h-screen min-w-0 flex-1 flex-col lg:min-h-screen">
          <Navbar
            onMenuClick={() => setMobileOpen(true)}
            search={userSearch}
            onSearchChange={setUserSearch}
            showSearch={showSearch}
            pageHint={meta.heading}
          />

          <main className="flex-1 space-y-8 px-4 py-6 sm:px-6 lg:px-8">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {meta.heading}
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {meta.sub}
              </p>
            </div>
            <Outlet context={outletContext} />
          </main>
        </div>
      </div>
    </div>
  );
}
