import { generateMockUsers } from "@/data/mockUsers";
import type { User, UserRole } from "@/types/user";
import { mockDelay } from "./mockDelay";

const STORAGE_KEY = "admin-dashboard-mock-users";

function normalize(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function readStore(): User[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as User[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    /* ignore */
  }
  const seed = generateMockUsers(48);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  return seed;
}

function writeStore(users: User[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export type CreateUserInput = {
  name: string;
  email: string;
  role: UserRole;
  status: User["status"];
};


export async function fetchUsers(search = ""): Promise<User[]> {
  await mockDelay(450);
  const q = normalize(search.trim());
  const all = readStore();
  if (!q) return all;
  return all.filter((u) => {
    const blob = normalize(`${u.name} ${u.email} ${u.role} ${u.id}`);
    return blob.includes(q);
  });
}


export async function createUser(input: CreateUserInput): Promise<User> {
  await mockDelay(550);
  const all = readStore();
  const emailTaken = all.some((u) => u.email.toLowerCase() === input.email.toLowerCase());
  if (emailTaken) {
    throw new Error("Cet email est déjà utilisé.");
  }
  const nextNum = all.length + 1;
  const id = `U-${String(nextNum).padStart(4, "0")}`;
  const today = new Date().toISOString().slice(0, 10);
  const user: User = {
    id,
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    role: input.role,
    status: input.status,
    joined: today,
    avatarSeed: String(hashString(input.name + id)),
  };
  writeStore([user, ...all]);
  return user;
}


export async function deleteUser(id: string): Promise<void> {
  await mockDelay(400);
  const all = readStore();
  const next = all.filter((u) => u.id !== id);
  if (next.length === all.length) {
    throw new Error("Utilisateur introuvable.");
  }
  writeStore(next);
}


export async function resetMockUsers(): Promise<User[]> {
  await mockDelay(300);
  const seed = generateMockUsers(48);
  writeStore(seed);
  return seed;
}
