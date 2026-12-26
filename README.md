# Loops

Explore a Java `for` loop. The original example prints the odd numbers from 1 through 15, one per line.

## Try the visual explorer

Download the project and open [docs/index.html](docs/index.html) in a browser. Keep the three files in `docs` together. No server or Java installation is needed.

Change either endpoint or choose Odd, Even or All for a live preview. **Play** animates the loop at 0.5× to 4× speed. Pause, drag the slider or use **Back** and **Next** to inspect the running sum and the next condition. **Restart** returns to the first printed value. **Show full output** restores the complete sequence.

Switch between `for` and `while` to compare the same loop in two forms. **Copy code** copies the snippet to paste inside a Java method. The browser calculates results locally in JavaScript and limits the preview to 500 numbers.

## Run the Java program

From the project root with JDK 17 or newer installed, run

```sh
javac -d out src/module-info.java src/loopjava/Loops.java
java -cp out loopjava.Loops
java -cp out loopjava.Loops 6 -2 even
```

The second example prints 6, 4, 2, 0 and −2. Supply two signed 32-bit integer endpoints and an optional mode (`odd` by default, `even` or `all`). A range with no matches prints nothing. Invalid arguments or more than 100,000 results give an error with exit code 2 before printing any numbers.

## Run the regression tests

```sh
javac -d out src/module-info.java src/loopjava/Loops.java tests/LoopsTest.java
java -cp out loopjava.LoopsTest
```

For optional browser tests, compile Java first, install Python Playwright and its Chromium browser, then run `python tests/browser.py` from the project root.

The original Eclipse project and its compiled files remain in `LOOP.rar` for reference. Use `src` for development.

## Support the developer

[Donate via Telegram](https://t.me/willinh023) · Message @willinh023 for donation details.
