import { useMemo } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { User } from "@/types/user";
import { toast } from "sonner";

function roleLabel(role: User["role"]): string {
  switch (role) {
    case "admin":
      return "Admin";
    case "editor":
      return "Éditeur";
    case "viewer":
      return "Lecteur";
    default:
      return role;
  }
}

function statusLabel(s: User["status"]): string {
  return s === "active" ? "Actif" : "Inactif";
}

export function exportUsersPdf(users: User[]) {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  doc.setFontSize(16);
  doc.text("Export utilisateurs — Admin Pro", 14, 18);
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Généré le ${new Date().toLocaleString("fr-FR")}`, 14, 26);

  const head = [["ID", "Nom", "E-mail", "Rôle", "Statut", "Inscription"]];
  const body = users.map((u) => [
    u.id,
    u.name,
    u.email,
    roleLabel(u.role),
    statusLabel(u.status),
    u.joined,
  ]);

  autoTable(doc, {
    head,
    body,
    startY: 32,
    styles: { fontSize: 9, cellPadding: 3 },
    headStyles: { fillColor: [79, 70, 229], textColor: 255 },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    margin: { left: 14, right: 14 },
  });

  doc.save(`utilisateurs-admin-${Date.now()}.pdf`);
  toast.success("PDF exporté", {
    description: `${users.length} ligne(s) incluses.`,
  });
}

export function useUserStats(users: User[]) {
  return useMemo(() => {
    const total = users.length;
    const active = users.filter((u) => u.status === "active").length;
    const admins = users.filter((u) => u.role === "admin").length;
    return { total, active, admins, inactive: total - active };
  }, [users]);
}
