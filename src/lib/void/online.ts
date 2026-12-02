import { useQuery } from "@tanstack/react-query";

export const SERVER_IP = "voidcraft.top";

/** Exact live player count from api.mcstatus.io (fresher cache than mcsrvstat); "Offline" when the server is down. */
export function useOnline() {
  const { data } = useQuery({
    queryKey: ["online", SERVER_IP],
    queryFn: async () => {
      const r = await fetch(`https://api.mcstatus.io/v2/status/java/${SERVER_IP}`);
      const j = (await r.json()) as { online?: boolean; players?: { online?: number } };
      return j.online ? String(j.players?.online ?? 0) : "Offline";
    },
    refetchInterval: 30_000,
  });
  return data ?? "…";
}
