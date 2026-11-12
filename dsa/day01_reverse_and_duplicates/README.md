# Day 01: reverse a string and detect duplicates

## Diagnostic (answer from memory BEFORE any code)
"You have a list of numbers. How would you find out whether any number appears twice, and what does a Python set or dict give you that a list does not?" Write your answer in 2-3 sentences first.

Okay so to find whether any number appears twice u need to iterate through the list and keep track of unique elements. A python set is a data structure that doesn't allow duplicates so when you are iterating and adding to the set that will only hold unique values you can there for check if the number is in the set already to know its a duplicate for a dictionary you hold the key and value pairs so you could add the corresponding element and its index to be kept tracked in.

A set or Dict gives 0(1) lookup instead of 0(n) for a list so the whole loop is 0(n)


## Problem
Write two functions in `solution.py`, from scratch:
1. `reverse_string(s)` - return the reversed string, without using `s[::-1]` or `reversed()`.
2. `has_duplicate(nums)` - return True if any value appears twice, using a set or dict (O(n), not nested loops).

## Done when
- [ ] both functions exist in `solution.py`
- [ ] all asserts pass (4+ per function, including empty and single-element input) and `python test_solution.py` prints "all tests passed"
- [ ] pushed to a GitHub repo

Note: today.md calls the file `dsa_day1.py`. In this repo that maps to `solution.py` (functions) and `test_solution.py` (asserts) in this folder.

## Time box
2 hours max. If stuck 25 minutes on one function, write brute force, get it passing, move on.
