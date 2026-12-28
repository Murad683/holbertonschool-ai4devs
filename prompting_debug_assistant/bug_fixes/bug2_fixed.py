#!/usr/bin/python3
"""Count how many times each word appears in a text."""


def count_words(text):
    """Return a dictionary of word counts, ignoring case."""
    counts = {}
    for word in text.lower().split():
        if word in counts:
            counts[word] += 1
        else:
            counts[word] = 1
    return counts


if __name__ == "__main__":
    print(count_words("Red blue red green Blue red"))
    print(count_words(""))
