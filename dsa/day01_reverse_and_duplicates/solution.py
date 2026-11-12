def reverse_string(s):
    """Return s reversed as a new string.

    Do not use s[::-1] or reversed().
    Example: "abc" -> "cba"; "" -> "".
    """
    new_string = ""
    for i in range(len(s) - 1, -1, -1):
        new_string = new_string + s[i]
    return new_string



def has_duplicate(nums):
    """Return True if any value appears more than once in nums, else False.

    Must run in O(n) using a set or dict (no nested loops).
    Example: [1, 2, 1] -> True; [] -> False.
    """

    seen = set()

    for n in nums:
        if n in seen:
            return True
        else:
            seen.add(n)
    return False
