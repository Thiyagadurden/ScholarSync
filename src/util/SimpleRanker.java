package util;

import model.Scholarship;
import java.util.*;
import java.util.stream.Collectors;

public class SimpleRanker {

    // Tokenize basic words; lowercase; remove short words
    private static Set<String> tokenize(String text) {
        if (text == null) return Collections.emptySet();
        return Arrays.stream(text.toLowerCase().split("[^a-z0-9]+"))
                .filter(w -> w.length() > 2)
                .collect(Collectors.toSet());
    }

    public static double score(Scholarship s, String course, String interests,
                               double userGpa, String location) {
        // Filter failing constraints (return very low score)
        if (s.getGpaRequired() > 0 && userGpa < s.getGpaRequired()) return -1_000;
        if (location != null && !location.isBlank()
                && !s.getCountry().equalsIgnoreCase("any")
                && !s.getCountry().equalsIgnoreCase(location)) return -1_000;

        // Build scholarship text
        String corpus = String.join(" ",
                safe(s.getTitle()), safe(s.getCategory()),
                safe(s.getEligibility()), safe(s.getDescription()));

        Set<String> sk = tokenize(corpus);
        Set<String> user = new HashSet<>();
        user.addAll(tokenize(course));
        user.addAll(tokenize(interests));

        // Base overlap score
        long overlap = user.stream().filter(sk::contains).count();
        double score = overlap * 2.0;

        // Bonus: exact category keyword in user text
        if (s.getCategory() != null && !s.getCategory().isBlank()) {
            String cat = s.getCategory().toLowerCase();
            if ((course != null && course.toLowerCase().contains(cat)) ||
                (interests != null && interests.toLowerCase().contains(cat))) {
                score += 3.0;
            }
        }

        // Boost for higher award amount & upcoming deadline
        score += Math.min(s.getAmount() / 20000.0, 5.0); // cap boost
        // Slight boost if deadline is in future (assumes valid date)
        score += 1.0;

        return score;
    }

    public static List<Scholarship> rank(List<Scholarship> list, String course,
                                         String interests, double gpa, String location) {
        return list.stream()
                .sorted((a, b) -> Double.compare(
                        score(b, course, interests, gpa, location),
                        score(a, course, interests, gpa, location)))
                .collect(Collectors.toList());
    }

    private static String safe(String s) { return s == null ? "" : s; }
}