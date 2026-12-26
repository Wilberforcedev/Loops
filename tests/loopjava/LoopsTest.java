package loopjava;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.Arrays;

public class LoopsTest {
    public static void main(String[] args) {
        check(0, "1\n3\n5\n7\n9\n11\n13\n15\n");
        check(0, "3\n5\n7\n", "2", "8");
        check(0, "-3\n-1\n1\n3\n", "-3", "3");
        check(0, "", "0", "0");
        check(0, "7\n", "7", "7");
        check(0, "2147483647\n", "2147483646", "2147483647");
        check(0, "-2147483647\n", "-2147483648", "-2147483647");
        check(1, "", "8", "2");
        check(1, "", "one", "15");
        check(1, "", "1", "2147483648");
        check(1, "", "3");
        check(1, "", "1", "3", "5");
        System.out.println("All checks passed.");
    }

    private static void check(int status, String expected, String... args) {
        var output = new ByteArrayOutputStream();
        var errors = new ByteArrayOutputStream();
        int actual = Loops.run(args, new PrintStream(output), new PrintStream(errors));
        if (actual != status || !expected.equals(output.toString().replace("\r\n", "\n"))
                || (status == 0) != (errors.size() == 0)) {
            throw new AssertionError("Failed for " + Arrays.toString(args)
                    + " with output " + output + " and errors " + errors);
        }
    }
}
