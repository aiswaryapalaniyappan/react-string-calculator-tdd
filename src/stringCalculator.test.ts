import { describe, it, expect } from "vitest";
import { stringCalculator } from "../src/stringCalculator";

describe("String Calculator", () => {

  it("returns 0 for an empty string", () => {
    expect(stringCalculator("")).toBe(0);
  });

  it("returns sum of two numbers", () => {
    expect(stringCalculator("1,2")).toBe(3);
  });

  it("handles multiple numbers", () => {
    expect(stringCalculator("1,2,3,4,5")).toBe(15);
  });

  it("handles newlines as separators", () => {
    expect(stringCalculator("1\n2,3")).toBe(6);
  });

  it("supports a custom single-character delimiter", () => {
    expect(stringCalculator("//;\n1;2")).toBe(3);
  });

  it("supports multi-character custom delimiters", () => {
    expect(stringCalculator("//[***]\n1***2***3")).toBe(6);
  });

  it("supports multiple custom delimiters", () => {
    expect(stringCalculator("//[*][%]\n1*2%3")).toBe(6);
  });

  it("throws error for negative numbers", () => {
    expect(() => stringCalculator("1,-2,3,-4")).toThrow("Negative numbers not allowed: -2, -4");
  });

  it("throws error if input ends with a delimiter", () => {
    expect(() => stringCalculator("1,2,")).toThrow("Input cannot end with a delimiter.");
  });

  it("throws error for invalid numbers", () => {
    expect(() => stringCalculator("1,abc")).toThrow("Invalid number found.");
  });

});
