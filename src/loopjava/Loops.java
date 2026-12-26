package loopjava;

import java.io.PrintStream;
import java.util.Locale;

public class Loops {
    private static final String USAGE = "Usage: Loops [START END [odd|even|all]]";
    private static final int LIMIT = 100_000;

    public static void main(String[] args) {
        int status = run(args, System.out, System.err);
        if (status != 0) System.exit(status);
    }

    static int run(String[] args, PrintStream out, PrintStream err) {
        if (args.length == 1 && args[0].equals("--help")) {
            out.println(USAGE);
            out.println("Both endpoints are inclusive. Defaults: 1 15 odd. Maximum 100000 results.");
            return 0;
        }
        if (args.length == 1 || args.length > 3) return error(err, "Expected two endpoints.");
        int start = 1;
        int end = 15;
        if (args.length >= 2) {
            try {
                start = Integer.parseInt(args[0]);
                end = Integer.parseInt(args[1]);
            } catch (NumberFormatException ex) {
                return error(err, "Enter two signed 32-bit integers.");
            }
        }
        String mode = args.length == 3 ? args[2].toLowerCase(Locale.ROOT) : "odd";
        if (!mode.equals("odd") && !mode.equals("even") && !mode.equals("all")) {
            return error(err, "Unknown mode.");
        }

        // A long keeps the final increment safe at either integer boundary.
        int direction = start <= end ? 1 : -1;
        long first = start;
        if (!mode.equals("all") && ((first & 1) == 1) != mode.equals("odd")) {
            first += direction;
        }
        int step = direction * (mode.equals("all") ? 1 : 2);
        long distance = (end - first) * direction;
        if (distance < 0) return 0;
        if (distance / Math.abs(step) + 1 > LIMIT) {
            return error(err, "Choose a range producing at most " + LIMIT + " results.");
        }
        for (long y = first; direction > 0 ? y <= end : y >= end; y += step) {
            out.println(y);
        }
        return 0;
    }

    private static int error(PrintStream err, String message) {
        err.println(message);
        err.println(USAGE);
        return 2;
    }
}
