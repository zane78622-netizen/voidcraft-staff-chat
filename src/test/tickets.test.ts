import { describe, expect, it } from "vitest";
import { SUPPORT_CATEGORIES, TICKET_SECTIONS, composeTicketBody, emptyTicketExtra } from "@/lib/void/tickets";

describe("ticket categories and sections", () => {
  it("offers the four requested support categories", () => {
    expect(SUPPORT_CATEGORIES).toEqual(["General", "Bugs", "Payment", "Panel", "Alte probleme"]);
  });
  it("offers both server sections", () => {
    expect(TICKET_SECTIONS).toEqual(["S-Earth", "BoxPvP"]);
  });
  for (const category of ["General", "Bugs", "Payment", "Panel", "Alte probleme", "Staff apply", "Media apply", "PCC apply", "Complaint", "Unban"]) {
    it(`preserves the chosen section and message for ${category}`, () => {
      for (const section of ["S-Earth", "BoxPvP"]) {
        const result = composeTicketBody(category, { ...emptyTicketExtra, section }, "Problema mea");
        expect(result.split("\n")[0]).toBe(`Secțiune: ${section}`);
        expect(result.endsWith("\n\nProblema mea")).toBe(true);
      }
    });
  }
});