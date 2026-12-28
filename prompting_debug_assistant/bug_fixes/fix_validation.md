# Fix Validation

Every fixed file was run and its output compared with the expected result.

## Bug 1 - bug1_fixed.py
- **Input**: `[10, 20, 30, 40, 50]`, window=3
- **Expected Output**: `[20.0, 30.0, 40.0]`
- **Actual Output**: `[20.0, 30.0, 40.0]` ✅

- **Input**: `[4, 8]`, window=2 (window as long as the list)
- **Expected Output**: `[6.0]`
- **Actual Output**: `[6.0]` ✅

## Bug 2 - bug2_fixed.py
- **Input**: `"Red blue red green Blue red"`
- **Expected Output**: `{'red': 3, 'blue': 2, 'green': 1}`
- **Actual Output**: `{'red': 3, 'blue': 2, 'green': 1}` ✅

- **Input**: `""` (empty text)
- **Expected Output**: `{}`
- **Actual Output**: `{}` ✅

## Bug 3 - bug3_fixed.js
- **Input**: `[3, 1, 2]`
- **Expected Output**: `2`
- **Actual Output**: `2` ✅

- **Input**: `[10, 9, 1]` (failed before the fix)
- **Expected Output**: `9`
- **Actual Output**: `9` ✅

- **Input**: `[1, 2, 10, 30]` (even number of values)
- **Expected Output**: `6`
- **Actual Output**: `6` ✅

## Bug 4 - bug4_fixed.js
- **Input**: items 20 and 10, delivery fee 3
- **Expected Output**: `33`
- **Actual Output**: `33` ✅

- **Input**: item 50, delivery fee 0 (free delivery)
- **Expected Output**: `50`
- **Actual Output**: `50` ✅

- **Input**: item 15, no delivery information (crashed before the fix)
- **Expected Output**: `20`
- **Actual Output**: `20` ✅

## Bug 5 - bug5_fixed.c
- **Input**: `{1, 2, 3, 4, 5}`
- **Expected Output**: `15`, no compiler warning with `gcc -Wall -Wextra`
- **Actual Output**: `15`, no compiler warning ✅

## Manual Tweaks
No manual changes were needed after the suggested fixes. For bugs 3 and 4, the alternative fixes failed these tests and were rejected.
