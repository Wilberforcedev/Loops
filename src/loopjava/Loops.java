package loopjava;

import java.io.PrintStream;

public class Loops {
    public static void main(String[] args) {
        int status = run(args, System.out, System.err);
        if (status != 0) {
            System.exit(status);
        }
    }

    static int run(String[] args, PrintStream out, PrintStream err) {
        int start = 1;
        int end = 15;
        if (args.length == 2) {
            try {
                start = Integer.parseInt(args[0]);
                end = Integer.parseInt(args[1]);
            } catch (NumberFormatException e) {
                err.println("Enter two whole numbers in the 32-bit integer range.");
                return 1;
            }
        } else if (args.length != 0) {
            err.println("Usage: java -cp out loopjava.Loops [start end]");
            return 1;
        }

        if (start > end) {
            err.println("Start must be less than or equal to end.");
            return 1;
        }

        // A long counter can step past Integer.MAX_VALUE without wrapping.
        long firstOdd = start % 2 == 0 ? start + 1L : start;
        for (long number = firstOdd; number <= end; number += 2) {
            out.println(number);
        }
        return 0;
    }
}
