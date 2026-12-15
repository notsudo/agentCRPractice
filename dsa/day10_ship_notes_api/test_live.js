// Run against the deployed API: node test_live.js <live URL>
// Requires Node 18+ for built-in fetch. Other notes may already exist on the server.
const assert = require("node:assert");

const BASE = process.argv[2]?.replace(/\/+$/, "");

const send = (method, path, body) =>
  fetch(`${BASE}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });

async function list() {
  const res = await send("GET", "/notes");
  assert.strictEqual(res.status, 200, "GET /notes should return 200");
  return res.json();
}

async function run() {
  assert.ok(BASE, "pass the live URL: node test_live.js <live URL>");
  console.log(`testing ${BASE}`);

  const text = `day 10 check ${Date.now()}`;
  const created = await send("POST", "/notes", { text });
  assert.strictEqual(created.status, 201, "POST /notes should return 201");
  const { id } = await created.json();
  assert.deepStrictEqual(
    (await list()).find((n) => n.id === id),
    { id, text },
    "GET /notes should include the new note"
  );

  const good = await send("PUT", `/notes/${id}`, { text: "edited" });
  assert.strictEqual(good.status, 200, "PUT with good text should return 200");
  const bad = await send("PUT", `/notes/${id}`, { text: "" });
  assert.strictEqual(bad.status, 400, "PUT with bad text should return 400");
  assert.strictEqual(
    (await list()).find((n) => n.id === id)?.text,
    "edited",
    "the good PUT should be saved and the bad PUT should change nothing"
  );

  const del = await send("DELETE", `/notes/${id}`);
  assert.strictEqual(del.status, 204, "DELETE should return 204");
  const again = await send("DELETE", `/notes/${id}`);
  assert.strictEqual(again.status, 404, "DELETE again should return 404");

  console.log("all tests passed");
}

run().catch((err) => {
  console.error("TEST FAILED:", err.message);
  process.exit(1);
});
