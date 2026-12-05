# Day 05: delete a note (`DELETE /notes/:id`)

## Gate (first 10 minutes)
In `dsa/day02_notes_api/`, start a fresh `node server.js`, then run `node test_server.js` in a second terminal.
- "all tests passed": note the rerun in `progress.md` and continue.
- Anything else: today's goal becomes only fixing that failure and pushing. Skip the rest.

## Diagnostic (answer from memory BEFORE any docs, code or help)
Your server assigns `id: notes.length + 1`. If notes can be deleted, what can go wrong? Also, what status code should a successful delete return, and what about deleting an id that does not exist?

Write your answer in the Day 02 README (`../day02_notes_api/README.md`) first. Wrong is fine. Correct it after the build.

## Problem
Add `DELETE /notes/:id` to `dsa/day02_notes_api/server.js` and ship it.
- Existing note: remove it, respond 204 with no body.
- Unknown id: respond 404 with a JSON error.
- Ids stay unique after deletes.
- No database, auth or other new routes. Leave `test_server.js` unchanged.

## Files in this folder
| Usual name | Here | Purpose |
|------------|------|---------|
| `solution.py` | `delete_route.js` | Stub and contract. Your working code goes in `../day02_notes_api/server.js` |
| `test_solution.py` | `test_delete.js` | Checks for today's goal, run against the Day 02 server |

## Run the tests
Terminal 1, from `dsa/day02_notes_api/` (restart before every test run):

    node server.js

Terminal 2, from the same folder:

    node ../day05_notes_delete/test_delete.js

Each test file needs its own fresh server. Restart between `test_delete.js` and `test_server.js`.

## Done when (all on a freshly started server)
- [ ] Diagnostic answered before coding, then corrected after
- [ ] POST two notes, then `curl -i -X DELETE localhost:3000/notes/1` returns 204
- [ ] The same DELETE again returns 404, and `GET /notes/1` returns 404
- [ ] POST a third note: `GET /notes` shows exactly two notes with different ids
- [ ] Restart the server: `node test_server.js` prints "all tests passed"
- [ ] Day 02 README lists the DELETE curl command. Committed and pushed
- [ ] Restart the server: `test_delete.js` prints "all tests passed"

## Time box
2 hours hard stop, gate included.

| Time | Work |
|------|------|
| 0:00-0:10 | gate |
| 0:10-0:20 | diagnostic |
| 0:20-1:10 | DELETE route, then ids |
| 1:10-1:35 | run the done checks |
| 1:35-2:00 | README, commit, push |

If checks are still failing at 1:35, push only what works, and write the exact failing command and output in the Day 02 README.
