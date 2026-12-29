import assert from "node:assert/strict";
import { test } from "node:test";
import { createUser } from "./user.js";

test("creates a user with a name and email", () => {
  const user = createUser("Ada", "ada@example.com");
  assert.deepEqual(user, { name: "Ada", email: "ada@example.com" });
});