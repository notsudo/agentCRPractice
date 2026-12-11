# Day 08: terminal chat with memory (`chat.js`, raw `fetch`)

## Diagnostic (answer from memory BEFORE any docs, code or help)
If you run your Day 04 fetch twice in a row, does Gemini remember the first question on the second call? If it doesn't, what exactly do you have to send on the second call so that it does?

Write your answer here before coding. Wrong is fine. Correct it after the build in your own words.

**My answer (before coding):**
It does not i believe if you are doing an api call i think it would if there was a context window

I would pass the chat answer into the new prompt



**Correction (after the build):** _(written by Claude)_
No. Every API call starts fresh, so Gemini has no memory between calls. To make it remember, you keep a `contents` array and send the whole conversation every time: every earlier user line and every earlier model reply, in order, plus the new line. The memory lives in your array, not in Gemini.


## Problem
Build `chat.js` with raw `fetch` and no SDK. Start by copying your Day 04 `../day04_llm_call/ask.js` code into it yourself. It runs as a loop:
- Read a line from the terminal and push it into a `contents` array as a `user` turn.
- Send the whole array, then print the reply text and that turn's token total.
- Push the reply back into the array as a `model` turn, and repeat until you type `exit`.
- Keep Day 04's checks for a missing key and a non-2xx response.

### What the tests expect
- The key is read from `LLM_API_KEY`. The missing-key message contains the word "key", and no API call is made.
- A non-2xx response prints the status code and error body and exits non-zero.
- Typing `exit` ends the program with exit code 0.
- Each reply prints its text (not the raw JSON), the word "token" and that turn's total.
- Each request contains every earlier user line and model reply, in order.

## Files in this folder
| Usual name | Here | Purpose |
|------------|------|---------|
| `solution.py` | `chat.js` | Stub and contract. Your code goes here |
| `test_solution.py` | `test_chat.js` | Offline checks with a fake `fetch`, no API key needed |

## Run
Tests, from this folder (no key, no network):

    node test_chat.js

Real chat: put `LLM_API_KEY=your_key` in a `.env` in this folder (`.env` is already in `.gitignore`), then:

    node --env-file=.env chat.js

## Transcript (paste the real run here)
Type `My name is Sudo`, then `What is my name?`, then at least one more line, then `exit`.

```
> My name is Sudo
Nice to meet you, Sudo! How can I help you today?
Total tokens: 21
> What is my name?
Your name is Sudo!
Total tokens: 34
> Say it one more time.
Sudo!
Total tokens: 45
> exit
```

**Why the token total grows (your own words):** _(written by Claude)_
Each call re-sends the whole conversation so far, so the input gets longer every turn and the token total climbs even when the replies are short.


## Done when (all must be true)
- [x] The diagnostic is written before coding and corrected afterward in your own words
- [x] You type `My name is Sudo` and then `What is my name?`, and the second reply contains "Sudo". The real transcript is pasted above
- [x] Each reply prints its token total, and the transcript shows the total growing across at least 3 turns, plus one line on why it grows
- [x] `exit` ends with exit code 0. A run with no API key prints an error and exits non-zero (`echo $?`)
- [x] `node test_chat.js` prints "all tests passed"
- [ ] A Day 08 line is in `progress.md`, and the PR is merged into main

## Time box
2 hours hard stop.

| Time | Work |
|------|------|
| 0:00-0:10 | diagnostic and a reread of ask.js |
| 0:10-1:10 | build the loop until check 2 passes |
| 1:10-1:30 | token totals plus the exit and missing-key checks |
| 1:30-1:50 | README transcript and the "why it grows" line |
| 1:50-2:00 | progress.md, PR, merge |

If memory works at 1:50 but the token totals don't print yet, merge what works and log PARTIAL with what's missing. Don't add time.
