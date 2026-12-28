import { describe, expect, it } from "vitest";
import { arrayIntersection } from "./highQualityVoices.ts";
import { languageKeyToHuman } from "./speak.ts";

describe("languageKeyToHuman", () => {
  it.each([
    ["MexicanSpanish", "Mexican Spanish"],
    ["UKEnglish", "UK English"],
    ["USEnglish", "US English"],
  ])("shows %s as %s", (key, expected) => {
    expect(languageKeyToHuman(key)).toBe(expected);
  });
});

describe("arrayIntersection", () => {
  it("keeps the preferred voice order instead of the installed order", () => {
    expect(
      arrayIntersection(["Audrey", "Thomas"], ["Jacques", "Thomas", "Audrey"]),
    ).toEqual(["Audrey", "Thomas"]);
  });
});
