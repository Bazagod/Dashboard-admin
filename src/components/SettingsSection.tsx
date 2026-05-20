import { useState } from "react";
import { toast } from "sonner";
import { PrimeIcon } from "./PrimeIcon";

export function SettingsSection() {
  const [lang, setLang] = useState("fr");
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  return (
    <section className="space-y-6" aria-label="Paramètres">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
            <PrimeIcon
              name="globe"
              className="text-indigo-600 dark:text-indigo-400"
            />
            Régionalisation
          </h3>
          <label
            className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            htmlFor="set-lang"
          >
            Langue d’affichage
          </label>
          <select
            id="set-lang"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="fr">Français</option>
            <option value="en">English</option>
          </select>
          <button
            type="button"
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            onClick={() => toast.success("Préférences appliquées (simulation)")}
          >
            <PrimeIcon name="save" />
            Enregistrer
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
            <PrimeIcon
              name="bell"
              className="text-indigo-600 dark:text-indigo-400"
            />
            Notifications
          </h3>
          <label className="flex cursor-pointer items-center justify-between gap-3 border-b border-slate-100 py-3 dark:border-slate-800">
            <span className="text-sm text-slate-700 dark:text-slate-300">
              Alertes par email
            </span>
            <input
              type="checkbox"
              checked={notifyEmail}
              onChange={(e) => setNotifyEmail(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-3 py-3">
            <span className="text-sm text-slate-700 dark:text-slate-300">
              Résumé hebdomadaire
            </span>
            <input
              type="checkbox"
              checked={weeklyDigest}
              onChange={(e) => setWeeklyDigest(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
          </label>
        </div>
      </div>
    </section>
  );
}
