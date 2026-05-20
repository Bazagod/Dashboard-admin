import type { User } from "@/types/user";

const first = [
  "Sophie",
  "Lucas",
  "Emma",
  "Thomas",
  "Léa",
  "Hugo",
  "Chloé",
  "Nathan",
  "Camille",
  "Antoine",
  "Julie",
  "Maxime",
  "Sarah",
  "Alexandre",
  "Manon",
];
const last = [
  "Bernard",
  "Dupont",
  "Martin",
  "Lefebvre",
  "Moreau",
  "Garcia",
  "Roux",
  "Vincent",
  "Fournier",
  "Mercier",
  "Blanc",
  "Guérin",
  "Boyer",
  "Girard",
  "Henry",
];

const roles = ["admin", "editor", "viewer"] as const;

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++)
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function generateMockUsers(count = 48): User[] {
  const users: User[] = [];
  for (let i = 1; i <= count; i++) {
    const fi = first[(i * 7) % first.length];
    const la = last[(i * 11) % last.length];
    const name = `${fi} ${la}`;
    const email = `user${i}@example.com`;
    const role = roles[i % 3];
    const status = i % 7 === 0 ? "inactive" : "active";
    const day = String((i % 28) + 1).padStart(2, "0");
    const month = String((i % 12) + 1).padStart(2, "0");
    const year = 2023 + (i % 3);
    users.push({
      id: `U-${String(i).padStart(4, "0")}`,
      name,
      email,
      role,
      status,
      joined: `${year}-${month}-${day}`,
      avatarSeed: String(hashString(name + i)),
    });
  }
  return users;
}

export const allMockUsers = generateMockUsers(48);
