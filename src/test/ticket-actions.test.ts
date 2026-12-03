import { describe, expect, it } from "vitest";
import { ACTION_STATUS, isFinalStatus, ticketActions } from "@/lib/void/tickets";

const ticket = {
  id: "ticket-1",
  owner_id: "player-1",
  category: "General",
  status: "Open",
  claimed_by: null as string | null,
};

describe("acțiunile din conversația unui tichet", () => {
  it("oferă staffului Revendică, Închide și Transferă la tichete", () => {
    expect(ticketActions(ticket, "staff-1", true)).toEqual(["claim", "close", "transfer"]);
  });

  it("oferă staffului Revendică, Închide și Transferă la reclamații", () => {
    expect(ticketActions({ ...ticket, category: "Complaint" }, "staff-1", true)).toEqual(["claim", "close", "transfer"]);
  });

  it("nu mai afișează Revendică pentru membrul care a revendicat deja", () => {
    expect(ticketActions({ ...ticket, claimed_by: "staff-1" }, "staff-1", true)).toEqual(["close", "transfer"]);
  });

  it("oferă Acceptat, Acceptat în teste și Refuzat la Staff apply", () => {
    expect(ticketActions({ ...ticket, category: "Staff apply" }, "staff-1", true)).toEqual(["accept", "testing", "reject"]);
  });

  it("salvează exact stările Acceptat, Acceptat în teste și Refuzat", () => {
    expect(ACTION_STATUS.accept).toBe("Accepted");
    expect(ACTION_STATUS.testing).toBe("Testing");
    expect(ACTION_STATUS.reject).toBe("Rejected");
  });

  it("permite jucătorului să retragă doar propria reclamație", () => {
    expect(ticketActions({ ...ticket, category: "Complaint" }, "player-1", false)).toEqual(["withdraw"]);
    expect(ticketActions({ ...ticket, category: "Complaint" }, "player-2", false)).toEqual([]);
    expect(ticketActions(ticket, "player-1", false)).toEqual([]);
  });

  it("nu permite nicio acțiune după închidere, decizie sau retragere", () => {
    for (const status of ["Closed", "Accepted", "Testing", "Rejected", "Withdrawn"]) {
      expect(isFinalStatus(status)).toBe(true);
      expect(ticketActions({ ...ticket, category: "Complaint", status }, "staff-1", true)).toEqual([]);
      expect(ticketActions({ ...ticket, category: "Complaint", status }, "player-1", false)).toEqual([]);
    }
  });

  it("nu adaugă decizii de Staff apply la Media apply sau PCC apply", () => {
    expect(ticketActions({ ...ticket, category: "Media apply" }, "staff-1", true)).toEqual([]);
    expect(ticketActions({ ...ticket, category: "PCC apply" }, "staff-1", true)).toEqual([]);
  });
});
