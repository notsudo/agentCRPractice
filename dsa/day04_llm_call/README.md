# Day 04: first LLM API call (raw `fetch`)

## Gate (first 5 minutes)
In `dsa/day02_notes_api/`, run `node server.js`, then `node test_server.js` in a second terminal.
- "all tests passed": log Day 02 as PASS and start below.
- Anything else: today's goal becomes only fixing that failure and pushing. Skip the rest.

## Diagnostic (answer from memory BEFORE any docs, code or help)
When your script calls an LLM API, what method does the request use, what do you send in it,
where does the API key go, and what do you think a 401 status means?

Wrong is fine. Write it here first, before opening `test_ask.js`. Correct it after the build.

**My answer (from memory):**
I believe error 401 means nothing returned from the server but that your request did reach. You send a post request your env variable should be hidden in an env variable.


**Corrected (after the build):**

- **What method did you use?** The request uses POST because I'm sending data.
- **What two things did you send in the body?** I sent the model and the question.
- **Which part of the request carried the key?** The key goes in the request headers (`x-goog-api-key`), and I keep it in a `.env` file.
- **What does 401 mean?** Authentication failed, such as a missing or wrong API key. The server did get my request, but it refused it.

## Problem
Build `ask.js`: one script, built-in `fetch`, no SDK and no framework.

- `node --env-file=.env ask.js "your question"` sends the question to one LLM provider you have a key for (Node 20.6+).
- Print only the model's reply text, then the token usage from the response.
- Key missing: print a clear message and exit with a non-zero code, without calling the API.
- Non-2xx response: print the status code and error body, exit non-zero.
- No chat history, streaming or UI.

Before creating `.env`, add `.env` to the repo's `.gitignore`.

### What the tests expect
- The key is read from the environment variable `LLM_API_KEY`, whichever provider you pick.
- The missing-key message contains the word "key".
- The usage output contains the word "token" and the counts.

## Run
Put `LLM_API_KEY=your_key` (a Google Gemini key) in `.env`, then from this folder:

    node --env-file=.env ask.js "your question"

Tests, from this folder:

    node --env-file=.env test_ask.js

Before `.env` exists, use `node test_ask.js`. The last section makes two real API calls
(one good key, one wrong key) and fails without `LLM_API_KEY`.

## Done when
- [x] Diagnostic answered before coding, then corrected after
- [x] A real question prints a readable reply and the token counts (read the output yourself: nothing else is printed)
- [x] `node ask.js "hi"` with no key set prints your message, and `echo $?` is not 0
- [x] A deliberately wrong key prints the error status, and `echo $?` is not 0
- [x] `git status` never lists `.env`
- [x] README has the run command and corrected answers. Committed and pushed
- [x] `node --env-file=.env test_ask.js` prints "all tests passed"

## Time box
2 hours hard stop, gate included.

| Time | Work |
|------|------|
| 0:00-0:15 | gate and diagnostic |
| 0:15-0:35 | API key, `.gitignore`, provider's quickstart (raw HTTP example) |
| 0:35-1:25 | write `ask.js`: success path first, then the two failures |
| 1:25-2:00 | run the checks, README, commit, push |

No key or credit by 0:35: switch to a provider with a free tier.
Checks still failing at 1:40: push what works (never `.env`) and write down the exact error.
