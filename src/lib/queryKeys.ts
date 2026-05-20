export const queryKeys = {
  users: {
    all: ["users"] as const,
    list: (search: string) => ["users", "list", search] as const,
  },
  reports: {
    all: ["reports"] as const,
  },
} as const;
