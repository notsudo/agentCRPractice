def two_sum(nums, target):
    """Return [i, j], i < j, where nums[i] + nums[j] == target, or None if no pair exists.

    The same element cannot be used twice.
    """
    seen = {}
    for i,n in enumerate(nums):
        diff = target - n

        if diff in seen:
            return [seen[diff], i]
        seen[n] = i

    return None
