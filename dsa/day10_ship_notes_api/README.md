# Day 10: put the notes API online

## Diagnostic (answer from memory BEFORE any docs, code or help)
On your laptop you choose the port your server listens on. When a hosting company runs your server, who chooses the port, and how does your code find out which one it is?

Write your answer here before coding. Wrong is fine. Correct it after the deploy works, in your own words.

**My answer (before coding):**
Alright so you choose the port by setting a port number in your code and the hosting provider usally sets a port to hold you source code



**Correction (after the deploy):**



## Problem
Deploy the notes API as a free web service on Render, so anyone can call it from a URL. The routes stay as they are.
- Change `../day02_notes_api/server.js` so it runs on Render and still uses its current port on your laptop.
- Add a `start` script to `../day02_notes_api/package.json` that runs the server.
- Point the Render service at `dsa/day02_notes_api` and your Day 10 branch.

Use fake notes only: the URL is public. Notes are kept in memory, so they disappear when the server restarts. That is fine today.

## Files
| File | Purpose |
|------|---------|
| `../day02_notes_api/server.js`, `../day02_notes_api/package.json` | Your code change goes here. There is no stub today |
| `test_live.js` | Checks the status codes against the URL you pass in |

## Run the tests
Local: from `dsa/day02_notes_api/`, start the server with your new script in terminal 1. Restart it before each test file.

    npm start

Terminal 2, same folder, one file per fresh server:

    node test_server.js
    node ../day05_notes_delete/test_delete.js
    node ../day07_notes_update/test_update.js

Live, from the repo root, once the deploy works:

    node dsa/day10_ship_notes_api/test_live.js <your live URL>

`test_live.js` deletes the note it creates and does not need a fresh server. It does not replace the `curl` calls below.

## Live URL



## curl results
Run each call with `curl -i` against the live URL. The examples in `../day02_notes_api/README.md` are a starting point.

| Call | Expected | Command | Status I got |
|------|----------|---------|--------------|
| POST a note | 201 | | |
| GET the list and see the note | 200 | | |
| PUT that note with good text | 200 | | |
| PUT that note with bad text | 400 | | |
| DELETE that note | 204 | | |
| DELETE it again | 404 | | |

## Done when (all must be true)
- [ ] The diagnostic is written before coding and corrected afterward in your own words
- [ ] The three existing notes API tests still pass locally, each on a fresh server
- [ ] The `curl` table above is filled in from the live URL and every status matches
- [ ] The live URL is in this README
- [ ] A Day 10 line is in `progress.md`, and the branch is pushed with a PR open

## Time box
2 hours hard stop.

| Time | Work |
|------|------|
| 0:00-0:10 | diagnostic |
| 0:10-0:35 | server change and start script, then the local tests |
| 0:35-0:45 | commit and push the branch |
| 0:45-1:20 | create the Render service and get the first successful deploy |
| 1:20-1:45 | run the curl calls and paste the results |
| 1:45-2:00 | corrected diagnostic, progress.md, open the PR |

If the deploy is still failing at 1:20, read the last error in the Render log and ask for one small hint. If it still fails at 1:45, push what you have and log PARTIAL with the exact error line. Don't add time. No stretch task today.
