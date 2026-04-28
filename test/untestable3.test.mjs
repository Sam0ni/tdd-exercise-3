import { describe, test } from "vitest";
import { expect } from "chai";
import { parsePeopleCsv } from "../src/testable3.mjs";

// example input:
// Loid,Forger,,Male
// Anya,Forger,6,Female
// Yor,Forger,27,Female

function fakeReader(string) {
  return function (path, parameters) {
    return string
  }
}

describe("Untestable 3: CSV file parsing", () => {
  test("Person without age is parsed properly", async () => {
    expect(await parsePeopleCsv("people.csv", fakeReader("Loid,Forger,,Male"))).to.deep.equal([{firstName: "Loid", lastName: "Forger", gender: "m"}]);
  });

  test("Person with an age is parsed properly", async () => {
    expect(await parsePeopleCsv("people.csv", fakeReader("Anya,Forger,6,Female"))).to.deep.equal([{firstName: "Anya", lastName: "Forger", age: 6, gender: "f"}]);
  });

  test("Multiple people are parsed properly", async () => {
    let reader = fakeReader(`Anya,Forger,6,Female
    Yor,Forger,27,Female`)
    expect(await parsePeopleCsv("people.csv", reader)).to.deep.equal([{firstName: "Anya", lastName: "Forger", age: 6, gender: "f"}, {firstName: "Yor", lastName: "Forger", age: 27, gender: "f"}]);
  });

  test("Multiple people are parsed properly regardless if age is present or not", async () => {
    let reader = fakeReader(`Loid,Forger,,Male
    Anya,Forger,6,Female
    Yor,Forger,27,Female`)
    expect(await parsePeopleCsv("people.csv", reader)).to.deep.equal([{firstName: "Loid", lastName: "Forger", gender: "m"}, {firstName: "Anya", lastName: "Forger", age: 6, gender: "f"}, {firstName: "Yor", lastName: "Forger", age: 27, gender: "f"}]);
  });
});
