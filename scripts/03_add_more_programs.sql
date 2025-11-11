-- Adding more programs to KL University and VIT University

-- Insert new programs for KL University (institution_id: 2)
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(2, 'Computer Science & Engineering', 'Bachelor''s', 'Technology', 4, 165000),
(2, 'Electronics & Communication Engineering', 'Bachelor''s', 'Engineering', 4, 158000),
(2, 'Biotechnology', 'Bachelor''s', 'Life Sciences', 4, 142000),
(2, 'MBA', 'Master''s', 'Business', 2, 185000);

-- Insert new programs for VIT University (institution_id: 4)
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(4, 'Mechanical Engineering', 'Bachelor''s', 'Engineering', 4, 188000),
(4, 'Data Science', 'Master''s', 'Technology', 2, 215000),
(4, 'Cyber Security', 'Bachelor''s', 'Technology', 4, 198000),
(4, 'Aerospace Engineering', 'Bachelor''s', 'Engineering', 4, 225000);

-- Assuming program IDs will be 14-21 (14-17 for KL, 18-21 for VIT)
-- Insert career outcomes for KL University programs
INSERT INTO career_outcomes (program_id, graduation_year, employment_rate, avg_starting_salary, median_salary, avg_time_to_employment, employed_in_field_rate, continuing_education_rate) VALUES
-- Computer Science & Engineering (program_id: 14)
(14, 2024, 93.8, 8715000, 8300000, 48, 90.5, 7.8),
(14, 2023, 92.5, 8300000, 7900000, 52, 89.2, 8.5),
-- Electronics & Communication Engineering (program_id: 15)
(15, 2024, 90.2, 7470000, 7100000, 55, 86.5, 10.2),
(15, 2023, 88.8, 7100000, 6800000, 60, 84.8, 11.5),
-- Biotechnology (program_id: 16)
(16, 2024, 82.5, 5810000, 5600000, 75, 76.5, 15.8),
(16, 2023, 80.8, 5560000, 5350000, 82, 74.2, 17.2),
-- MBA (program_id: 17)
(17, 2024, 94.5, 10375000, 9960000, 42, 91.8, 5.5),
(17, 2023, 93.2, 9960000, 9550000, 45, 90.5, 6.2);

-- Insert career outcomes for VIT University programs
INSERT INTO career_outcomes (program_id, graduation_year, employment_rate, avg_starting_salary, median_salary, avg_time_to_employment, employed_in_field_rate, continuing_education_rate) VALUES
-- Mechanical Engineering (program_id: 18)
(18, 2024, 91.5, 7885000, 7550000, 52, 88.2, 9.5),
(18, 2023, 90.2, 7550000, 7220000, 58, 86.5, 10.8),
-- Data Science (program_id: 19)
(19, 2024, 96.8, 11205000, 10790000, 35, 94.5, 5.2),
(19, 2023, 95.5, 10790000, 10375000, 38, 93.2, 6.0),
-- Cyber Security (program_id: 20)
(20, 2024, 94.2, 9130000, 8715000, 45, 91.5, 7.2),
(20, 2023, 92.8, 8715000, 8300000, 48, 90.2, 8.0),
-- Aerospace Engineering (program_id: 21)
(21, 2024, 88.5, 8300000, 7970000, 62, 84.8, 11.5),
(21, 2023, 87.2, 7970000, 7640000, 68, 83.2, 12.8);

-- Insert job placements for KL University programs
INSERT INTO job_placements (program_id, company_name, job_title, industry, salary_range_min, salary_range_max, placement_count, year) VALUES
-- Computer Science & Engineering (program_id: 14)
(14, 'TCS', 'Software Engineer', 'Technology', 7470000, 9960000, 15, 2024),
(14, 'Infosys', 'Systems Engineer', 'Technology', 7055000, 9545000, 12, 2024),
(14, 'Wipro', 'Project Engineer', 'Technology', 7470000, 9130000, 10, 2024),
(14, 'Tech Mahindra', 'Software Developer', 'Technology', 7885000, 10375000, 8, 2024),
-- Electronics & Communication Engineering (program_id: 15)
(15, 'Qualcomm', 'Hardware Engineer', 'Electronics', 7470000, 9960000, 6, 2024),
(15, 'Intel', 'Design Engineer', 'Semiconductor', 7885000, 10375000, 5, 2024),
(15, 'Samsung', 'Electronics Engineer', 'Electronics', 7055000, 9545000, 8, 2024),
(15, 'Broadcom', 'VLSI Engineer', 'Semiconductor', 8300000, 10790000, 4, 2024),
-- Biotechnology (program_id: 16)
(16, 'Biocon', 'Research Associate', 'Biotechnology', 5395000, 6640000, 7, 2024),
(16, 'Dr. Reddy''s Laboratories', 'Quality Control Analyst', 'Pharmaceuticals', 5810000, 7055000, 6, 2024),
(16, 'Serum Institute', 'Production Scientist', 'Biotechnology', 5560000, 6805000, 5, 2024),
(16, 'Cipla', 'R&D Scientist', 'Pharmaceuticals', 6225000, 7470000, 4, 2024),
-- MBA (program_id: 17)
(17, 'Deloitte', 'Management Consultant', 'Consulting', 9960000, 12450000, 8, 2024),
(17, 'KPMG', 'Business Analyst', 'Consulting', 9130000, 11620000, 7, 2024),
(17, 'ICICI Bank', 'Management Trainee', 'Banking', 8715000, 10790000, 10, 2024),
(17, 'Accenture', 'Strategy Consultant', 'Consulting', 10375000, 13280000, 6, 2024);

-- Insert job placements for VIT University programs
INSERT INTO job_placements (program_id, company_name, job_title, industry, salary_range_min, salary_range_max, placement_count, year) VALUES
-- Mechanical Engineering (program_id: 18)
(18, 'Tata Motors', 'Mechanical Engineer', 'Automotive', 7055000, 9130000, 9, 2024),
(18, 'Mahindra & Mahindra', 'Design Engineer', 'Automotive', 7470000, 9545000, 8, 2024),
(18, 'L&T', 'Project Engineer', 'Engineering', 7885000, 9960000, 10, 2024),
(18, 'Bosch', 'Product Engineer', 'Automotive', 8300000, 10375000, 7, 2024),
-- Data Science (program_id: 19)
(19, 'Google', 'Data Scientist', 'Technology', 10790000, 14110000, 5, 2024),
(19, 'Amazon', 'Senior Data Analyst', 'Technology', 10375000, 13280000, 6, 2024),
(19, 'Microsoft', 'Data Science Engineer', 'Technology', 11205000, 14525000, 4, 2024),
(19, 'Flipkart', 'Lead Data Scientist', 'E-commerce', 9960000, 12450000, 7, 2024),
-- Cyber Security (program_id: 20)
(20, 'Cisco', 'Security Engineer', 'Technology', 8715000, 11205000, 6, 2024),
(20, 'Palo Alto Networks', 'Cybersecurity Analyst', 'Security', 9130000, 11620000, 5, 2024),
(20, 'IBM', 'Security Consultant', 'Technology', 8300000, 10790000, 7, 2024),
(20, 'Accenture', 'Cyber Security Specialist', 'Consulting', 9545000, 12035000, 6, 2024),
-- Aerospace Engineering (program_id: 21)
(21, 'HAL', 'Aerospace Engineer', 'Aerospace', 7470000, 9545000, 8, 2024),
(21, 'ISRO', 'Scientist/Engineer', 'Space', 7885000, 9960000, 6, 2024),
(21, 'Boeing India', 'Design Engineer', 'Aerospace', 8715000, 11205000, 4, 2024),
(21, 'Airbus India', 'Systems Engineer', 'Aerospace', 8300000, 10790000, 5, 2024);

-- Insert program skills for KL University programs
INSERT INTO program_skills (program_id, skill_name, skill_category, proficiency_level, market_demand_score) VALUES
-- Computer Science & Engineering (program_id: 14)
(14, 'Java Programming', 'Technical', 'Advanced', 4.7),
(14, 'Data Structures', 'Technical', 'Advanced', 4.8),
(14, 'Web Development', 'Technical', 'Intermediate', 4.6),
(14, 'Database Management', 'Technical', 'Intermediate', 4.5),
(14, 'Cloud Computing', 'Technical', 'Intermediate', 4.7),
-- Electronics & Communication Engineering (program_id: 15)
(15, 'Circuit Design', 'Technical', 'Advanced', 4.3),
(15, 'Signal Processing', 'Technical', 'Advanced', 4.4),
(15, 'Embedded Systems', 'Technical', 'Advanced', 4.5),
(15, 'VLSI Design', 'Technical', 'Intermediate', 4.2),
(15, 'Communication Systems', 'Technical', 'Advanced', 4.3),
-- Biotechnology (program_id: 16)
(16, 'Molecular Biology', 'Technical', 'Advanced', 3.9),
(16, 'Genetic Engineering', 'Technical', 'Advanced', 4.0),
(16, 'Bioprocess Engineering', 'Technical', 'Intermediate', 3.8),
(16, 'Bioinformatics', 'Technical', 'Intermediate', 4.1),
(16, 'Laboratory Techniques', 'Technical', 'Advanced', 3.9),
-- MBA (program_id: 17)
(17, 'Strategic Management', 'Soft Skills', 'Advanced', 4.6),
(17, 'Financial Analysis', 'Industry-Specific', 'Advanced', 4.5),
(17, 'Marketing Strategy', 'Industry-Specific', 'Advanced', 4.4),
(17, 'Leadership', 'Soft Skills', 'Advanced', 4.7),
(17, 'Business Analytics', 'Technical', 'Intermediate', 4.6);

-- Insert program skills for VIT University programs
INSERT INTO program_skills (program_id, skill_name, skill_category, proficiency_level, market_demand_score) VALUES
-- Mechanical Engineering (program_id: 18)
(18, 'CAD/CAM', 'Technical', 'Advanced', 4.4),
(18, 'Thermodynamics', 'Technical', 'Advanced', 4.2),
(18, 'Manufacturing Processes', 'Technical', 'Advanced', 4.3),
(18, 'Finite Element Analysis', 'Technical', 'Intermediate', 4.1),
(18, 'Robotics', 'Technical', 'Intermediate', 4.5),
-- Data Science (program_id: 19)
(19, 'Machine Learning', 'Technical', 'Advanced', 5.0),
(19, 'Python & R Programming', 'Technical', 'Advanced', 4.9),
(19, 'Big Data Analytics', 'Technical', 'Advanced', 4.8),
(19, 'Statistical Modeling', 'Technical', 'Advanced', 4.7),
(19, 'Data Visualization', 'Technical', 'Advanced', 4.6),
-- Cyber Security (program_id: 20)
(20, 'Network Security', 'Technical', 'Advanced', 4.8),
(20, 'Ethical Hacking', 'Technical', 'Advanced', 4.7),
(20, 'Cryptography', 'Technical', 'Advanced', 4.6),
(20, 'Security Operations', 'Technical', 'Advanced', 4.7),
(20, 'Incident Response', 'Technical', 'Intermediate', 4.5),
-- Aerospace Engineering (program_id: 21)
(21, 'Aerodynamics', 'Technical', 'Advanced', 4.2),
(21, 'Aircraft Design', 'Technical', 'Advanced', 4.3),
(21, 'Propulsion Systems', 'Technical', 'Advanced', 4.1),
(21, 'Flight Mechanics', 'Technical', 'Advanced', 4.2),
(21, 'Avionics', 'Technical', 'Intermediate', 4.3);

-- Insert alumni success stories for new programs
INSERT INTO alumni_stories (program_id, graduation_year, current_position, company, career_progression, years_to_success) VALUES
(14, 2019, 'Senior Software Engineer', 'TCS', 'Software Engineer → Senior Software Engineer → Tech Lead', 5),
(15, 2018, 'Lead Design Engineer', 'Qualcomm', 'Hardware Engineer → Senior Engineer → Lead Engineer', 6),
(16, 2020, 'Senior Research Scientist', 'Biocon', 'Research Associate → Scientist → Senior Scientist', 4),
(17, 2019, 'Senior Consultant', 'Deloitte', 'Analyst → Consultant → Senior Consultant', 5),
(18, 2019, 'Senior Mechanical Engineer', 'Tata Motors', 'Engineer → Senior Engineer → Lead Engineer', 5),
(19, 2020, 'Lead Data Scientist', 'Flipkart', 'Data Analyst → Data Scientist → Lead Data Scientist', 4),
(20, 2020, 'Security Architect', 'Cisco', 'Security Engineer → Senior Engineer → Architect', 4),
(21, 2018, 'Senior Aerospace Engineer', 'HAL', 'Engineer → Senior Engineer → Project Lead', 6);
