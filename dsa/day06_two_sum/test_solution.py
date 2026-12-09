from solution import two_sum

# cases from the done-check
assert two_sum([2, 7, 11, 15], 9) == [0, 1]
assert two_sum([3, 2, 4], 6) == [1, 2]
assert two_sum([3, 3], 6) == [0, 1]
assert two_sum([1, 2], 10) is None

# empty and single element
assert two_sum([], 0) is None
assert two_sum([5], 10) is None

# negatives, zeros, pair at the end
assert two_sum([-3, 4, 3, 90], 0) == [0, 2]
assert two_sum([0, 4, 3, 0], 0) == [0, 3]
assert two_sum([1, 5, 9, 2], 11) == [2, 3]

print("all tests passed")
