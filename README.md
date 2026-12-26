# Loops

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
