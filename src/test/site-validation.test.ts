import { describe, expect, it } from "vitest";

import { indianMobileSchema } from "@/data/site";

describe("Indian mobile number validation", () => {
  it("accepts a valid 10-digit Indian mobile number", () => {
    expect(indianMobileSchema.safeParse("9876543210").success).toBe(true);
  });

  it("rejects numbers that are not valid 10-digit Indian mobile numbers", () => {
    expect(indianMobileSchema.safeParse("987654321").success).toBe(false);
    expect(indianMobileSchema.safeParse("1234567890").success).toBe(false);
    expect(indianMobileSchema.safeParse("98765432100").success).toBe(false);
  });
});