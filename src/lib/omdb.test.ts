import { describe, it, expect } from "@jest/globals";

// Test IMDb ID validation logic
describe("IMDb ID Validation", () => {
  const isValidImdbId = (id: string) => id.startsWith("tt") && id.length > 3;

  it("should accept valid IMDb ID", () => {
    expect(isValidImdbId("tt0133093")).toBe(true);
  });

  it("should reject ID without tt prefix", () => {
    expect(isValidImdbId("0133093")).toBe(false);
  });

  it("should reject empty string", () => {
    expect(isValidImdbId("")).toBe(false);
  });
});

// Test sentiment classification logic
describe("Sentiment Classification", () => {
  const getSentiment = (rating: number) => {
    if (rating >= 7.5) return "positive";
    if (rating >= 6.0) return "mixed";
    return "negative";
  };

  it("should return positive for high rating", () => {
    expect(getSentiment(8.7)).toBe("positive");
  });

  it("should return mixed for average rating", () => {
    expect(getSentiment(6.5)).toBe("mixed");
  });

  it("should return negative for low rating", () => {
    expect(getSentiment(4.0)).toBe("negative");
  });
});