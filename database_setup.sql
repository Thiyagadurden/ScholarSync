-- Create DB
CREATE DATABASE scholarship_finder;
USE scholarship_finder;

-- Scholarships table
CREATE TABLE scholarships (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    provider VARCHAR(255),
    category VARCHAR(100),       -- e.g., STEM, Arts, Sports, Community
    eligibility TEXT,            -- free text
    gpa_required DECIMAL(3,2),
    country VARCHAR(100),
    amount DECIMAL(10,2),
    deadline DATE,
    description TEXT
);

-- Admin table (optional)
CREATE TABLE admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE,
    password VARCHAR(100)
);

-- Sample data
INSERT INTO scholarships
(title, provider, category, eligibility, gpa_required, country, amount, deadline, description)
VALUES
('Engineering Excellence Scholarship', 'TechEdu Foundation', 'STEM',
 'Undergraduate engineering students; leadership activities preferred', 7.50, 'India', 50000.00, '2025-11-30',
 'Supports high-performing engineering students in India.'),
('Arts Talent Grant', 'Cultura Trust', 'Arts',
 'Fine arts / performing arts students with portfolio', 6.00, 'India', 30000.00, '2025-12-15',
 'Encourages emerging artists to pursue formal training.'),
('Global Research Fellowship', 'Open Research Council', 'STEM',
 'Final-year or postgraduate students with research proposals; publications a plus', 8.00, 'Any', 120000.00, '2026-01-10',
 'Funding for impactful research projects in science and technology.'),
('Community Leader Award', 'Youth Impact', 'Community',
 'Significant volunteer/community service; all majors', 6.50, 'India', 20000.00, '2025-10-20',
 'Rewards students driving social change and community upliftment.'),
('Women in Computing Scholarship', 'CodeForward', 'STEM',
 'Female students in CS/IT; hackathon or project experience helpful', 7.00, 'India', 60000.00, '2025-09-25',
 'Promotes gender diversity in computing fields.');