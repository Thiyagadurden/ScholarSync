-- Indian Scholarship Database
CREATE DATABASE indian_scholarship_finder;
USE indian_scholarship_finder;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255),
    google_id VARCHAR(255),
    name VARCHAR(255),
    phone VARCHAR(20),
    location VARCHAR(100),
    course VARCHAR(100),
    gpa DECIMAL(4,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Scholarships table
CREATE TABLE scholarships (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    provider VARCHAR(255),
    category VARCHAR(100),
    eligibility TEXT,
    gpa_required DECIMAL(4,2),
    income_limit DECIMAL(12,2),
    state VARCHAR(100),
    amount DECIMAL(12,2),
    deadline DATE,
    description TEXT,
    application_link VARCHAR(500),
    documents_required TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- College scholarships table
CREATE TABLE college_scholarships (
    id INT AUTO_INCREMENT PRIMARY KEY,
    college_name VARCHAR(255) NOT NULL,
    scholarship_name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    eligibility TEXT,
    amount DECIMAL(12,2),
    deadline DATE,
    application_process TEXT,
    contact_info TEXT,
    website VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User applications table
CREATE TABLE user_applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    scholarship_id INT,
    status ENUM('applied', 'pending', 'approved', 'rejected') DEFAULT 'applied',
    applied_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (scholarship_id) REFERENCES scholarships(id)
);

-- Insert real Indian scholarships
INSERT INTO scholarships (title, provider, category, eligibility, gpa_required, income_limit, state, amount, deadline, description, application_link, documents_required) VALUES

-- Central Government Scholarships
('Prime Minister Scholarship Scheme', 'Ministry of Home Affairs', 'General', 'Children/widows of Central Armed Police Forces and Assam Rifles personnel', 6.0, 600000, 'All India', 25000, '2024-10-31', 'Financial assistance for higher education to children and widows of CAPF personnel', 'https://scholarships.gov.in/', 'Income certificate, Caste certificate, Mark sheets, Aadhaar card'),

('National Scholarship Portal - Post Matric', 'Ministry of Social Justice', 'SC/ST/OBC', 'Students belonging to SC/ST/OBC categories for post-matric studies', 5.0, 250000, 'All India', 15000, '2024-11-30', 'Financial assistance for SC/ST/OBC students pursuing higher education', 'https://scholarships.gov.in/', 'Caste certificate, Income certificate, Bank details, Aadhaar card'),

('INSPIRE Scholarship', 'Department of Science & Technology', 'STEM', 'Students pursuing Natural and Basic Sciences at Bachelor and Master level', 6.0, 600000, 'All India', 80000, '2024-07-31', 'Scholarship for students in natural sciences to pursue research career', 'https://online-inspire.gov.in/', 'Class 12 marks, Admission proof, Bank details'),

('Kishore Vaigyanik Protsahan Yojana (KVPY)', 'Indian Institute of Science', 'STEM', 'Students studying in Class 11, 12 and 1st year of undergraduate', 7.0, 450000, 'All India', 84000, '2024-09-30', 'Fellowship program for students with aptitude for research in science', 'http://kvpy.iisc.ernet.in/', 'Academic transcripts, Research aptitude test'),

-- State Government Scholarships
('Tamil Nadu Dr. J. Jayalalithaa Scholarship', 'Tamil Nadu Government', 'General', 'Students from Tamil Nadu for higher education', 6.5, 200000, 'Tamil Nadu', 50000, '2024-12-15', 'Merit-cum-means scholarship for Tamil Nadu students', 'https://tnscholarship.gov.in/', 'Domicile certificate, Income certificate, Academic records'),

('Karnataka Rajiv Gandhi Scholarship', 'Karnataka Government', 'Minority', 'Minority community students from Karnataka', 5.5, 250000, 'Karnataka', 30000, '2024-11-20', 'Scholarship for minority students in Karnataka', 'https://scholarships.gov.in/', 'Minority certificate, Income proof, Academic transcripts'),

('Maharashtra Rajarshi Shahu Scholarship', 'Maharashtra Government', 'OBC', 'OBC students from Maharashtra for professional courses', 6.0, 800000, 'Maharashtra', 51000, '2024-10-15', 'Scholarship for OBC students pursuing professional education', 'https://mahadbt.maharashtra.gov.in/', 'OBC certificate, Income certificate, Admission proof'),

-- Private/Corporate Scholarships
('Tata Scholarship at Cornell University', 'Tata Education and Development Trust', 'International', 'Indian students admitted to undergraduate programs at Cornell University', 8.5, 2500000, 'All India', 2000000, '2024-02-15', 'Full scholarship for Indian students at Cornell University', 'https://www.tatatrusts.org/', 'Cornell admission letter, Financial documents, Essays'),

('Aditya Birla Scholarship', 'Aditya Birla Group', 'Engineering/Management', 'Students in top IITs, IIMs, and other premier institutions', 8.0, 1200000, 'All India', 175000, '2024-08-31', 'Merit scholarship for students in premier institutions', 'https://www.adityabirla.com/scholarships', 'Academic excellence proof, Institution admission letter'),

('Reliance Foundation Scholarship', 'Reliance Foundation', 'General', 'Undergraduate students from economically disadvantaged backgrounds', 6.0, 500000, 'All India', 200000, '2024-07-30', 'Need-based scholarship for deserving students', 'https://www.reliancefoundation.org/', 'Income certificate, Academic records, Essays'),

('HDFC Bank Parivartan Scholarship', 'HDFC Bank', 'General', 'Students from economically weaker sections', 6.0, 300000, 'All India', 75000, '2024-09-15', 'Educational support for underprivileged students', 'https://www.hdfcbank.com/personal/borrow/popular-loans/parivartan-scholarship', 'Income proof, Academic transcripts, Bank account details'),

-- Technology Scholarships
('Google India Scholarship', 'Google India', 'Computer Science', 'Women and underrepresented groups in computer science', 7.0, 800000, 'All India', 100000, '2024-12-01', 'Scholarship for diversity in technology education', 'https://buildyourfuture.withgoogle.com/scholarships/', 'Academic transcripts, Essays, Diversity statement'),

('Microsoft Scholarship India', 'Microsoft India', 'STEM', 'Students pursuing computer science and related fields', 7.5, 600000, 'All India', 150000, '2024-11-10', 'Supporting future technology leaders in India', 'https://careers.microsoft.com/students/us/en/usscholarshipprogram', 'Academic records, Project portfolio, Recommendation letters'),

-- Women-specific Scholarships
('WTI Scholarship for Women', 'Women Technology Initiative', 'Technology', 'Women students in engineering and technology', 6.5, 500000, 'All India', 50000, '2024-10-20', 'Encouraging women in STEM fields', 'https://www.iitbombay.org/', 'Academic transcripts, Gender certificate, Project work'),

('Indira Gandhi Scholarship for Single Girl Child', 'UGC', 'General', 'Single girl child pursuing post-graduation', 6.0, 600000, 'All India', 36200, '2024-09-30', 'Support for single girl child in higher education', 'https://www.ugc.ac.in/', 'Single girl child certificate, Academic records, Income proof');

-- Insert college-specific scholarships
INSERT INTO college_scholarships (college_name, scholarship_name, category, eligibility, amount, deadline, application_process, contact_info, website) VALUES

('Indian Institute of Technology Delhi', 'IIT Delhi Merit Scholarship', 'Merit', 'Top 10% students in each branch', 100000, '2024-08-15', 'Automatic based on academic performance', 'scholarships@iitd.ac.in', 'https://home.iitd.ac.in/'),

('Indian Institute of Technology Bombay', 'IIT Bombay Need-based Scholarship', 'Need-based', 'Students with family income less than ₹5 lakhs', 200000, '2024-07-31', 'Application through institute portal', 'dosa@iitb.ac.in', 'https://www.iitb.ac.in/'),

('Indian Institute of Management Ahmedabad', 'IIM Ahmedabad Diversity Scholarship', 'Diversity', 'Women and SC/ST/OBC students', 300000, '2024-06-30', 'Part of admission process', 'admissions@iima.ac.in', 'https://www.iima.ac.in/'),

('Delhi University', 'DU Merit Scholarship', 'Merit', 'Students with 85%+ in qualifying examination', 25000, '2024-09-15', 'Online application through DU portal', 'info@du.ac.in', 'http://www.du.ac.in/'),

('Jawaharlal Nehru University', 'JNU Research Scholarship', 'Research', 'PhD and M.Phil students', 31000, '2024-08-20', 'Through research supervisor recommendation', 'registrar@jnu.ac.in', 'https://www.jnu.ac.in/'),

('Banaras Hindu University', 'BHU Foundation Scholarship', 'General', 'Economically disadvantaged students', 50000, '2024-10-10', 'Application with income proof', 'info@bhu.ac.in', 'https://www.bhu.ac.in/'),

('University of Mumbai', 'Mumbai University Excellence Award', 'Excellence', 'Students with outstanding academic record', 75000, '2024-09-05', 'Nomination by department', 'registrar@mu.ac.in', 'https://mu.ac.in/'),

('Anna University', 'Anna University Innovation Scholarship', 'Innovation', 'Students with innovative projects', 60000, '2024-11-25', 'Project presentation and evaluation', 'coe@annauniv.edu', 'https://www.annauniv.edu/'),

('Vellore Institute of Technology', 'VIT Merit Scholarship', 'Merit', 'Based on VITEEE rank and board marks', 100000, '2024-07-15', 'Automatic based on entrance exam', 'admissions@vit.ac.in', 'https://vit.ac.in/'),

('Manipal Academy of Higher Education', 'Manipal Excellence Scholarship', 'Excellence', 'Top performers in entrance examination', 150000, '2024-08-01', 'Based on entrance test performance', 'info@manipal.edu', 'https://manipal.edu/'),

('SRM Institute of Science and Technology', 'SRM Merit Scholarship', 'Merit', 'High achievers in SRMJEEE', 80000, '2024-07-20', 'Based on entrance exam rank', 'admissions@srmist.edu.in', 'https://www.srmist.edu.in/'),

('Amity University', 'Amity Scholarship Program', 'Various', 'Merit, sports, cultural achievements', 200000, '2024-08-10', 'Application with supporting documents', 'info@amity.edu', 'https://www.amity.edu/');