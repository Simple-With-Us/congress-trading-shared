import { describe, expect, it } from "vitest";
import { ClientFilingSchema } from "./schemas";

const legacyFiling = {
  filedDate: "2026-12-18",
  firstSeenAt: null,
  sourceUrl: null,
};

describe("ClientFiling timeliness", () => {
  it("accepts older payloads without timeliness metadata", () => {
    expect(ClientFilingSchema.parse(legacyFiling)).toEqual(legacyFiling);
  });

  it("preserves the filing status and lag used by trade clients", () => {
    const filing = { ...legacyFiling, stockActStatus: "late", lagDays: 57 };
    expect(ClientFilingSchema.parse(filing)).toEqual(filing);
  });

  it("accepts explicit nulls and rejects an unknown status", () => {
    const unknown = { ...legacyFiling, stockActStatus: null, lagDays: null };
    expect(ClientFilingSchema.parse(unknown)).toEqual(unknown);
    expect(ClientFilingSchema.safeParse({ ...legacyFiling, stockActStatus: "unknown" }).success).toBe(false);
  });
});
