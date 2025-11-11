-- Seed data for Career Insights Platform
-- Sample data for demonstration purposes

-- Insert sample institutions
INSERT INTO institutions (name, location, type, ranking) VALUES
('Vignan University', 'Guntur, Andhra Pradesh', 'Private', 15),
('KL University', 'Vijayawada, Andhra Pradesh', 'Private', 22),
('SRM University', 'Chennai, Tamil Nadu', 'Private', 8),
('VIT University', 'Vellore, Tamil Nadu', 'Private', 12),
('RVR JC College', 'Guntur, Andhra Pradesh', 'Public', 35);

-- Insert sample programs
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(1, 'Computer Science', 'Bachelor''s', 'Technology', 4, 180000),
(1, 'Data Science', 'Master''s', 'Technology', 2, 95000),
(2, 'Mechanical Engineering', 'Bachelor''s', 'Engineering', 4, 85000),
(3, 'Business Administration', 'Bachelor''s', 'Business', 4, 220000),
(3, 'MBA', 'Master''s', 'Business', 2, 140000),
(4, 'Electrical Engineering', 'Bachelor''s', 'Engineering', 4, 195000),
(5, 'Psychology', 'Bachelor''s', 'Social Sciences', 4, 160000),
(1, 'Artificial Intelligence', 'Master''s', 'Technology', 2, 105000),
(2, 'Civil Engineering', 'Bachelor''s', 'Engineering', 4, 78000),
(4, 'Software Engineering', 'Bachelor''s', 'Technology', 4, 185000),
-- Adding Artificial Intelligence program to VIT University
(4, 'Artificial Intelligence', 'Bachelor''s', 'Technology', 4, 210000),
-- Split into two separate programs: Textile Engineering and Chemical Engineering for RVR JC College
(5, 'Textile Engineering', 'Bachelor''s', 'Engineering', 4, 135000),
(5, 'Chemical Engineering', 'Bachelor''s', 'Engineering', 4, 155000);

-- Insert career outcomes data
INSERT INTO career_outcomes (program_id, graduation_year, employment_rate, avg_starting_salary, median_salary, avg_time_to_employment, employed_in_field_rate, continuing_education_rate) VALUES
(1, 2024, 94.5, 105000, 98000, 45, 89.2, 8.5),
(1, 2023, 92.8, 98000, 95000, 52, 87.5, 9.2),
(2, 2024, 96.2, 125000, 120000, 30, 92.5, 5.8),
(3, 2024, 88.5, 72000, 68000, 68, 78.5, 12.5),
(4, 2024, 91.2, 88000, 85000, 55, 85.8, 10.2),
(5, 2024, 93.8, 135000, 130000, 38, 90.5, 7.5),
(6, 2024, 89.5, 95000, 92000, 48, 88.2, 9.8),
(7, 2024, 76.5, 52000, 48000, 95, 65.2, 18.5),
(8, 2024, 97.5, 145000, 140000, 25, 95.8, 4.2),
(9, 2024, 85.2, 68000, 65000, 72, 80.5, 11.8),
(10, 2024, 95.8, 110000, 105000, 42, 91.2, 6.5),
-- Adding career outcomes for VIT AI program
(11, 2024, 96.8, 135000, 130000, 35, 93.5, 6.2),
(11, 2023, 95.2, 128000, 125000, 40, 91.8, 7.5),
-- Separate career outcomes for Textile Engineering (program_id 12)
(12, 2024, 84.5, 68000, 65000, 62, 79.5, 12.8),
(12, 2023, 82.8, 64000, 62000, 68, 77.2, 14.5),
-- Separate career outcomes for Chemical Engineering (program_id 13)
(13, 2024, 89.5, 82000, 78000, 52, 85.5, 9.8),
(13, 2023, 87.8, 78000, 75000, 58, 83.2, 11.5);

-- Insert job placements
INSERT INTO job_placements (program_id, company_name, job_title, industry, salary_range_min, salary_range_max, placement_count, year) VALUES
(1, 'Google', 'Software Engineer', 'Technology', 120000, 150000, 8, 2024),
(1, 'Meta', 'Frontend Developer', 'Technology', 115000, 145000, 5, 2024),
(1, 'Amazon', 'Software Development Engineer', 'Technology', 110000, 140000, 12, 2024),
(2, 'OpenAI', 'Machine Learning Engineer', 'AI/ML', 150000, 200000, 4, 2024),
(2, 'Microsoft', 'Data Scientist', 'Technology', 130000, 170000, 6, 2024),
(4, 'Goldman Sachs', 'Business Analyst', 'Finance', 95000, 120000, 7, 2024),
(4, 'McKinsey & Company', 'Associate Consultant', 'Consulting', 100000, 130000, 5, 2024),
(5, 'JP Morgan', 'Investment Banking Analyst', 'Finance', 110000, 150000, 9, 2024),
(6, 'Tesla', 'Electrical Engineer', 'Automotive', 95000, 125000, 6, 2024),
(8, 'DeepMind', 'AI Research Engineer', 'AI/ML', 160000, 220000, 3, 2024),
(10, 'Apple', 'iOS Developer', 'Technology', 115000, 145000, 7, 2024),
-- Adding job placements for VIT AI program
(11, 'Google AI', 'AI Engineer', 'AI/ML', 140000, 180000, 5, 2024),
(11, 'Microsoft Research', 'Machine Learning Engineer', 'AI/ML', 135000, 175000, 4, 2024),
(11, 'NVIDIA', 'Deep Learning Engineer', 'Technology', 130000, 170000, 6, 2024),
(11, 'Amazon AI', 'Applied Scientist', 'AI/ML', 145000, 185000, 3, 2024),
-- Job placements for Textile Engineering (program_id 12)
(12, 'Arvind Limited', 'Textile Process Engineer', 'Textile', 62000, 78000, 7, 2024),
(12, 'Welspun India', 'Quality Control Engineer', 'Textile', 60000, 75000, 6, 2024),
(12, 'Vardhman Textiles', 'Production Engineer', 'Textile', 65000, 80000, 5, 2024),
(12, 'Trident Group', 'Textile Designer', 'Textile', 58000, 72000, 4, 2024),
-- Job placements for Chemical Engineering (program_id 13)
(13, 'Reliance Industries', 'Chemical Engineer', 'Petrochemical', 78000, 95000, 8, 2024),
(13, 'BASF India', 'Process Engineer', 'Chemical', 75000, 92000, 6, 2024),
(13, 'Tata Chemicals', 'Production Engineer', 'Chemical', 72000, 88000, 7, 2024),
(13, 'UPL Limited', 'R&D Engineer', 'Agrochemical', 80000, 98000, 5, 2024);

-- Insert support services
INSERT INTO support_services (institution_id, service_name, service_type, description, availability, rating) VALUES
(1, 'Career Development Center', 'Career Counseling', 'One-on-one career counseling, resume reviews, interview prep', 'Lifetime', 4.7),
(1, 'Alumni Network Platform', 'Networking', 'Connect with 50,000+ alumni worldwide', 'Lifetime', 4.5),
(1, 'Job Placement Program', 'Job Placement', 'Direct partnerships with 200+ tech companies', 'During studies + 2 years', 4.8),
(2, 'Career Services Office', 'Career Counseling', 'Career guidance and job search support', '1 year post-grad', 4.2),
(2, 'Industry Mentorship Program', 'Mentorship', 'Paired with industry professionals', 'During studies', 4.4),
(3, 'Executive Coaching', 'Career Counseling', 'Leadership development and career strategy', 'Lifetime', 4.9),
(3, 'Recruitment Events', 'Job Placement', 'Exclusive access to top employers', 'During studies + 1 year', 4.6),
(4, 'Co-op Program', 'Internship', 'Paid internships with leading engineering firms', 'During studies', 4.7),
(5, 'Graduate School Advising', 'Academic Support', 'Guidance for advanced degree programs', '2 years post-grad', 4.3),
-- Adding support services for VIT and RVR
(4, 'AI Research Lab Access', 'Research', 'Access to cutting-edge AI research facilities and GPU clusters', 'During studies', 4.8),
(4, 'Industry Partnership Program', 'Job Placement', 'Partnerships with top tech companies for AI roles', 'During studies + 2 years', 4.7),
(5, 'Textile Industry Network', 'Networking', 'Connect with textile industry professionals and manufacturers', 'Lifetime', 4.1),
(5, 'Technical Training Center', 'Skill Development', 'Hands-on training with textile machinery and chemical processes', 'During studies', 4.4),
-- Additional support service for Chemical Engineering students
(5, 'Chemical Lab Facilities', 'Research', 'State-of-the-art chemical engineering labs and equipment', 'During studies', 4.3);

-- Insert program skills
INSERT INTO program_skills (program_id, skill_name, skill_category, proficiency_level, market_demand_score) VALUES
(1, 'Python Programming', 'Technical', 'Advanced', 4.9),
(1, 'Data Structures & Algorithms', 'Technical', 'Advanced', 4.8),
(1, 'Web Development', 'Technical', 'Intermediate', 4.6),
(2, 'Machine Learning', 'Technical', 'Advanced', 5.0),
(2, 'Deep Learning', 'Technical', 'Advanced', 4.9),
(2, 'Statistical Analysis', 'Technical', 'Advanced', 4.7),
(4, 'Financial Analysis', 'Industry-Specific', 'Advanced', 4.5),
(4, 'Strategic Planning', 'Soft Skills', 'Intermediate', 4.4),
(4, 'Leadership', 'Soft Skills', 'Intermediate', 4.6),
(8, 'Neural Networks', 'Technical', 'Advanced', 5.0),
(8, 'Natural Language Processing', 'Technical', 'Advanced', 4.9),
-- Adding skills for VIT AI program
(11, 'Machine Learning', 'Technical', 'Advanced', 5.0),
(11, 'Deep Learning', 'Technical', 'Advanced', 5.0),
(11, 'Computer Vision', 'Technical', 'Advanced', 4.9),
(11, 'Natural Language Processing', 'Technical', 'Advanced', 4.9),
(11, 'Reinforcement Learning', 'Technical', 'Advanced', 4.8),
(11, 'Python & TensorFlow', 'Technical', 'Advanced', 4.9),
-- Skills for Textile Engineering (program_id 12)
(12, 'Textile Technology', 'Industry-Specific', 'Advanced', 4.0),
(12, 'Fabric Design', 'Industry-Specific', 'Advanced', 3.9),
(12, 'Quality Control', 'Industry-Specific', 'Intermediate', 4.1),
(12, 'Weaving & Knitting', 'Industry-Specific', 'Advanced', 3.8),
(12, 'Dyeing & Printing', 'Industry-Specific', 'Advanced', 4.0),
(12, 'Textile Testing', 'Technical', 'Intermediate', 3.9),
-- Skills for Chemical Engineering (program_id 13)
(13, 'Chemical Process Design', 'Technical', 'Advanced', 4.4),
(13, 'Process Control', 'Technical', 'Advanced', 4.3),
(13, 'Thermodynamics', 'Technical', 'Advanced', 4.2),
(13, 'Reaction Engineering', 'Technical', 'Advanced', 4.3),
(13, 'Process Safety', 'Industry-Specific', 'Advanced', 4.5),
(13, 'Chemical Plant Operations', 'Industry-Specific', 'Intermediate', 4.2);

-- Insert alumni success stories
INSERT INTO alumni_stories (program_id, graduation_year, current_position, company, career_progression, years_to_success) VALUES
(1, 2019, 'Senior Software Engineer', 'Google', 'Started as SWE I, promoted to SWE II after 2 years, Senior after 4 years', 5),
(2, 2020, 'Lead Data Scientist', 'Netflix', 'Data Analyst → Data Scientist → Lead DS', 4),
(4, 2018, 'VP of Strategy', 'Fortune 500 Company', 'Analyst → Manager → Director → VP', 6),
(8, 2021, 'AI Research Lead', 'OpenAI', 'ML Engineer → Senior ML Engineer → Research Lead', 3),
-- Adding alumni stories for new programs
(11, 2020, 'Senior AI Engineer', 'Google DeepMind', 'AI Engineer → Senior AI Engineer → Team Lead', 4),
-- Alumni story for Textile Engineering
(12, 2019, 'Production Manager', 'Welspun India', 'Textile Engineer → Senior Engineer → Production Manager', 5),
-- Alumni story for Chemical Engineering
(13, 2018, 'Plant Manager', 'Reliance Industries', 'Process Engineer → Senior Engineer → Assistant Manager → Plant Manager', 6);

-- Insert industry trends
INSERT INTO industry_trends (industry_name, year, growth_rate, avg_salary, job_openings, automation_risk, future_outlook) VALUES
('Artificial Intelligence', 2024, 23.5, 145000, 125000, 5.2, 'Excellent'),
('Software Development', 2024, 15.8, 115000, 450000, 12.5, 'Excellent'),
('Data Science', 2024, 18.2, 125000, 85000, 8.5, 'Excellent'),
('Cybersecurity', 2024, 20.5, 110000, 95000, 6.8, 'Excellent'),
('Business Consulting', 2024, 8.5, 95000, 65000, 15.2, 'Good'),
('Finance', 2024, 6.2, 105000, 78000, 22.5, 'Good'),
('Engineering', 2024, 9.8, 88000, 145000, 18.5, 'Good'),
('Healthcare', 2024, 12.5, 82000, 225000, 8.2, 'Excellent'),
-- Separate industry trends for Textile and Chemical industries
('Textile Manufacturing', 2024, 4.5, 68000, 38000, 32.5, 'Moderate'),
('Chemical Engineering', 2024, 7.8, 82000, 52000, 22.5, 'Good');
