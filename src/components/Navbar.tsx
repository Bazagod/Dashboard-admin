import { PrimeIcon } from "./PrimeIcon";
import { useTheme } from "@/context/ThemeContext";
import { toast } from "sonner";

type NavbarProps = {
  onMenuClick: () => void;
  search: string;
  onSearchChange: (v: string) => void;
  showSearch: boolean;
  pageHint: string;
};

export function Navbar({
  onMenuClick,
  search,
  onSearchChange,
  showSearch,
  pageHint,
}: NavbarProps) {
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <div className="flex h-14 items-center gap-3 px-4 sm:h-16 sm:gap-4 lg:px-8">
        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          onClick={onMenuClick}
          aria-label="Ouvrir le menu"
        >
          <PrimeIcon name="bars" className="text-lg" />
        </button>

        {showSearch ? (
          <div className="relative min-w-0 flex-1 sm:max-w-xl lg:max-w-2xl">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
              <PrimeIcon name="search" />
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Rechercher un utilisateur (nom, email, rôle)…"
              className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-sm text-slate-900 shadow-inner placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900 dark:focus:ring-indigo-400/20"
            />
          </div>
        ) : (
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-700 dark:text-slate-300 lg:hidden">
              {pageHint}
            </p>
          </div>
        )}

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggle}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            aria-label={theme === "dark" ? "Mode clair" : "Mode sombre"}
            title={theme === "dark" ? "Mode clair" : "Mode sombre"}
          >
            <PrimeIcon
              name={theme === "dark" ? "sun" : "moon"}
              className="text-lg"
            />
          </button>

          <button
            type="button"
            onClick={() =>
              toast.message("Notifications", {
                description:
                  "3 événements non lus · dernière mise à jour il y a 2 min.",
              })
            }
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            aria-label="Notifications"
          >
            <PrimeIcon name="bell" className="text-lg" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-950" />
          </button>
        </div>
      </div>
    </header>
  );
}
