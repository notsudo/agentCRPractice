# Progress

| Date | Day | Topic | Result | Notes |
|------|-----|-------|--------|-------|
| 2026-11-12 | day01 | Reverse string and duplicate check | PASS | Reverse via range loop and has_duplicate via set in O(n); needed hints on starting and on running tests. |
| 2026-11-13 | day02 | Notes API (REST) | INCOMPLETE | Started, not finished or pushed. |
| 2026-12-01 | day03 | Valid anagram (dict counts) | PASS | Compared two character-count dicts after a length check; unsure about dict vs list lookup cost and how to state time/space complexity. |
| 2026-12-03 | day04 | First LLM API call (raw fetch) | PASS | Wrote ask.js with step-by-step hints and explanations; struggled with reading the nested response and printing errors; Claude edited README wording; Day 02 gate not rerun. |
| 2026-12-04 | day05 | Delete a note (DELETE /notes/:id) | PASS | Added the DELETE route with findIndex and splice plus a counter for unique ids, with help; test_delete.js and the Day 02 test_server.js both passed on fresh servers; unsure about 0 being falsy and the success/missing status codes; README diagnostic correction written by Claude. |
| 2026-12-05 | day06 | Two sum (one-pass dict) | PASS | One pass storing number -> index and checking target - n before adding, so [3, 3] works; all 9 asserts passed; diagnostic had the diff right but not what to store; README correction and complexity written by Claude. |
| 2026-12-09 | day07 | Update a note (PUT /notes/:id) | PASS | Wrote the PUT route (body check, then findIndex, 200/400/404); test_update.js, test_server.js and test_delete.js all passed on fresh servers; hit a missing success response (test hung) and an unquoted typeof string (500, fixed line shown by Claude); diagnostic's last line and README PUT curl written by Claude; PR not opened or merged yet. |
| 2026-12-10 | day08 | Terminal chat with memory (raw fetch) | PASS | Wrote the readline loop, exit check, contents array and user push with step-by-step hints; tripped on exit codes vs HTTP status, block scope and the steps API request shape (400); Claude wrote the final two push lines and README correction; real chat remembered the name, PR merged. |
| 2026-12-12 | day09 | Valid parentheses (stack) | PASS | Pushed openers on a list and compared each closer to the top through an opener -> closer dict; all 11 asserts passed; needed step-by-step hints on the stack idea, append, the empty-stack check and the final return (Claude showed that line); diagnostic had same type but not most recent; README correction and complexity written by Claude. |
