# Bug Descriptions

## Bug 1 - bug1.py
**Intended Behavior**: Return the average of every consecutive group of `window` numbers. For `[10, 20, 30, 40, 50]` and a window of 3, the result should be `[20.0, 30.0, 40.0]`.
**Issue Type**: Off-by-one error.
**Notes**: The last group is always missing. When the window is as long as the list, the result is empty.

## Bug 2 - bug2.py
**Intended Behavior**: Count how many times each word appears in a text, ignoring case, and return the counts in a dictionary.
**Issue Type**: Syntax error.
**Notes**: The file does not run at all. Python stops with `SyntaxError: expected ':'` before executing any line.

## Bug 3 - bug3.js
**Intended Behavior**: Return the median of a list of numbers. For `[10, 9, 1]` the result should be `9`.
**Issue Type**: Logical error (misuse of a library function).
**Notes**: There is no error message. The function returns `10` for `[10, 9, 1]`, but gives the right answer for many other lists.

## Bug 4 - bug4.js
**Intended Behavior**: Add up the prices of an order and its delivery fee. A fee of `0` means free delivery. If the order has no delivery information, the default fee of `5` applies.
**Issue Type**: Runtime exception.
**Notes**: The first two orders work. The third one crashes with a `TypeError` because it has no `delivery` property.

## Bug 5 - bug5.c
**Intended Behavior**: Return the sum of all the values of an integer array. For `{1, 2, 3, 4, 5}` the result should be `15`.
**Issue Type**: Misuse of data types (array and pointer confusion).
**Notes**: The program compiles and prints `3`. Only the first two values are added on a 64-bit machine.
