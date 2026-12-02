// Run against a freshly started server (empty notes): node test_server.js
// Requires Node 18+ for built-in fetch.
const assert = require("node:assert");

const BASE = "http://localhost:3000";

async function post(body, raw) {
  return fetch(`${BASE}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: raw !== undefined ? raw : JSON.stringify(body),
  });
}

async function run() {
  // 1. Fresh start returns an empty array.
  let res = await fetch(`${BASE}/notes`);
  assert.strictEqual(res.status, 200, "GET /notes should return 200");
  assert.deepStrictEqual(await res.json(), [], "GET /notes should be [] on fresh start");

  // 2. Valid POST returns 201 and a note with an id.
  res = await post({ text: "first note" });
  assert.strictEqual(res.status, 201, "valid POST should return 201");
  const created = await res.json();
  assert.ok(created.id !== undefined && created.id !== null, "created note should have an id");
  assert.strictEqual(created.text, "first note", "created note should echo the text");

  // 3. The new note shows up in the list and can be fetched by id.
  res = await fetch(`${BASE}/notes`);
  const list = await res.json();
  assert.ok(Array.isArray(list), "GET /notes should return an array");
  assert.strictEqual(list.length, 1, "list should contain exactly one note");

  res = await fetch(`${BASE}/notes/${created.id}`);
  assert.strictEqual(res.status, 200, "GET /notes/:id for an existing note should return 200");
  const fetched = await res.json();
  assert.strictEqual(fetched.id, created.id, "fetched note should have the same id");
  assert.strictEqual(fetched.text, "first note", "fetched note should have the same text");

  // 4. Unknown id returns 404.
  res = await fetch(`${BASE}/notes/999`);
  assert.strictEqual(res.status, 404, "GET /notes/999 should return 404");

  // 5. Empty text returns 400.
  res = await post({ text: "" });
  assert.strictEqual(res.status, 400, "empty text should return 400");

  // 6. Missing text returns 400.
  res = await post({});
  assert.strictEqual(res.status, 400, "missing text should return 400");

  // 7. Completely empty body returns 400.
  res = await post(undefined, "");
  assert.strictEqual(res.status, 400, "empty body should return 400");

  // 8. Rejected posts must not add notes.
  res = await fetch(`${BASE}/notes`);
  assert.strictEqual((await res.json()).length, 1, "rejected POSTs should not add notes");

  console.log("all tests passed");
}

run().catch((err) => {
  console.error("TEST FAILED:", err.message);
  process.exit(1);
});
