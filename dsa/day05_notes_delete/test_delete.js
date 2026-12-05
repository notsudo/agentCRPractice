// Run against a freshly started Day 02 server (empty notes): node test_delete.js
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

const del = (id) => fetch(`${BASE}/notes/${id}`, { method: "DELETE" });

async function expectDeleted(id) {
  const res = await del(id);
  assert.strictEqual(res.status, 204, `DELETE /notes/${id} should return 204`);
  assert.strictEqual(await res.text(), "", "204 response should have no body");
}

async function expectJson404(id) {
  const res = await del(id);
  assert.strictEqual(res.status, 404, `DELETE /notes/${id} should return 404`);
  assert.match(
    res.headers.get("content-type") || "",
    /application\/json/,
    `404 for DELETE /notes/${id} should be JSON`
  );
  const body = await res.json();
  assert.ok(body && typeof body === "object", "404 body should be a JSON object");
}

function assertUniqueIds(notes) {
  const ids = notes.map((n) => n.id);
  assert.strictEqual(new Set(ids).size, ids.length, `ids should be unique, got ${ids.join(", ")}`);
}

async function run() {
  // 1. Empty list: nothing to delete.
  assert.deepStrictEqual(await list(), [], "restart the server first: notes should be empty");
  await expectJson404(1);
  assert.deepStrictEqual(await list(), [], "failed delete on an empty list should leave it empty");

  // 2. Single note: delete it, then delete it again.
  const only = await post("only");
  await expectDeleted(only.id);
  assert.deepStrictEqual(await list(), [], "deleting the only note should leave []");
  let res = await fetch(`${BASE}/notes/${only.id}`);
  assert.strictEqual(res.status, 404, "GET on a deleted note should return 404");
  await expectJson404(only.id);

  // 3. Two notes: delete the first, then add a third.
  const first = await post("first");
  const second = await post("second");
  await expectDeleted(first.id);
  assert.deepStrictEqual(await list(), [second], "only the deleted note should be removed");
  await expectJson404(first.id);
  res = await fetch(`${BASE}/notes/${first.id}`);
  assert.strictEqual(res.status, 404, "GET on a deleted note should return 404");

  const third = await post("third");
  let notes = await list();
  assert.strictEqual(notes.length, 2, "list should contain exactly two notes");
  assertUniqueIds(notes);
  for (const expected of [second, third]) {
    res = await fetch(`${BASE}/notes/${expected.id}`);
    assert.strictEqual(res.status, 200, `GET /notes/${expected.id} should return 200`);
    assert.deepStrictEqual(await res.json(), expected, "each id should fetch its own note");
  }

  // 4. Unknown ids change nothing.
  await expectJson404(999999);
  await expectJson404("abc");
  assert.deepStrictEqual(await list(), notes, "unknown ids should not remove anything");

  // 5. Delete from the middle, then keep adding.
  const fourth = await post("fourth");
  await expectDeleted(third.id);
  assert.deepStrictEqual(await list(), [second, fourth], "remaining notes should be untouched");
  await post("fifth");
  await post("sixth");
  notes = await list();
  assert.strictEqual(notes.length, 4, "list should contain exactly four notes");
  assertUniqueIds(notes);

  console.log("all tests passed");
}

run().catch((err) => {
  console.error("TEST FAILED:", err.message);
  process.exit(1);
});
