import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { preorderSchema } from "./preorder-schema";

export type PreorderResult = { ok: true } | { ok: false; message: string };

export const submitPreorder = createServerFn({ method: "POST" })
  .validator(preorderSchema)
  .handler(async ({ data }): Promise<PreorderResult> => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (url === undefined || key === undefined) {
      return { ok: false, message: "Service indisponible. Réessayez plus tard." };
    }
    const supabase = createClient(url, key, { auth: { persistSession: false } });
    const { error } = await supabase
      .from("preorder_signups")
      .insert({ first_name: data.firstName, email: data.email.toLowerCase() });
    if (error !== null && error.code !== "23505") {
      return { ok: false, message: "Une erreur est survenue. Réessayez dans un instant." };
    }
    return { ok: true };
  });
