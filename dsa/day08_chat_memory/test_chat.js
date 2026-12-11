// Run: node test_chat.js
// Every section uses a fake fetch. No network, no API key needed.
// The fake reply carries both Gemini response shapes (generateContent and
// interactions), so it works whichever endpoint your Day 04 code used.
const assert = require("node:assert");
const { spawn } = require("node:child_process");
const path = require("node:path");

const SCRIPT = path.join(__dirname, "chat.js");
const MARK = "__FETCH_BODY__";
const TIMEOUT_MS = 5000;

// Preloaded into chat.js: replaces fetch, reports each request body on stderr.
// Call n replies "REPLY-n" with a token total of 111 * n.
function fakeFetch(status) {
  const code = `let n = 0;
  globalThis.fetch = async (url, opts = {}) => {
    n++;
    process.stderr.write(${JSON.stringify(MARK)} + String(opts.body).replace(/\\n/g, " ") + "\\n");
    if (${status} !== 200) {
      return new Response('{"error":"boom-${status}"}', { status: ${status} });
    }
    const text = "REPLY-" + n;
    const total = 111 * n;
    return new Response(JSON.stringify({
      candidates: [{ content: { role: "model", parts: [{ text }] } }],
      usageMetadata: { totalTokenCount: total },
      steps: [{ type: "model_output", content: [{ type: "text", text }] }],
      usage: { total_tokens: total },
    }), { status: 200, headers: { "Content-Type": "application/json" } });
  };`;
  return "data:text/javascript," + encodeURIComponent(code);
}

function start({ key, status = 200 } = {}) {
  const env = { ...process.env };
  delete env.LLM_API_KEY;
  if (key !== undefined) env.LLM_API_KEY = key;
  const child = spawn(process.execPath, ["--import", fakeFetch(status), SCRIPT], { env });
  const r = { child, out: "", err: "", code: undefined, done: false };
  child.stdout.setEncoding("utf8");
  child.stderr.setEncoding("utf8");
  child.stdout.on("data", (d) => (r.out += d));
  child.stderr.on("data", (d) => (r.err += d));
  child.stdin.on("error", () => {}); // the script may exit before we write
  child.on("close", (code) => {
    r.code = code;
    r.done = true;
  });
  return r;
}

const bodies = (r) =>
  r.err.split("\n").filter((l) => l.startsWith(MARK)).map((l) => l.slice(MARK.length));

function dump(r) {
  return `\n--- stdout ---\n${r.out}\n--- stderr ---\n${r.err.split("\n").filter((l) => !l.startsWith(MARK)).join("\n")}`;
}

async function waitFor(r, check, what) {
  const end = Date.now() + TIMEOUT_MS;
  while (!check()) {
    if (r.done) throw new Error(`chat.js exited (code ${r.code}) while waiting for ${what}${dump(r)}`);
    if (Date.now() > end) {
      r.child.kill();
      throw new Error(`timed out waiting for ${what}${dump(r)}`);
    }
    await new Promise((res) => setTimeout(res, 20));
  }
}

async function waitExit(r, what) {
  const end = Date.now() + TIMEOUT_MS;
  while (!r.done) {
    if (Date.now() > end) {
      r.child.kill();
      throw new Error(`${what}: chat.js did not exit within ${TIMEOUT_MS} ms${dump(r)}`);
    }
    await new Promise((res) => setTimeout(res, 20));
  }
}

// Types one line, then waits until reply n and its token total are printed.
async function say(r, line, n) {
  r.child.stdin.write(line + "\n");
  await waitFor(r, () => r.out.includes(`REPLY-${n}`), `reply ${n} after typing ${JSON.stringify(line)}`);
  await waitFor(r, () => r.out.includes(String(111 * n)), `token total ${111 * n} after reply ${n}`);
}

function inOrder(text, parts, label) {
  let at = -1;
  for (const p of parts) {
    const i = text.indexOf(p, at + 1);
    assert.ok(i > at, `${label}: expected ${JSON.stringify(p)} after the earlier turns, in order.\nGot: ${text}`);
    at = i;
  }
}

async function main() {
  // 1. Missing key: no call, message mentions "key", non-zero exit.
  for (const [key, input] of [[undefined, "hi\n"], ["", "hi\n"], [undefined, "exit\n"], [undefined, ""]]) {
    const label = `missing key ${JSON.stringify(key)}, input ${JSON.stringify(input)}`;
    const r = start({ key });
    r.child.stdin.end(input);
    await waitExit(r, label);
    assert.ok(r.code !== null && r.code !== 0, `${label}: should exit non-zero (got ${r.code})${dump(r)}`);
    assert.match(r.out + r.err, /key/i, `${label}: should print a message about the key`);
    assert.strictEqual(bodies(r).length, 0, `${label}: should not call the API`);
  }

  // 2. Non-2xx on the first turn: status and error body printed, non-zero exit.
  for (const status of [400, 401, 429, 500]) {
    const r = start({ key: "test-key", status });
    r.child.stdin.write("hi\n");
    await waitExit(r, `HTTP ${status}`);
    assert.ok(r.code !== null && r.code !== 0, `HTTP ${status}: should exit non-zero (got ${r.code})${dump(r)}`);
    assert.ok((r.out + r.err).includes(String(status)), `HTTP ${status}: should print the status code`);
    assert.ok((r.out + r.err).includes(`boom-${status}`), `HTTP ${status}: should print the error body`);
    assert.strictEqual(bodies(r).length, 1, `HTTP ${status}: should call the API exactly once`);
  }

  // 3. Empty conversation: `exit` straight away ends with 0 and no call.
  {
    const r = start({ key: "test-key" });
    r.child.stdin.write("exit\n");
    await waitExit(r, "exit first");
    assert.strictEqual(r.code, 0, `exit first: should exit 0${dump(r)}`);
    assert.strictEqual(bodies(r).length, 0, "exit first: should not call the API");
    assert.ok(!r.out.includes("REPLY"), "exit first: should print no reply");
  }

  // 4. Single turn: one call with the line, reply and token total printed, then exit 0.
  {
    const r = start({ key: "test-key" });
    await say(r, "a", 1);
    r.child.stdin.write("exit\n");
    await waitExit(r, "single turn");
    const sent = bodies(r);
    assert.strictEqual(sent.length, 1, "single turn: should call the API exactly once");
    assert.ok(sent[0].includes('"a"'), `single turn: the request should contain the line you typed.\nGot: ${sent[0]}`);
    assert.match(r.out, /token/i, "single turn: should print the word token");
    assert.strictEqual(r.code, 0, `single turn: exit should end with 0${dump(r)}`);
  }

  // 5. Memory over 3 turns: each request carries every earlier turn, in order.
  {
    const T1 = "My name is Sudo";
    const T2 = "What is my name?";
    const T3 = "Say it one more time.";
    const r = start({ key: "test-key" });
    await say(r, T1, 1);
    await say(r, T2, 2);
    await say(r, T3, 3);
    r.child.stdin.write("exit\n");
    await waitExit(r, "three turns");
    const sent = bodies(r);

    assert.strictEqual(sent.length, 3, `three turns: should call the API 3 times (got ${sent.length})`);
    assert.ok(sent[0].includes(T1), "turn 1: request should contain the first line");
    assert.ok(!sent[0].includes("REPLY-"), "turn 1: no model reply exists yet, so none should be sent");
    inOrder(sent[1], [T1, "REPLY-1", T2], "turn 2 request");
    inOrder(sent[2], [T1, "REPLY-1", T2, "REPLY-2", T3], "turn 3 request");

    inOrder(r.out, ["REPLY-1", "111", "REPLY-2", "222", "REPLY-3", "333"], "printed replies and token totals");
    assert.ok(!/candidates|usageMetadata|"steps"/.test(r.out), "print the reply text, not the raw response");
    assert.strictEqual(r.code, 0, `three turns: exit should end with 0${dump(r)}`);
  }

  console.log("all tests passed");
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
