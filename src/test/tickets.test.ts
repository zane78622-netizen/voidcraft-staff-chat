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
import { ticketActions } from "@/lib/void/tickets";
describe("ticket action buttons", () => {
  const me = "me", other = "other";
  it("staff can claim, close and transfer a ticket", () => {
    expect(ticketActions({ owner_id: other, category: "General", status: "Open" }, me, true)).toEqual(["claim", "close", "transfer"]);
  });
  it("staff can claim, close and transfer a complaint", () => {
    expect(ticketActions({ owner_id: other, category: "Complaint", status: "Open" }, me, true)).toEqual(["claim", "close", "transfer"]);
  });
  it("staff who already claimed it is not offered claim again", () => {
    expect(ticketActions({ owner_id: other, category: "General", status: "In progress", claimed_by: me }, me, true)).toEqual(["close", "transfer"]);
  });
  it("staff applications get Acceptat, Acceptat în teste and Refuzat", () => {
    expect(ticketActions({ owner_id: other, category: "Staff apply", status: "Open" }, me, true)).toEqual(["accept", "testing", "reject"]);
  });
  it("only the complaint's author can withdraw it", () => {
    expect(ticketActions({ owner_id: me, category: "Complaint", status: "Open" }, me, false)).toEqual(["withdraw"]);
    expect(ticketActions({ owner_id: other, category: "Complaint", status: "Open" }, me, false)).toEqual([]);
    expect(ticketActions({ owner_id: me, category: "General", status: "Open" }, me, false)).toEqual([]);
  });
  it("no buttons once finished", () => {
    for (const status of ["Closed", "Accepted", "Testing", "Rejected", "Withdrawn"])
      expect(ticketActions({ owner_id: me, category: "Complaint", status }, me, true)).toEqual([]);
  });
});
