# Day 06: Two Sum

## Diagnostic (answer from memory BEFORE any code, docs or help)
You are looking for two numbers in a list that add up to `target`. While standing on one number, what are you looking for, what could you store so you find it without a second loop, and what are the time and space costs?

Wrong is fine. Correct it after the build, in your own words.

**My answer (before coding):**
When you are at one number you would be looking for the difference so it would be diff = target - n


**Correction (after the build):**
I had the first part right, you look for diff = target - n. What I was missing is what to store. Keep a dict of number -> index for everything you already walked past. Then checking if diff is in there is one lookup, not a second loop. Check before you add the current number, so the same element never gets used twice (that's why [3, 3] works).


## Problem
Solve Two Sum in Python in `solution.py`.

- `two_sum(nums, target)` returns the indices of the two numbers that add to `target`, smaller index first, as a list, or `None` if there is no pair.
- One pass over the list, using a dict. No nested loops.
- The same element cannot be used twice.

## Complexity
- Time: O(n). One pass over the list, and each dict lookup and insert is O(1) on average.
- Space: O(n). In the worst case there's no pair, so every number ends up in the dict.

## Done when
- [ ] Diagnostic written before coding, corrected after in your own words
- [ ] `python test_solution.py` in this folder prints "all tests passed"
- [ ] These cases give these results:
  - `two_sum([2, 7, 11, 15], 9)` -> `[0, 1]` (index 0 is a real answer, not "not found")
  - `two_sum([3, 2, 4], 6)` -> `[1, 2]`
  - `two_sum([3, 3], 6)` -> `[0, 1]`
  - `two_sum([1, 2], 10)` -> `None`
- [ ] Time and space complexity stated above, with one sentence of why for each
- [ ] A Day 06 line is in `progress.md`
- [ ] Committed and pushed

## Time box
2 hours hard stop (FedEx day).

| Time | Task |
|------|------|
| 0:00-0:15 | Folder setup and diagnostic |
| 0:15-1:15 | Solve |
| 1:15-1:35 | Run done-checks |
| 1:35-2:00 | README, `progress.md`, commit, push |

If tests still fail at 1:35, push what you have and write the failing input and output in this README. The day counts as not finished.

## Sudo content angle
On camera, trace `[3, 2, 4]` with target 6 and show what is in the dict at each step, then run the tests.
