import { expect, test, describe } from "bun:test";
import { add, multiply, divide } from "./math";

describe("Math functions", () => {
  test("add: 2 + 3 = 5", () => {
    expect(add(2, 3)).toBe(5);
  });

  test("add: -1 + 1 = 0", () => {
    expect(add(-1, 1)).toBe(0);
  });

  test("multiply: 2 * 3 = 6", () => {
    expect(multiply(2, 3)).toBe(6);
  });

  test("multiply: 0 * 100 = 0", () => {
    expect(multiply(0, 100)).toBe(0);
  });

  test("divide: 6 / 2 = 3", () => {
    expect(divide(6, 2)).toBe(3);
  });

  test("divide by zero throws error", () => {
    expect(() => divide(10, 0)).toThrow("Division by zero");
  });
});
