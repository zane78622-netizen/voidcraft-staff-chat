<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Homepage is a single landing page in src/routes/index.tsx; particles live in src/components/void/Particles.tsx (canvas, respects reduced motion). Why: one scrolling info page ending in the panel section.
- Ranks live in public.ranks + public.user_roles (one rank per user); set_member_rank enforces lower-rank management except for accounts in protected public.site_owners. Why: the owner exception must be validated in the database, never inferred from a username or browser storage.
- Owner identity is bound to an existing account in public.site_owners; grant_initial_founder and set_member_rank use this identity rather than editable usernames. Why: copying or changing a Minecraft name must never grant ownership or bypass its protection.
- Account-management server functions verify site_owners through the authenticated caller client before loading the admin client; the panel uses the same protected ownership for visibility. Why: a Developer rank alone must not expose account data or password changes.
- Sign-up stores the Minecraft username in auth metadata; a trigger creates public.profiles. Why: one source for usernames.
- Section colors (BoxPvP, Survival Earth) live in public.site_colors as palette names, changed only via the set_site_color RPC (Founder, '*'); UI maps names with colorVar() in src/lib/void/ranks.ts. Why: editable from the panel without code changes.
- Rules (regulament) live as static data in src/data/regulament.ts, shown at /regulament and /regulament/$categorie. Why: content edits without database changes.
- Ticket conversations live in public.ticket_messages; owner and staff with the "tickets" permission can write while the ticket is not Closed (RLS). The chat (src/components/void/TicketChat.tsx) polls every 4s. Why: staff and players talk inside every ticket category (applications, complaints, unban).
- Ticket category options and body composition live in src/lib/void/tickets.ts; preserve the selected section in the ticket body. Why: one tested submission path for support tickets and applications without changing existing records.
