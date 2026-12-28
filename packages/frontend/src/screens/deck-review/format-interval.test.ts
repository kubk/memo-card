import { languagesShared } from "api";
import { translationResourceStore } from "../../translations/t.ts";
import { beforeAll, describe, it, expect } from "vitest";
import { formatInterval } from "./format-interval";

beforeAll(async () => {
  await Promise.all(
    languagesShared.map((language) => translationResourceStore.load(language)),
  );
});

describe("formatInterval", () => {
  describe("English locale", () => {
    const language = "en";

    it("should format minutes correctly", () => {
      expect(formatInterval(0.01, language)).toBe("14 m");
      expect(formatInterval(0.03, language)).toBe("43 m");
      expect(formatInterval(0.04, language)).toBe("58 m");
    });

    it("should format hours correctly", () => {
      expect(formatInterval(0.05, language)).toBe("1 h");
      expect(formatInterval(0.5, language)).toBe("12 h");
      expect(formatInterval(0.9, language)).toBe("22 h");
    });

    it("should format days correctly", () => {
      expect(formatInterval(1, language)).toBe("1 d");
      expect(formatInterval(3, language)).toBe("3 d");
      expect(formatInterval(6, language)).toBe("6 d");
    });

    it("should format weeks correctly", () => {
      expect(formatInterval(7, language)).toBe("1 w");
      expect(formatInterval(10, language)).toBe("1.4 w");
      expect(formatInterval(12, language)).toBe("1.7 w");
      expect(formatInterval(14, language)).toBe("2 w");
      expect(formatInterval(18, language)).toBe("2.6 w");
      expect(formatInterval(21, language)).toBe("3 w");
      expect(formatInterval(25, language)).toBe("3.6 w");
      expect(formatInterval(27, language)).toBe("3.9 w");
    });

    it("should format months correctly", () => {
      expect(formatInterval(28, language)).toBe("1 mo");
      expect(formatInterval(32, language)).toBe("1.1 mo");
      expect(formatInterval(35, language)).toBe("1.3 mo");
      expect(formatInterval(45, language)).toBe("1.6 mo");
      expect(formatInterval(60, language)).toBe("2.1 mo");
      expect(formatInterval(75, language)).toBe("2.7 mo");
      expect(formatInterval(90, language)).toBe("3.2 mo");
      expect(formatInterval(120, language)).toBe("4.3 mo");
      expect(formatInterval(150, language)).toBe("5.4 mo");
      expect(formatInterval(180, language)).toBe("6.4 mo");
      expect(formatInterval(270, language)).toBe("9.6 mo");
      expect(formatInterval(300, language)).toBe("10.7 mo");
      expect(formatInterval(330, language)).toBe("11.8 mo");
      expect(formatInterval(350, language)).toBe("12.5 mo");
    });

    it("should format years correctly", () => {
      expect(formatInterval(365, language)).toBe("1 y");
      expect(formatInterval(400, language)).toBe("1.1 y");
      expect(formatInterval(450, language)).toBe("1.2 y");
      expect(formatInterval(547, language)).toBe("1.5 y");
      expect(formatInterval(600, language)).toBe("1.6 y");
      expect(formatInterval(730, language)).toBe("2 y");
      expect(formatInterval(912, language)).toBe("2.5 y");
      expect(formatInterval(1095, language)).toBe("3 y");
      expect(formatInterval(1460, language)).toBe("4 y");
      expect(formatInterval(1825, language)).toBe("5 y");
      expect(formatInterval(2190, language)).toBe("6 y");
    });
  });

  describe("edge cases", () => {
    it("should handle very small intervals", () => {
      expect(formatInterval(0.0001, "en")).toBe("0 m");
      expect(formatInterval(0.0006, "en")).toBe("1 m");
    });

    it("should handle boundary transitions correctly", () => {
      expect(formatInterval(6, "en")).toBe("6 d");
      expect(formatInterval(6.9, "en")).toBe("7 d");
      expect(formatInterval(7, "en")).toBe("1 w");
      expect(formatInterval(7.1, "en")).toBe("1 w");

      expect(formatInterval(27, "en")).toBe("3.9 w");
      expect(formatInterval(27.9, "en")).toBe("4 w");
      expect(formatInterval(28, "en")).toBe("1 mo");
      expect(formatInterval(28.1, "en")).toBe("1 mo");

      expect(formatInterval(364, "en")).toBe("13 mo");
      expect(formatInterval(365, "en")).toBe("1 y");
      expect(formatInterval(366, "en")).toBe("1 y");
    });
  });

  it.each([
    ["ru", ["14 мин", "12 ч", "3 дн", "1.4 нед", "1.3 мес", "1.5 г"]],
    ["uk", ["14 хв", "12 год", "3 дн", "1.4 тиж", "1.3 міс", "1.5 р"]],
    ["ar", ["14 دق", "12 سا", "3 يوم", "1.4 أسب", "1.3 شهر", "1.5 سنة"]],
  ] as const)("uses the %s label of each unit", (language, expected) => {
    expect(
      [0.01, 0.5, 3, 10, 35, 547].map((days) => formatInterval(days, language)),
    ).toEqual(expected);
  });
});
