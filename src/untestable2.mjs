//The code is hard to test because of randomness. We can eliminate the randomness from diceHandValue, to make it easy to test, but we still need to test the diceRoll function.
//diceRoll I guess could be tested with invariants such as with many throws, every number appears at least once, and no other numbers appear.


function diceRoll() {
  const min = 1;
  const max = 6;
  return Math.floor(Math.random() * (max + 1 - min) + min);
}

export function diceHandValue() {
  const die1 = diceRoll();
  const die2 = diceRoll();
  if (die1 === die2) {
    // one pair
    return 100 + die1;
  } else {
    // high die
    return Math.max(die1, die2);
  }
}
