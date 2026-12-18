import { test } from "node:test";
import assert from "node:assert/strict";
import { dueDate } from "../src/due.js";

test("adds the payment terms", () => assert.equal(dueDate("2026-01-15", 30), "2026-02-14"));
test("crosses a year end", () => assert.equal(dueDate("2026-12-20", 14), "2027-01-03"));
test("rejects a bad date", () => assert.throws(() => dueDate("15/01/2026", 30)));
