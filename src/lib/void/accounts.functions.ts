import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { assertAccountOwner } from "@/lib/void/accounts-access";

/** Verify protected ownership as the caller before loading privileged credentials. */
async function ownerAdmin(supabase: SupabaseClient<Database>, userId: string) {
  const { data, error } = await supabase.from("site_owners").select("user_id").eq("user_id", userId).maybeSingle();
  if (error) throw new Error("Accesul la conturi nu a putut fi verificat.");
  assertAccountOwner(data?.user_id === userId);
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

export const listAccounts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const admin = await ownerAdmin(context.supabase, context.userId);
    const { data, error } = await admin.auth.admin.listUsers({ perPage: 1000 });
    if (error) throw new Error("Conturile nu au putut fi încărcate.");
    return data.users.map((u) => ({ id: u.id, email: u.email ?? "", createdAt: u.created_at }));
  });

export const setAccountPassword = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ userId: z.string().uuid(), password: z.string().min(8).max(72) }).parse(d))
  .handler(async ({ data, context }) => {
    const admin = await ownerAdmin(context.supabase, context.userId);
    const { error } = await admin.auth.admin.updateUserById(data.userId, { password: data.password });
    if (error) throw new Error("Parola nu a putut fi schimbată.");
    return { ok: true };
  });
