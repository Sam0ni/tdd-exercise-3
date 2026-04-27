import { describe, test } from "vitest";
import { expect } from "chai";
import { daysUntilChristmas } from "../src/testable1.mjs";


describe("Untestable 1: days until Christmas", () => {
  test("Gives a correct number when Christmas for this year is coming", () => {
    let testDate = new Date(2026, 6-1, 30);
    expect(daysUntilChristmas(testDate)).to.equal(178);
  });

  test("Gives a correct number when Christmas for this year is in this month", () => {
    let testDate = new Date(2013, 12-1, 23);
    expect(daysUntilChristmas(testDate)).to.equal(2);
  });

  test("Gives a correct number when Christmas for this year is today", () => {
    let testDate = new Date(2000, 12-1, 25);
    expect(daysUntilChristmas(testDate)).to.equal(0);
  });

  test("Gives a correct number (next year) when Christmas for this year has gone", () => {
    let testDate = new Date(2026, 12-1, 26);
    expect(daysUntilChristmas(testDate)).to.equal(364);
  });
});
