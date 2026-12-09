# Day 07: update a note (`PUT /notes/:id`), ship Notes API v1

## Diagnostic (answer from memory BEFORE any docs, code or help)
A client sends `PUT /notes/3` with body `{}` and note 3 exists. Which status code should come back, and why? What changes if note 3 doesn't exist?



Write your answer here before coding. Wrong is fine. Correct it after the build in your own words.

**My answer (before coding):**
In that case there should be a 404 error if the note doesn't exist 200 if succesful

**Correction (after the build):**

If the text is empty or not a string it will return 400
It will return 404 if there is no matching id
It will return 200 if successful update
So PUT /notes/3 with {} gets a 400 even if note 3 exists, because my route checks the body before it looks up the id. If note 3 doesn't exist it's still 400, since the body check runs first. 404 only happens when the body is good and the id is missing.

## Before the timer (5 min, not counted)
Day 06 Two Sum is solved but not logged or committed. Add it to `progress.md` and the log, then commit and push it on its own branch first.

## Problem
Add `PUT /notes/:id` to `dsa/day02_notes_api/server.js`, then ship the API as a finished project.
- The route replaces a note's `text`.
- Success: respond 200 with the updated note as JSON.
- `text` missing or not a non-empty string: respond 400 with a JSON error.
- Unknown id: respond 404 with a JSON error.
- Update the notes API README (`../day02_notes_api/README.md`) with run steps and one `curl` example for each route: GET, POST, DELETE and PUT.
- Leave `test_server.js` and `test_delete.js` unchanged.

## Files in this folder
| Usual name | Here | Purpose |
|------------|------|---------|
| `solution.py` | `update_route.js` | Stub and contract. Your working code goes in `../day02_notes_api/server.js` |
| `test_solution.py` | `test_update.js` | Checks for today's goal, run against the Day 02 server |

## Run the tests
Terminal 1, from `dsa/day02_notes_api/` (restart before every test run):

    node server.js

Terminal 2, from the same folder:

    node ../day07_notes_update/test_update.js

Each test file needs its own fresh server. Restart between `test_update.js`, `test_server.js` and `../day05_notes_delete/test_delete.js`.

## Done when (all must be true)
- [ ] The diagnostic is written before coding and corrected afterward in your own words
- [ ] `test_update.js` passes on a fresh server and covers 200, 400 and 404
- [ ] `test_server.js` (Day 02) and `test_delete.js` (Day 05) still pass on a fresh server
- [ ] The README has run steps and a working `curl` line for all 4 routes. Run each one and paste its real output
- [ ] A Day 07 line is in `progress.md`, and the PR is merged into main

## Time box
2 hours hard stop.

| Time | Work |
|------|------|
| 0:00-0:10 | diagnostic and a reread of the current server.js |
| 0:10-1:10 | build the PUT route until test_update.js passes |
| 1:10-1:30 | rerun all three test files on fresh servers |
| 1:30-1:50 | README with curl examples |
| 1:50-2:00 | progress.md, PR, merge |

If the route passes at 1:50 but the README isn't done, merge what works and log PARTIAL with what's missing. Don't add time.
