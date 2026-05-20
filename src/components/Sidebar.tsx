import { NavLink, useNavigate } from "react-router-dom";
import { PrimeIcon } from "./PrimeIcon";
import { useAuth } from "@/context/AuthContext";
import { paths } from "@/routes/paths";
import { toast } from "sonner";

const nav = [
  { label: "Tableau de bord", icon: "home", to: paths.dashboard },
  { label: "Utilisateurs", icon: "users", to: paths.users },
  { label: "Rapports", icon: "chart-bar", to: paths.reports },
  { label: "Paramètres", icon: "cog", to: paths.settings },
] as const;

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

type SidebarProps = {
  open: boolean;
  collapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
};

export function Sidebar({
  open,
  collapsed,
  onClose,
  onToggleCollapse,
}: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.message("Déconnecté");
    if (window.innerWidth < 1024) onClose();
    navigate(paths.login, { replace: true });
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-[2px] transition-opacity lg:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
        onClick={onClose}
      />

      <aside
        className={`fixed left-0 top-0 z-50 flex h-svh max-h-svh min-h-0 shrink-0 flex-col overflow-hidden border-r border-slate-200 bg-white transition-[transform,width] duration-200 ease-out dark:border-slate-800 dark:bg-slate-950 lg:sticky lg:top-0 lg:z-30 lg:self-start ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${collapsed ? "lg:w-[4.5rem]" : "w-[min(18rem,85vw)] lg:w-64"}`}
      >
        <div className="flex h-16 shrink-0 items-center gap-2 border-b border-slate-200 px-3 dark:border-slate-800">
          <NavLink
            to={paths.dashboard}
            onClick={() => {
              if (window.innerWidth < 1024) onClose();
            }}
            className="flex min-w-0 flex-1 items-center gap-3 rounded-lg transition hover:bg-slate-50 dark:hover:bg-slate-900"
            title="Accueil — /dashboard"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white ring-1 ring-indigo-600/20 dark:ring-indigo-500/30">
              <PrimeIcon name="th-large" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold tracking-tight text-slate-900 dark:text-white">
                  Admin Dashboard
                </p>
              </div>
            )}
          </NavLink>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-md border border-transparent text-slate-500 transition hover:border-slate-200 hover:bg-slate-100 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:bg-slate-900 lg:inline-flex"
            title={collapsed ? "Agrandir le menu" : "Réduire le menu"}
          >
            <PrimeIcon
              name={collapsed ? "angle-right" : "angle-left"}
              className="text-sm"
            />
          </button>
        </div>

        <nav
          className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto overflow-x-hidden p-2.5"
          aria-label="Navigation principale"
        >
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => {
                if (window.innerWidth < 1024) onClose();
              }}
              className={({ isActive }) =>
                `group relative flex w-full items-center gap-3 rounded-lg py-2.5 pr-3 text-left text-sm font-medium transition-colors ${
                  collapsed ? "justify-center px-0" : "pl-3"
                } ${
                  isActive
                    ? "bg-indigo-50 text-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-100"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      className="absolute bottom-2 left-0 top-2 w-0.5 rounded-full bg-indigo-600 dark:bg-indigo-400"
                      aria-hidden
                    />
                  )}
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${
                      isActive
                        ? "bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-400"
                        : "bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400"
                    }`}
                  >
                    <PrimeIcon name={item.icon} className="text-base" />
                  </span>
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto shrink-0 border-t border-slate-200 p-2.5 dark:border-slate-800">
          <div
            className={`rounded-lg border border-slate-200/90 bg-slate-50/90 dark:border-slate-800 dark:bg-slate-900/50 ${
              collapsed ? "p-2" : "p-3"
            }`}
          >
            <div
              className={`flex items-center gap-3 ${collapsed ? "flex-col" : ""}`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white ring-2 ring-white dark:ring-slate-950">
                {user ? initials(user.name) : "?"}
              </div>
              {!collapsed && user && (
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {user.name}
                  </p>
                  <p
                    className="truncate text-xs text-slate-500 dark:text-slate-400"
                    title={user.email}
                  >
                    {user.email}
                  </p>
                </div>
              )}
            </div>

            {collapsed ? (
              <button
                type="button"
                onClick={handleLogout}
                className="mt-2 flex w-full items-center justify-center rounded-md p-2 text-slate-600 transition hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800"
                title="Déconnexion"
              >
                <PrimeIcon name="sign-out" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-rose-900/50 dark:hover:bg-rose-950/30 dark:hover:text-rose-300"
              >
                <PrimeIcon name="sign-out" className="text-base" />
                Déconnexion
              </button>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
