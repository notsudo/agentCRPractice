def is_valid(s):
    """Return True if every bracket in s is closed by the same type in the right order, otherwise False.

    s contains only the characters ()[]{} and can be empty.
    """
    open_close ={
        "(": ")",
        "[": "]",
        "{": "}"
    }
    stack = []
    for char in s:
        if char in open_close:
            stack.append(char)
        else:
            if not stack:
                return False
            if open_close[stack[-1]] == char:
                stack.pop()
            else:
                return False
    return len(stack) == 0
