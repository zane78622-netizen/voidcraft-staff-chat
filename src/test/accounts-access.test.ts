import { expect, it } from "vitest";
import { assertAccountOwner } from "@/lib/void/accounts-access";

it("allows the protected owner to manage accounts", () => {
  expect(() => assertAccountOwner(true)).not.toThrow();
});
it("denies account management without protected ownership even for Developer", () => {
  expect(() => assertAccountOwner(false)).toThrow("Doar GrandPaKai are acces la conturi.");
});