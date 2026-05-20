export type ReportRow = {
  id: string;
  title: string;
  period: string;
  revenue: number;
  growthPct: number;
  status: "ready" | "draft";
};

export const mockReports: ReportRow[] = [
  {
    id: "R-001",
    title: "Revenus Q1",
    period: "Jan–Mar 2026",
    revenue: 128_400,
    growthPct: 8.2,
    status: "ready",
  },
  {
    id: "R-002",
    title: "Abonnements SaaS",
    period: "Fév 2026",
    revenue: 62_100,
    growthPct: 3.1,
    status: "ready",
  },
  {
    id: "R-003",
    title: "Export Europe",
    period: "Mai 2026",
    revenue: 41_250,
    growthPct: -1.4,
    status: "draft",
  },
  {
    id: "R-004",
    title: "Campagne email",
    period: "Avr 2026",
    revenue: 9_800,
    growthPct: 22.0,
    status: "ready",
  },
  {
    id: "R-005",
    title: "Support & succès",
    period: "T1 2026",
    revenue: 15_200,
    growthPct: 0.7,
    status: "draft",
  },
];
