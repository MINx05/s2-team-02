import { describe, it, expect } from "vitest";
import {
  parseTime,
  getCurrentMinutes,
  isWithinHours,
  effectiveOpen,
  isSoldOut,
  validateHours,
} from "../features/opening-hours-and-sold-out/hours-utils.js";

describe("opening-hours-and-sold-out utils", () => {
  describe("parseTime", () => {
    it("parses valid time strings into minutes", () => {
      expect(parseTime("08:30")).toBe(8 * 60 + 30);
      expect(parseTime("00:00")).toBe(0);
      expect(parseTime("23:59")).toBe(23 * 60 + 59);
    });

    it("returns null for invalid time strings", () => {
      expect(parseTime("25:00")).toBeNull();
      expect(parseTime("08:60")).toBeNull();
      expect(parseTime("invalid")).toBeNull();
      expect(parseTime(null)).toBeNull();
    });
  });

  describe("isWithinHours", () => {
    it("returns true when current time is within normal opening hours", () => {
      const vendor = { openTime: "08:00", closeTime: "22:00" };
      // 12:00 PM
      const midday = new Date(2026, 0, 1, 12, 0);
      expect(isWithinHours(vendor, midday)).toBe(true);
    });

    it("returns false when current time is outside normal opening hours", () => {
      const vendor = { openTime: "08:00", closeTime: "22:00" };
      // 06:00 AM
      const earlyMorning = new Date(2026, 0, 1, 6, 0);
      expect(isWithinHours(vendor, earlyMorning)).toBe(false);
    });

    it("handles overnight hours correctly", () => {
      const vendor = { openTime: "22:00", closeTime: "04:00" };
      // 23:30 (11:30 PM)
      const lateNight = new Date(2026, 0, 1, 23, 30);
      expect(isWithinHours(vendor, lateNight)).toBe(true);

      // 02:00 AM
      const weeHours = new Date(2026, 0, 1, 2, 0);
      expect(isWithinHours(vendor, weeHours)).toBe(true);

      // 12:00 PM (noon)
      const noon = new Date(2026, 0, 1, 12, 0);
      expect(isWithinHours(vendor, noon)).toBe(false);
    });

    it("falls back to vendor.isOpen when structured hours are missing", () => {
      const vendorOpen = { isOpen: true };
      const vendorClosed = { isOpen: false };
      const now = new Date(2026, 0, 1, 12, 0);

      expect(isWithinHours(vendorOpen, now)).toBe(true);
      expect(isWithinHours(vendorClosed, now)).toBe(false);
    });
  });

  describe("effectiveOpen", () => {
    it("returns true only if both hours and manual switch are open", () => {
      const vendor = { openTime: "08:00", closeTime: "22:00", isOpen: true };
      const midday = new Date(2026, 0, 1, 12, 0);

      expect(effectiveOpen(vendor, midday)).toBe(true);

      const vendorClosedManual = { ...vendor, isOpen: false };
      expect(effectiveOpen(vendorClosedManual, midday)).toBe(false);
    });
  });

  describe("isSoldOut", () => {
    it("correctly identifies sold out items", () => {
      expect(isSoldOut({ soldOut: true })).toBe(true);
      expect(isSoldOut({ available: false })).toBe(true);
      expect(isSoldOut({ soldOut: false, available: true })).toBe(false);
      expect(isSoldOut({})).toBe(false);
    });
  });

  describe("validateHours", () => {
    it("validates opening and closing hours properly", () => {
      expect(validateHours({ openTime: "08:00", closeTime: "22:00" })).toBeNull();
      expect(validateHours({ openTime: "invalid", closeTime: "22:00" })).toContain("opening time");
      expect(validateHours({ openTime: "08:00", closeTime: "25:00" })).toContain("closing time");
    });
  });
});
