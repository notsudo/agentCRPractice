// Run against a freshly started Day 02 server (empty notes): node test_update.js
// Requires Node 18+ for built-in fetch.
const assert = require("node:assert");

const BASE = "http://localhost:3000";

async function post(text) {
  const res = await fetch(`${BASE}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  assert.strictEqual(res.status, 201, `POST "${text}" should return 201`);
  return res.json();
}

async function list() {
  const res = await fetch(`${BASE}/notes`);
  assert.strictEqual(res.status, 200, "GET /notes should return 200");
  return res.json();
}

// raw lets a test send a body that is not JSON.stringify of an object.
const put = (id, body, raw) =>
  fetch(`${BASE}/notes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: raw !== undefined ? raw : JSON.stringify(body),
  });

async function expectUpdated(id, text) {
  const res = await put(id, { text });
  assert.strictEqual(res.status, 200, `PUT /notes/${id} with valid text should return 200`);
  assert.deepStrictEqual(await res.json(), { id, text }, "200 body should be the updated note");
  const got = await fetch(`${BASE}/notes/${id}`);
  assert.strictEqual(got.status, 200, `GET /notes/${id} after PUT should return 200`);
  assert.deepStrictEqual(await got.json(), { id, text }, "GET should show the new text");
}

async function expectJsonError(res, status, label) {
  assert.strictEqual(res.status, status, `${label} should return ${status}`);
  assert.match(
    res.headers.get("content-type") || "",
    /application\/json/,
    `${status} for ${label} should be JSON`
  );
  const body = await res.json();
  assert.ok(body && typeof body === "object", `${status} body should be a JSON object`);
}

async function run() {
  // 1. Empty list: nothing to update, and PUT must not create a note.
  assert.deepStrictEqual(await list(), [], "restart the server first: notes should be empty");
  await expectJsonError(await put(1, { text: "ghost" }), 404, "PUT on an empty list");
  assert.deepStrictEqual(await list(), [], "a 404 PUT should not create a note");

  // 2. Single note: update it twice.
  const only = await post("only");
  await expectUpdated(only.id, "only, edited");
  await expectUpdated(only.id, "only, edited again");
  assert.strictEqual((await list()).length, 1, "PUT should not add notes");

  // 3. Bad bodies on an existing note return 400 and change nothing.
  const before = await list();
  const badBodies = [
    [{}, "missing text"],
    [{ text: "" }, "empty string text"],
    [{ text: 123 }, "number text"],
    [{ text: null }, "null text"],
    [{ text: ["a"] }, "array text"],
    [{ text: true }, "boolean text"],
  ];
  for (const [body, label] of badBodies) {
    await expectJsonError(await put(only.id, body), 400, `PUT with ${label}`);
  }
  await expectJsonError(await put(only.id, undefined, ""), 400, "PUT with an empty body");
  assert.deepStrictEqual(await list(), before, "rejected PUTs should not change any note");

  // 4. Several notes: only the target changes.
  const second = await post("second");
  const third = await post("third");
  await expectUpdated(second.id, "second, edited");
  const notes = await list();
  assert.strictEqual(notes.length, 3, "list should still contain exactly three notes");
  assert.deepStrictEqual(
    notes.find((n) => n.id === only.id),
    before[0],
    "other notes should be untouched"
  );
  assert.deepStrictEqual(
    notes.find((n) => n.id === third.id),
    third,
    "other notes should be untouched"
  );

  // 5. Unknown ids return 404 with a valid body and change nothing.
  await expectJsonError(await put(999999, { text: "nope" }), 404, "PUT /notes/999999");
  await expectJsonError(await put("abc", { text: "nope" }), 404, "PUT /notes/abc");
  assert.deepStrictEqual(await list(), notes, "unknown ids should not change anything");

  // 6. A deleted note cannot be updated.
  const del = await fetch(`${BASE}/notes/${third.id}`, { method: "DELETE" });
  assert.strictEqual(del.status, 204, "DELETE should still return 204");
  await expectJsonError(await put(third.id, { text: "back?" }), 404, "PUT on a deleted note");
  assert.strictEqual((await list()).length, 2, "PUT on a deleted note should not bring it back");

  console.log("all tests passed");
}

run().catch((err) => {
  console.error("TEST FAILED:", err.message);
  process.exit(1);
});
