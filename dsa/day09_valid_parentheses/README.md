# Day 09: Valid Parentheses

## Diagnostic (answer from memory BEFORE any code, docs or help)
`([)]` has one opener and one closer of each type, so the counts match, but it is invalid. When you reach the `)`, what do you need to know about the characters before it to reject the string?

Wrong is fine. Correct it after you solve it, in your own words.

**My answer (before coding):**
You want to know that it is the same variable like if its a parenthesis you want it to be the opening parentheses


**Correction (after the build, written by Claude):**
Matching the type is only half of it. The `)` has to match the most recently opened bracket that is still open. In `([)]` that is `[`, so the string is invalid even though there is a `(` earlier. A stack (a Python list) keeps the open brackets in order, with the newest on top.


## Problem
Solve Valid Parentheses in Python in `solution.py`.

- `is_valid(s)` returns `True` if every bracket is closed by the same type in the right order, otherwise `False`.
- `s` contains only `()[]{}`. It can be empty.

## Complexity
- Time: O(n), because the loop visits each character once and each append, pop and dict lookup is O(1).
- Space: O(n), because a string of only openers like `((((` puts every character on the stack.

## Done when
- [ ] Diagnostic written before coding, corrected after in your own words
- [x] `python3 test_solution.py` in this folder prints "all tests passed"
- [x] These cases give these results:
  - `is_valid("()[]{}")` -> `True`
  - `is_valid("{[]}")` -> `True`
  - `is_valid("([)]")` -> `False`
  - `is_valid("(")` -> `False`
  - `is_valid("]")` -> `False`
  - `is_valid("")` -> `True`
- [x] Time and space complexity stated above, with one sentence of why for each
- [x] A Day 09 line is in `progress.md`
- [ ] Branch pushed with a PR open

## Time box
1 hour hard stop (FedEx day).

| Time | Task |
|------|------|
| 0:00-0:05 | Diagnostic |
| 0:05-0:15 | Trace `{[]}` and `([)]` on paper, one character at a time |
| 0:15-0:45 | Write `is_valid` until the tests pass |
| 0:45-0:52 | Complexity and corrected diagnostic |
| 0:52-1:00 | `progress.md`, push, open the PR |

If you are stuck at 0:30, ask for one small hint, not the solution. If tests still fail at 0:45, push what you have and log PARTIAL with the failing case. Don't add time. No stretch task today.

## Sudo content angle
On camera, show `([)]`, explain why counting brackets says it's fine, then run your code and show it return False.
