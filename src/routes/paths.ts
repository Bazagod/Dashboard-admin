export const paths = {
  login: "/login",
  dashboard: "/dashboard",
  users: "/users",
  reports: "/reports",
  settings: "/settings",
} as const;

export type AppRoutePath =
  | typeof paths.dashboard
  | typeof paths.users
  | typeof paths.reports
  | typeof paths.settings;
