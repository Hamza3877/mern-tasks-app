import { test } from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";
import auth from "./auth.js";

process.env.JWT_SECRET = "test-secret";

function run(headers) {
  const req = { headers };
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    },
  };
  let nextCalled = false;
  auth(req, res, () => {
    nextCalled = true;
  });
  return { req, res, nextCalled };
}

test("rejects a request with no token", () => {
  const { res, nextCalled } = run({});
  assert.equal(res.statusCode, 401);
  assert.equal(nextCalled, false);
});

test("rejects an invalid token", () => {
  const { res, nextCalled } = run({ authorization: "Bearer not-a-real-token" });
  assert.equal(res.statusCode, 401);
  assert.equal(nextCalled, false);
});

test("accepts a valid token and sets req.userId", () => {
  const token = jwt.sign({ id: "user123" }, "test-secret");
  const { req, nextCalled } = run({ authorization: `Bearer ${token}` });
  assert.equal(nextCalled, true);
  assert.equal(req.userId, "user123");
});