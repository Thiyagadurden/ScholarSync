package web;

import com.google.gson.Gson;
import model.Scholarship;
import util.DBConnection;
import util.SimpleRanker;

import javax.servlet.ServletException;
import javax.servlet.http.*;
import javax.servlet.annotation.WebServlet;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.*;
import java.util.*;

@WebServlet("/search")
public class SearchServlet extends HttpServlet {
    static class SearchResponse {
        public List<Map<String, Object>> results = new ArrayList<>();
        public Map<String, Long> categoryCounts = new HashMap<>();
    }

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        String course = param(req, "course");
        String interests = param(req, "interests");
        String location = param(req, "location");
        double gpa = parseDouble(param(req, "gpa"), 0);

        List<Scholarship> all = new ArrayList<>();

        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement(
                     "SELECT * FROM scholarships")) {

            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                Scholarship s = new Scholarship();
                s.setId(rs.getInt("id"));
                s.setTitle(rs.getString("title"));
                s.setProvider(rs.getString("provider"));
                s.setCategory(rs.getString("category"));
                s.setEligibility(rs.getString("eligibility"));
                s.setGpaRequired(rs.getDouble("gpa_required"));
                s.setCountry(rs.getString("country"));
                s.setAmount(rs.getDouble("amount"));
                s.setDeadline(rs.getDate("deadline"));
                s.setDescription(rs.getString("description"));
                all.add(s);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        // Rank locally (no API)
        List<Scholarship> ranked = SimpleRanker.rank(all, course, interests, gpa, location);

        SearchResponse outDto = new SearchResponse();

        for (Scholarship s : ranked) {
            double score = SimpleRanker.score(s, course, interests, gpa, location);
            if (score < -500) continue; // hide hard-filtered items
            Map<String, Object> row = new LinkedHashMap<>();
            row.put("id", s.getId());
            row.put("title", s.getTitle());
            row.put("provider", s.getProvider());
            row.put("category", s.getCategory());
            row.put("country", s.getCountry());
            row.put("amount", s.getAmount());
            row.put("deadline", s.getDeadline() == null ? "" : s.getDeadline().toString());
            row.put("gpa_required", s.getGpaRequired());
            row.put("description", s.getDescription());
            row.put("score", Math.round(score * 100.0) / 100.0);
            outDto.results.add(row);

            String cat = s.getCategory() == null ? "Other" : s.getCategory();
            outDto.categoryCounts.put(cat, outDto.categoryCounts.getOrDefault(cat, 0L) + 1);
        }

        resp.setContentType("application/json");
        PrintWriter out = resp.getWriter();
        out.print(new Gson().toJson(outDto));
        out.flush();
    }

    private static String param(HttpServletRequest req, String name) {
        String v = req.getParameter(name);
        return v == null ? "" : v.trim();
    }
    private static double parseDouble(String s, double d) {
        try { return Double.parseDouble(s); } catch (Exception e) { return d; }
    }
}