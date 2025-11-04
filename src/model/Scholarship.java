package model;

import java.sql.Date;

public class Scholarship {
    private int id;
    private String title;
    private String provider;
    private String category;
    private String eligibility;
    private double gpaRequired;
    private String country;
    private double amount;
    private Date deadline;
    private String description;

    // Getters & Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getProvider() { return provider; }
    public void setProvider(String provider) { this.provider = provider; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getEligibility() { return eligibility; }
    public void setEligibility(String eligibility) { this.eligibility = eligibility; }
    public double getGpaRequired() { return gpaRequired; }
    public void setGpaRequired(double gpaRequired) { this.gpaRequired = gpaRequired; }
    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }
    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }
    public Date getDeadline() { return deadline; }
    public void setDeadline(Date deadline) { this.deadline = deadline; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}