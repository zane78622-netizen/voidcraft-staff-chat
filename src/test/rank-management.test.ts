import { expect, it } from "vitest";
import { canGrantRank, canManageMember } from "@/lib/void/rank-management";

it("allows the owner to grant any rank, including equal and higher ranks", () => {
  expect(canGrantRank(true, 66, 66)).toBe(true);
  expect(canGrantRank(true, 100, 66)).toBe(true);
});
it("allows the owner to manage another member of equal or higher rank", () => {
  expect(canManageMember(true, true, false, 66, 66)).toBe(true);
  expect(canManageMember(true, true, false, 100, 66)).toBe(true);
});
it("does not give ordinary staff the owner's exception", () => {
  expect(canGrantRank(false, 66, 66)).toBe(false);
  expect(canManageMember(false, true, false, 66, 66)).toBe(false);
  expect(canManageMember(false, false, false, 0, 66)).toBe(false);
  expect(canGrantRank(false, 65, 66)).toBe(true);
});
it("does not let the owner change their own rank", () => {
  expect(canManageMember(true, true, true, 66, 66)).toBe(false);
});