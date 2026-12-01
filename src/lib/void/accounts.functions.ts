import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/** Only the Developer rank may manage accounts (GrandpaKai is always Developer). */
async function assertDeveloper(userId: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin.from("user_roles").select("ranks(system_key)").eq("user_id", userId).maybeSingle();
  const key = (data?.ranks as { system_key: string | null } | null)?.system_key;
  if (key !== "developer") throw new Error("Doar Developer-ul are acces la conturi.");
  return supabaseAdmin;
}

export const listAccounts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const admin = await assertDeveloper(context.userId);
    const { data, error } = await admin.auth.admin.listUsers({ perPage: 1000 });
    if (error) throw new Error("Conturile nu au putut fi încărcate.");
    return data.users.map((u) => ({ id: u.id, email: u.email ?? "", createdAt: u.created_at }));
  });

export const setAccountPassword = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ userId: z.string().uuid(), password: z.string().min(8).max(72) }).parse(d))
  .handler(async ({ data, context }) => {
    const admin = await assertDeveloper(context.userId);
    const { error } = await admin.auth.admin.updateUserById(data.userId, { password: data.password });
    if (error) throw new Error("Parola nu a putut fi schimbată.");
    return { ok: true };
  });
