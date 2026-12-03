// Run: node --env-file=.env test_ask.js
// Sections 1-3 use a fake fetch (no network). Section 4 makes two real API calls.
const assert = require("node:assert");
const { spawnSync } = require("node:child_process");
const path = require("node:path");

const SCRIPT = path.join(__dirname, "ask.js");
const MARK = "__FETCH_CALLED__";

// Preloaded into ask.js: replaces fetch and reports each call on stderr.
function fakeFetch(status, body, question) {
  const code = `globalThis.fetch = async (...args) => {
    const seen = JSON.stringify(args).includes(${JSON.stringify(question)});
    process.stderr.write("${MARK}" + seen + "\\n");
    return new Response(${JSON.stringify(body)}, { status: ${status} });
  };`;
  return "data:text/javascript," + encodeURIComponent(code);
}

function run(question, { key, fake } = {}) {
  const env = { ...process.env };
  delete env.LLM_API_KEY;
  if (key !== undefined) env.LLM_API_KEY = key;
  const flags = fake ? ["--import", fake] : [];
  const r = spawnSync(process.execPath, [...flags, SCRIPT, question], {
    env,
    encoding: "utf8",
    timeout: 30000,
  });
  return {
    code: r.status,
    out: r.stdout,
    all: r.stdout + r.stderr,
    calls: r.stderr.split(MARK).length - 1,
    sentQuestion: r.stderr.includes(MARK + "true"),
  };
}

// 1. Missing key: normal, empty and single-character question, plus an empty key.
for (const [question, key] of [["hi", undefined], ["", undefined], ["a", undefined], ["hi", ""]]) {
  const label = `missing key, question ${JSON.stringify(question)}, key ${JSON.stringify(key)}`;
  const r = run(question, { key, fake: fakeFetch(500, "unused", "unused") });
  assert.ok(r.code !== null && r.code !== 0, `${label}: should exit non-zero (got ${r.code})`);
  assert.match(r.all, /key/i, `${label}: should print a message about the key`);
  assert.strictEqual(r.calls, 0, `${label}: should not call the API`);
}

// 2. Non-2xx responses: status and error body are printed, exit non-zero.
for (const status of [400, 401, 429, 500]) {
  const body = `{"error":"boom-${status}"}`;
  const r = run("hi", { key: "test-key", fake: fakeFetch(status, body, "hi") });
  assert.ok(r.code !== null && r.code !== 0, `HTTP ${status}: should exit non-zero (got ${r.code})`);
  assert.ok(r.all.includes(String(status)), `HTTP ${status}: should print the status code`);
  assert.ok(r.all.includes(`boom-${status}`), `HTTP ${status}: should print the error body`);
}

// 3. The question you type is what gets sent, once.
for (const question of ["a", "what is a closure"]) {
  const r = run(question, { key: "test-key", fake: fakeFetch(500, "{}", question) });
  assert.strictEqual(r.calls, 1, `${JSON.stringify(question)}: should call the API exactly once`);
  assert.ok(r.sentQuestion, `${JSON.stringify(question)}: the request should contain the question`);
}

// 4. Real calls.
const realKey = process.env.LLM_API_KEY;
assert.ok(realKey, "offline checks passed; for the real calls run: node --env-file=.env test_ask.js");

const good = run("Reply with only the word pineapple.", { key: realKey });
assert.strictEqual(good.code, 0, `real call should exit 0:\n${good.all.replaceAll(realKey, "[key]")}`);
assert.match(good.out, /pineapple/i, "real call should print the reply text");
assert.match(good.out, /token/i, "real call should print token usage");
assert.match(good.out, /\d/, "real call should print token counts");
assert.ok(!good.out.trim().startsWith("{"), "print the reply text, not the raw response");

const bad = run("hi", { key: "wrong-key" });
assert.ok(bad.code !== null && bad.code !== 0, "wrong key should exit non-zero");
assert.match(bad.all, /\b4\d\d\b/, "wrong key should print the error status");

console.log("all tests passed");
