import { z } from "zod";

export const userFormSchema = z.object({
  name: z.string().min(2, "Nom : au moins 2 caractères"),
  email: z.string().min(1, "Email requis").email("Email invalide"),
  role: z.enum(["admin", "editor", "viewer"]),
  status: z.enum(["active", "inactive"]),
});

export type UserFormValues = z.infer<typeof userFormSchema>;
