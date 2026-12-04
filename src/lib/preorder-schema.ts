import { z } from "zod";

export const preorderSchema = z.object({
  firstName: z.string().trim().min(1, "Indiquez votre prénom").max(80, "Prénom trop long"),
  email: z.email("Adresse email invalide").trim().max(255, "Email trop long"),
});
