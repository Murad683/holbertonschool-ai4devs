# Bug Reports

## Bug Report - bug1.py
- **Summary**: The moving average leaves out the last group of values.
- **Root Cause**: Off-by-one error. A list of `n` values has `n - window + 1` groups, but the loop used `range(len(values) - window)`.
- **Resolution**: Changed to `range(len(values) - window + 1)`. AI suggestion, no manual edits.
- **Lesson Learned**: Count the expected number of loop turns by hand, and test the case where the window is as long as the list.

## Bug Report - bug2.py
- **Summary**: The file does not run and stops with a `SyntaxError`.
- **Root Cause**: The colon at the end of the `for` line was missing.
- **Resolution**: Added the colon: `for word in text.lower().split():`. AI suggestion, no manual edits.
- **Lesson Learned**: Read the error message first. Python shows the exact line and what it expected.

## Bug Report - bug3.js
- **Summary**: The median is wrong for some lists, with no error message.
- **Root Cause**: `sort()` without a compare function sorts numbers as strings, so `10` comes before `9`.
- **Resolution**: Changed to `sort((a, b) => a - b)`. AI suggestion, no manual edits. The alternative `a > b` was tested and rejected.
- **Lesson Learned**: A correct result can hide a bug. `[1, 2, 10, 30]` gives `6` both before and after the fix, so tests need values with different numbers of digits.

## Bug Report - bug4.js
- **Summary**: The program crashes on orders without delivery information.
- **Root Cause**: The code read `order.delivery.fee` without checking that `order.delivery` exists.
- **Resolution**: Changed to `order.delivery?.fee ?? DEFAULT_FEE`. `?.` returns `undefined` instead of crashing when `delivery` is missing, and `??` then applies the default fee. AI suggestion, no manual edits. The alternative with `||` was tested and rejected. After the fix, the three orders give `33`, `50` and `20` as expected.

```diff
-  const fee = order.delivery.fee;
+  const fee = order.delivery?.fee ?? DEFAULT_FEE;
```

- **Lesson Learned**: Stopping the crash is not enough. With `||` the program also runs, but it charges `5` for free delivery, because `0` counts as a missing value.

## Bug Report - bug5.c
- **Summary**: The sum of `{1, 2, 3, 4, 5}` is `3` instead of `15`.
- **Root Cause**: An array parameter is a pointer in C, so `sizeof(numbers)` gives the size of the pointer and the computed length is 2.
- **Resolution**: Computed the length in `main`, where `numbers` is still an array, and passed it to `array_sum` as a second parameter. AI suggestion, no manual edits. After the fix, the program prints `15` and GCC gives no warning.

```diff
-int array_sum(int numbers[])
+int array_sum(int numbers[], size_t length)
```

- **Lesson Learned**: Always pass the length together with the array, and do not ignore compiler warnings. GCC pointed at the exact line.
