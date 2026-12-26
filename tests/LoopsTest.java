package loopjava;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;

public class LoopsTest {
    private static void check(String expected, String... args) {
        var stdout = new ByteArrayOutputStream();
        var stderr = new ByteArrayOutputStream();
        int status = Loops.run(args, new PrintStream(stdout), new PrintStream(stderr));
        String output = stdout.toString().replace("\r\n", "\n");
        boolean valid = expected == null
            ? status == 2 && output.isEmpty() && stderr.size() > 0
            : status == 0 && output.equals(expected) && stderr.size() == 0;
        if (!valid) throw new AssertionError(String.join(" ", args) + ": " + output + stderr);
    }

    public static void main(String[] args) {
        check("1\n3\n5\n7\n9\n11\n13\n15\n");
        check("-3\n-1\n1\n", "-4", "2");
        check("2\n0\n-2\n", "3", "-2", "EVEN");
        check("0\n1\n2\n", "0", "2", "all");
        check("", "2", "2", "odd");
        check("2147483647\n", "2147483646", "2147483647");
        check("-2147483648\n", "-2147483647", "-2147483648", "even");
        check(null, "-2147483648", "2147483647");
        check(null, "0", "100000", "all");
        check(null, "2147483648", "1");
        check(null, "2");
        check(null, "1", "3", "invalid");
        System.out.println("All checks passed.");
    }
}
