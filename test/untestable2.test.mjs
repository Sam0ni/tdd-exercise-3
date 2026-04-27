import { describe, test } from "vitest";
import { expect } from "chai";
import { diceHandValue, diceRoll } from "../src/testable2.mjs";

function fakeDice(values) {
  let i = 0;
  return function () {
    return values[i++]
  }
}

describe("Untestable 2: a dice game", () => {
  test("One pair returns 100 + dice value with 1s", () => {
    let dice = fakeDice([1,1])
    expect(diceHandValue(dice)).to.equal(101);
  });

  test("One pair returns 100 + dice value with 5s", () => {
    let dice = fakeDice([5,5])
    expect(diceHandValue(dice)).to.equal(105);
  });

  test("High die returns larger dice value when larger is first", () => {
    let dice = fakeDice([3,2])
    expect(diceHandValue(dice)).to.equal(3);
  });

  test("High die returns larger dice value when larger is latter", () => {
    let dice = fakeDice([4,6])
    expect(diceHandValue(dice)).to.equal(6);
  });
});

describe("Untestable 2: diceRoll", () => {
  test("Dice roll has every number from 1-6 in it when thrown many times", () => {
    let rolls = []
    for (let i = 0; i < 100; ++i) {
      rolls.push(diceRoll())
    }
    for (let i = 1; i < 7; ++i) {
      expect(rolls).to.include(i);
    }
  });

  test("Dice roll has no number from outside 1-6 in it when thrown many times", () => {
    let rolls = []
    let possibleValues = [1,2,3,4,5,6]
    for (let i = 0; i < 100; ++i) {
      rolls.push(diceRoll())
    }
    for (let i = 0; i < 100; ++i) {
      expect(possibleValues).to.include(rolls[i]);
    }
  });

  test("Two 20 throw runs are not same", () => {
    let rolls1 = []
    let rolls2 = []
    for (let i = 0; i < 20; ++i) {
      rolls1.push(diceRoll())
    }

    for (let i = 0; i < 20; ++i) {
      rolls2.push(diceRoll())
    }
    expect(rolls1).to.not.deep.equal(rolls2);
  });
});
