import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { loginSchema, type LoginFormValues } from "@/schemas/authSchema";
import { paths } from "@/routes/paths";
import { PrimeIcon } from "./PrimeIcon";
import { toast } from "sonner";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-900";

export function LoginPage() {
  const { login } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const from =
    (location.state as { from?: string } | null)?.from ?? paths.dashboard;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "admin@exemple.com", password: "demo" },
  });

  async function onSubmit(values: LoginFormValues) {
    const ok = await login(values.email, values.password);
    if (!ok) {
      toast.error("Connexion impossible", {
        description: "Email valide (avec @) et mot de passe requis.",
      });
      return;
    }
    toast.success("Bienvenue");
    navigate(from, { replace: true });
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4 py-10 dark:bg-slate-950">
      <button
        type="button"
        onClick={toggle}
        className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        aria-label={theme === "dark" ? "Mode clair" : "Mode sombre"}
      >
        <PrimeIcon
          name={theme === "dark" ? "sun" : "moon"}
          className="text-lg"
        />
      </button>

      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md">
            <PrimeIcon name="th-large" className="text-2xl" />
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Admin Dashboard
          </h1>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
          noValidate
        >
          <div>
            <label
              htmlFor="auth-email"
              className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="username"
              className={inputClass}
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.email.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="auth-password"
              className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Mot de passe
            </label>
            <input
              id="auth-password"
              type="password"
              autoComplete="current-password"
              className={inputClass}
              {...register("password")}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-rose-600">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <PrimeIcon name="spinner" className="pi-spin text-base" />
                Connexion…
              </>
            ) : (
              <>
                <PrimeIcon name="sign-in" />
                Se connecter
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
