// Feature: Queue Estimator - owner 2411193
// Tests estimated waiting time calculations.

import { describe, it, expect } from "vitest";
import { calculateEstimatedWait } from "../features/queue-estimator/queueCalculation.js";

describe("calculateEstimatedWait", () => {
  it("returns 12 minutes when there are no existing orders", () => {
    expect(calculateEstimatedWait([])).toBe(12);
  });

  it("includes the current order in the estimated waiting time", () => {
    expect(calculateEstimatedWait([{}])).toBe(24);
  });

  it("calculates waiting time for multiple existing orders", () => {
    expect(calculateEstimatedWait([{}, {}, {}])).toBe(48);
  });

  it("uses the shop's custom preparation time", () => {
    expect(calculateEstimatedWait([], 15)).toBe(15);
    expect(calculateEstimatedWait([{}], 15)).toBe(30);
  });

  it("uses 12 minutes when preparation time is invalid", () => {
    expect(calculateEstimatedWait([], 0)).toBe(12);
    expect(calculateEstimatedWait([], -5)).toBe(12);
  });
});
