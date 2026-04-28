import { afterEach, beforeEach, describe, test } from "vitest";
import { expect } from "chai";
import { PasswordService, PostgresUserDao } from "../src/testable4.mjs";
import argon2 from "@node-rs/argon2"

const testConf = {
    user: `untestable`,
    host: `localhost`,
    database: `untestable`,
    password: `secret`,
    port: `5432`
  }

describe("Untestable 4: enterprise application", () => {
  let service;
  let db;
  beforeEach(() => {
    db = new PostgresUserDao(testConf)
    service = new PasswordService(db);
  });

  afterEach(async () => {
    await db.close();
  });


  test("Password cannot be changed when old password is incorrect", async () => {
    const hash = argon2.hashSync("old")
    await db.save({userId:1, passwordHash:hash})
    try {
      await service.changePassword(1, "oldd", "new")
      throw new Error ("expected error was not thrown");
    } catch (err) {
      expect(err.message).to.equal("wrong old password");
    }
  });

  test("Password can be changed when old password is correct", async () => {
    try {
      await service.changePassword(1, "old", "new")
    } catch (err) {
      throw new Error("Did not expect an error, but got: " + err.message);
    }
  });
});
