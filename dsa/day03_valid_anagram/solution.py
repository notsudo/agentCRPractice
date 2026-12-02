# Diagnostic answer (from memory, before coding):
# If im not mistake it would be o(n) to check in a list since you iterate throw it but to check if something is in a dictionary with a key it would be o(1)
# but with a list you would have to loop through it with two nest loops to compare
# A dictionary uses the key runs it through a hash function which retrieves it position a list does not have a key making it go through reach individual element

# Time O(n): one pass over each string (lengths are equal after the early check).
# Space O(k): k = distinct characters, at most n. Each dict maps a character to how many times it appears.
def is_anagram(s, t):
    count_s = {}
    count_t = {}

    """Return True if t uses exactly the same letters as s with the same counts, else False.

    Use a dict of counts. No sorted(), no Counter.
    """
    if len(s) != len(t):
        return False

    for char in s:
        if char in count_s:
            count_s[char] += 1
        else:
            count_s[char] = 1

    for char in t:
        if char in count_t:
            count_t[char] += 1
        else:
            count_t[char] = 1

    return count_s == count_t
