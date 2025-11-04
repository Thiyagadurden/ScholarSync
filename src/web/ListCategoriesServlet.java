package web;

import com.google.gson.Gson;
import util.DBConnection;

import javax.servlet.annotation.WebServlet;
import javax.servlet.http.*;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.*;
import java.util.*;

@WebServlet("/categories")
public class ListCategoriesServlet extends HttpServlet {
    @Override
    protected void doGet(HttpServletRequest req, javax.servlet.http.HttpServletResponse resp) throws IOException {
        Set<String> cats = new TreeSet<>();
        try (Connection con = DBConnection.getConnection();
             PreparedStatement ps = con.prepareStatement("SELECT DISTINCT category FROM scholarships")) {
            ResultSet rs = ps.executeQuery();
            while (rs.next()) {
                cats.add(rs.getString(1));
            }
        } catch (Exception e) { e.printStackTrace(); }

        resp.setContentType("application/json");
        PrintWriter out = resp.getWriter();
        out.print(new Gson().toJson(cats));
        out.flush();
    }
}