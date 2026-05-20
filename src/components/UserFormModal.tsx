import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userFormSchema, type UserFormValues } from "@/schemas/userSchema";
import { PrimeIcon } from "./PrimeIcon";

type UserFormModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: UserFormValues) => Promise<void>;
  isPending: boolean;
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-900";

export function UserFormModal({
  open,
  onClose,
  onSubmit,
  isPending,
}: UserFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "viewer",
      status: "active",
    },
  });

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/60 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-form-title"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Fermer"
        onClick={onClose}
      />
      <form
        onSubmit={handleSubmit(async (values) => {
          await onSubmit(values);
          reset();
          onClose();
        })}
        className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="user-form-title"
            className="text-lg font-semibold text-slate-900 dark:text-white"
          >
            Nouvel utilisateur
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <PrimeIcon name="times" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label
              htmlFor="user-name"
              className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Nom
            </label>
            <input
              id="user-name"
              className={inputClass}
              {...register("name")}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.name.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="user-email"
              className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Email
            </label>
            <input
              id="user-email"
              type="email"
              className={inputClass}
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="user-role"
                className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Rôle
              </label>
              <select
                id="user-role"
                className={inputClass}
                {...register("role")}
              >
                <option value="admin">Admin</option>
                <option value="editor">Éditeur</option>
                <option value="viewer">Lecteur</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="user-status"
                className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                Statut
              </label>
              <select
                id="user-status"
                className={inputClass}
                {...register("status")}
              >
                <option value="active">Actif</option>
                <option value="inactive">Inactif</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {isPending ? (
              <PrimeIcon name="spinner" className="pi-spin" />
            ) : (
              <PrimeIcon name="plus" />
            )}
            Créer
          </button>
        </div>
      </form>
    </div>
  );
}
