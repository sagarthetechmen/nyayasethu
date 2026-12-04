import { describe, expect, it } from "vitest";
import { buildFreeLawyerRequest } from "./freeLawyerRequest";

describe("buildFreeLawyerRequest", () => {
  it("creates a lawyer request without a payment", () => {
    const request = buildFreeLawyerRequest("user-123", {
      phone: "+91 9876543210",
      preferred_time: "Weekday evenings",
      case_summary: "A rental deposit dispute",
    });

    expect(request.user_id).toBe("user-123");
    expect(request.payment_id).toBeNull();
    expect(request.status).toBe("pending");
  });
});