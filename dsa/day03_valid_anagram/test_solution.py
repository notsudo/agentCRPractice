from solution import is_anagram

# true case
assert is_anagram("listen", "silent") is True
assert is_anagram("anagram", "nagaram") is True

# false case
assert is_anagram("rat", "car") is False
assert is_anagram("hello", "world") is False

# different lengths
assert is_anagram("ab", "abc") is False
assert is_anagram("abc", "ab") is False

# repeated letters
assert is_anagram("aab", "abb") is False
assert is_anagram("aabb", "abab") is True

# empty and single-element
assert is_anagram("", "") is True
assert is_anagram("", "a") is False
assert is_anagram("a", "a") is True
assert is_anagram("a", "b") is False

print("all tests passed")
