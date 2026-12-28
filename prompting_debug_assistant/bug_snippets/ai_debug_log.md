# AI Debug Log

**AI assistant used**: Claude

**Prompt used for each snippet**:

> This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?

## Bug 1 - bug1.py
**Observed**: `moving_average([10, 20, 30, 40, 50], 3)` returns `[20.0, 30.0]`.
**AI Diagnosis**: `range(len(values) - window)` stops one step too early. A list of 5 values has 5 - 3 + 1 = 3 groups of 3, but the loop runs only 2 times, so the last group is skipped.
**Suggested Fix**: Change the loop to `range(len(values) - window + 1)`.
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected.

## Bug 2 - bug2.py
**Observed**:

```
    for word in text.lower().split()
                                    ^
SyntaxError: expected ':'
```

**AI Diagnosis**: The `for` statement has no colon at the end. Python needs it to know where the header stops and the indented block starts.
**Suggested Fix**: Change the line to `for word in text.lower().split():`.
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected.

## Bug 3 - bug3.js
**Observed**: `median([10, 9, 1])` returns `10` instead of `9`.
**AI Diagnosis**: Without a compare function, `sort()` converts the values to strings. As text, `"10"` comes before `"9"`, so the list becomes `[1, 10, 9]` and the middle value is wrong.
**Suggested Fix**: Use a numeric compare function: `sort((a, b) => a - b)`.
**Alternative Fixes Tested**: `sort((a, b) => a > b)`. It does not work: `median([3, 1, 2])` returns `1` instead of `2`, because the function returns `true` or `false` instead of a negative, zero or positive number.
**Result**: `sort((a, b) => a - b)` works as expected.

## Bug 4 - bug4.js
**Observed**:

```
  const fee = order.delivery.fee;
                             ^
TypeError: Cannot read properties of undefined (reading 'fee')
```

**AI Diagnosis**: The third order has no `delivery` property, so `order.delivery` is `undefined` and reading `.fee` from it throws. `DEFAULT_FEE` is defined but never used.
**Suggested Fix**: Use `order.delivery?.fee ?? DEFAULT_FEE`.
**Alternative Fixes Tested**:
- `order.delivery?.fee` alone: no crash, but the third total is `NaN`.
- `order.delivery?.fee || DEFAULT_FEE`: no crash, but the free delivery order costs `55` instead of `50`, because `||` treats `0` as missing.

**Result**: The version with `??` works as expected.

## Bug 5 - bug5.c
**Observed**: The program prints `3` instead of `15`. GCC also warns: `'sizeof' on array function parameter 'numbers' will return size of 'int *'`.
**AI Diagnosis**: An array passed to a function becomes a pointer. Inside `array_sum`, `sizeof(numbers)` is the size of a pointer (8 bytes), not of the array (20 bytes). The length is computed as 8 / 4 = 2, so only the first two values are added.
**Suggested Fix**: Compute the length in `main`, where `numbers` is still an array, and pass it as a second parameter.
**Alternative Fixes Tested**: None.
**Result**: Fix works as expected and the warning is gone.
