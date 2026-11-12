from solution import reverse_string, has_duplicate

# reverse_string
assert reverse_string("") == ""
assert reverse_string("a") == "a"
assert reverse_string("abc") == "cba"
assert reverse_string("hello") == "olleh"
assert reverse_string("ab cd") == "dc ba"
assert reverse_string("racecar") == "racecar"

# has_duplicate
assert has_duplicate([]) is False
assert has_duplicate([7]) is False
assert has_duplicate([1, 2, 3, 4]) is False
assert has_duplicate([1, 2, 3, 1]) is True
assert has_duplicate([0, 0]) is True
assert has_duplicate([-1, 5, -1]) is True
assert has_duplicate([1, 2, 3, 4, 5, 6, 7, 8, 9, 9]) is True

print("all tests passed")
