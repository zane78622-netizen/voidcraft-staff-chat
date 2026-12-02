export function assertAccountOwner(isOwner: boolean) {
  if (!isOwner) throw new Error("Doar GrandPaKai are acces la conturi.");
}