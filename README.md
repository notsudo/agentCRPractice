# agentCRPractice

Daily coding practice. Claude writes the problem and the tests. I write the solution.

## How a day works
1. `daily-goal` agent writes `~/Documents/Brain/Notes/SWE by May 2027/SWE today.md` (run `/today`).
2. `daily-problem` agent creates `dsa/dayNN_topic/` (README, stubs, tests).
3. Answer the diagnostic from memory, then write `solution.py`.
4. Run `python test_solution.py` until it prints "all tests passed".
5. Add a line to `progress.md`.

## Layout
- `dsa/` daily DSA exercises
- `rebuilds/` rebuild-X-from-scratch projects
- `templates/day_template/` format the agent copies
- `progress.md` one line per day
