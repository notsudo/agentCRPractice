# Day 03: Valid Anagram (hash maps)

## Diagnostic (answer from memory BEFORE any code)
You need to check "is x in this collection?" many times. What does each check cost with a list, and with a set or dict? Why is one faster?

Write your answer as a comment at the top of `solution.py`, before you code.

## Problem
Solve Valid Anagram in Python from scratch, using a dict to count characters.

- Function: `is_anagram(s, t)` returns True if `t` uses exactly the same letters as `s`, with the same counts, else False.
- Use a dict of counts. No `sorted()`, no `Counter`.
- Add one comment above the function stating its time complexity and what the dict stores.

## Done when
- [ ] Diagnostic answered in writing before you code
- [ ] all asserts pass and `python test_solution.py` prints "all tests passed" (you ran it yourself in the terminal)
- [ ] One comment above the function: time complexity and what the dict stores
- [ ] Committed and pushed

## Time box
2 hours max (FedEx day). If it is not passing at 1h30, push what you have and log exactly where you got stuck. Smaller is fine, bigger is not. If stuck 25 minutes on one function, write brute force, get it passing, move on.
