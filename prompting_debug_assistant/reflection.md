# Reflection on AI-Assisted Debugging

## Introduction
This project used an AI assistant, Claude, to debug five short programs in Python, JavaScript and C. Each one had a different kind of problem: an off-by-one error, a syntax error, a logical error, a runtime exception and a misuse of data types. Every suggested fix was run and compared with an expected result before it was accepted. The goal was to see where AI really helps and where its answers need checking.

## AI Strengths
The easiest bugs were the ones with a clear error message. For `bug2.py`, Python already said `SyntaxError: expected ':'`, so the diagnosis was immediate. The crash in `bug4.js` was also easy to locate, because the stack trace pointed at the exact line.

The AI was most useful for explaining causes. In `bug5.c`, the program printed `3` instead of `15`. The AI explained that an array becomes a pointer inside a function, so `sizeof(numbers)` returns 8 bytes and not 20. That explanation is worth more than the fix, because it applies to every C function that receives an array.

## AI Weaknesses
The hardest bug was `bug3.js`, because nothing crashed. The median was simply wrong for some lists. The first test values even gave correct results with the broken code, so the bug stayed hidden until the list `[10, 9, 1]` was tried.

A fix that looks right can also be wrong. For `bug4.js`, this version stops the crash:

```js
const fee = order.delivery?.fee || DEFAULT_FEE;
```

However, it charges 55 instead of 50 when delivery is free, because `||` treats `0` as a missing value. Only the version with `??` passed all the tests. For this reason, my trust in AI suggestions is good but conditional: high for syntax errors, lower when the result depends on the meaning of the data.

## Human Role
The AI can read the code, but it does not know what the program is supposed to do unless somebody says so. Nothing in the crash message of `bug4.js` says that a fee of `0` means free delivery. That is a business rule, and a person has to state it and test it. Choosing good test cases matters just as much, since weak tests would have accepted the wrong fix for two of the five bugs.

## Conclusion
AI made the process faster overall, mainly by shortening the time between seeing an error and understanding it. Testing still took its own time, and it was the step that separated the correct fixes from the ones that only looked correct. In real projects, I see AI as a quick first reader of the code. It proposes a cause and a solution, while the developer defines the expected behavior, checks the edge cases and stays responsible for the final result.
