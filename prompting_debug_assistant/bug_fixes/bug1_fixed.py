#!/usr/bin/python3
"""Compute the moving average of a list of numbers."""


def moving_average(values, window):
    """Return the average of every consecutive group of `window` values."""
    averages = []
    for start in range(len(values) - window + 1):
        group = values[start:start + window]
        averages.append(sum(group) / window)
    return averages


if __name__ == "__main__":
    temperatures = [10, 20, 30, 40, 50]
    print(moving_average(temperatures, 3))
    print(moving_average([4, 8], 2))
