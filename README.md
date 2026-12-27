# Loops

## LoopLab playground

Download [LoopLab.html](LoopLab.html) and open it in a modern browser. It works offline. Explore odd and even numbers, squares, multiplication tables, Fibonacci numbers and factorials. Press **Run** to animate, **Step** to advance once, or drag the slider. Switch between `for`, `while` and `do-while` without losing your step. The trace shows the counter and the next condition check. Try odd numbers with both bounds set to 2 to see why the do-while example needs an outer guard. The console shows output through the current step. CSV export includes every result.

The browser calculates locally in JavaScript and displays matching Java snippets for use inside a method. The playground limits output to 100 steps, Fibonacci to 78 terms and factorials to 20. Run `node tests/looplab.cjs` with Node.js 18+ and a JDK to compare the snippets with the browser calculations.

## Java command line

Print odd numbers in ascending order, one per line. With no arguments, the
program prints 1, 3, 5, 7, 9, 11, 13 and 15, just like the original exercise
in `LOOP.rar`. The editable source is in [Loops.java](src/loopjava/Loops.java).

## Run with JDK 17 or newer

From the repository root, compile once and run the default example.

```sh
javac -d out src/module-info.java src/loopjava/Loops.java
java -cp out loopjava.Loops
```

Supply two whole numbers to choose an inclusive range.

```sh
java -cp out loopjava.Loops -3 4
```

The output is

```text
-3
-1
1
3
```

Both limits must fit in a signed 32-bit integer. An even number by itself
as both limits produces no output. Reversed limits, invalid numbers and
incorrect argument counts produce an error and exit with status 1.

## Run the tests

```sh
javac -d out src/module-info.java src/loopjava/Loops.java tests/loopjava/LoopsTest.java
java -cp out loopjava.LoopsTest
```

## Support the developer

[Donate via Telegram](https://t.me/willinh023) · Message @willinh023 for donation details.
