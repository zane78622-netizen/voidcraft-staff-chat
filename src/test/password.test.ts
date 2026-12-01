import { describe, it, expect } from "vitest";
import { passwordChangeError } from "@/lib/void/password";

describe("passwordChangeError", () => {
  it("rejects new passwords that do not match", () => {
    expect(passwordChangeError("oldpass12", "newpass12", "newpass13")).toBe("Cele două parole noi nu sunt identice.");
  });
  it("accepts matching new passwords", () => {
    expect(passwordChangeError("oldpass12", "newpass12", "newpass12")).toBeNull();
  });
  it("requires the old password", () => {
    expect(passwordChangeError("", "newpass12", "newpass12")).not.toBeNull();
  });
});
