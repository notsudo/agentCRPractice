from solution import is_valid

# cases from the done-check
assert is_valid("()[]{}") is True
assert is_valid("{[]}") is True
assert is_valid("([)]") is False
assert is_valid("(") is False
assert is_valid("]") is False
assert is_valid("") is True

# wrong type, wrong order
assert is_valid("(]") is False
assert is_valid(")(") is False

# longer strings
assert is_valid("{[()()]}[]") is True
assert is_valid("(()") is False
assert is_valid("())") is False

print("all tests passed")
