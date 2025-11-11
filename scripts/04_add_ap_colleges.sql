-- Add more Andhra Pradesh colleges to Career Insights Platform

-- Insert additional Andhra Pradesh institutions
INSERT INTO institutions (name, location, type, ranking) VALUES
('Vignan's Foundation for Science Technology Research (VFSTR)', 'Guntur, Andhra Pradesh', 'Private', 12),
('Nirula Institute of Technology', 'Guntur, Andhra Pradesh', 'Private', 45),
('LARA Institute of Science and Technology', 'Vijayawada, Andhra Pradesh', 'Private', 52),
('Vignan University Vizag', 'Visakhapatnam, Andhra Pradesh', 'Private', 28),
('VVIT (Vignan Vardhaman Institute of Technology)', 'Visakhapatnam, Andhra Pradesh', 'Private', 38),
('Andhra University', 'Visakhapatnam, Andhra Pradesh', 'Government', 18),
('Sri Vasavi Engineering College', 'Tadepalligudem, Andhra Pradesh', 'Private', 62),
('JNTU Hyderabad Regional Centre', 'Hyderabad, Telangana', 'Government', 25),
('CMR Institute of Technology', 'Hyderabad, Telangana', 'Private', 48),
('Malla Reddy Engineering College', 'Hyderabad, Telangana', 'Private', 55);

-- Insert programs for VFSTR
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(6, 'Computer Science and Engineering', 'Bachelor''s', 'Technology', 4, 180000),
(6, 'Electrical and Electronics Engineering', 'Bachelor''s', 'Engineering', 4, 175000),
(6, 'Mechanical Engineering', 'Bachelor''s', 'Engineering', 4, 165000),
(6, 'Civil Engineering', 'Bachelor''s', 'Engineering', 4, 150000),
(6, 'Information Technology', 'Bachelor''s', 'Technology', 4, 185000),
(6, 'Master of Technology in Computer Science', 'Master''s', 'Technology', 2, 110000),
(6, 'MBA', 'Master''s', 'Business', 2, 145000);

-- Insert programs for Nirula Institute
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(7, 'Computer Science and Engineering', 'Bachelor''s', 'Technology', 4, 160000),
(7, 'Electronics and Communication Engineering', 'Bachelor''s', 'Engineering', 4, 155000),
(7, 'Mechanical Engineering', 'Bachelor''s', 'Engineering', 4, 150000),
(7, 'Information Technology', 'Bachelor''s', 'Technology', 4, 165000),
(7, 'Bachelor of Business Administration', 'Bachelor''s', 'Business', 4, 140000);

-- Insert programs for LARA Institute
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(8, 'Computer Science and Engineering', 'Bachelor''s', 'Technology', 4, 155000),
(8, 'Electronics and Communication Engineering', 'Bachelor''s', 'Engineering', 4, 150000),
(8, 'Biotechnology', 'Bachelor''s', 'Science', 4, 145000),
(8, 'Information Technology', 'Bachelor''s', 'Technology', 4, 160000),
(8, 'Mechanical Engineering', 'Bachelor''s', 'Engineering', 4, 148000);

-- Insert programs for Vignan Vizag
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(9, 'Computer Science and Engineering', 'Bachelor''s', 'Technology', 4, 175000),
(9, 'Electrical Engineering', 'Bachelor''s', 'Engineering', 4, 170000),
(9, 'Mechanical Engineering', 'Bachelor''s', 'Engineering', 4, 165000),
(9, 'Civil Engineering', 'Bachelor''s', 'Engineering', 4, 155000),
(9, 'Information Technology', 'Bachelor''s', 'Technology', 4, 180000),
(9, 'Master of Technology in Artificial Intelligence', 'Master''s', 'Technology', 2, 125000);

-- Insert programs for VVIT
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(10, 'Computer Science and Engineering', 'Bachelor''s', 'Technology', 4, 170000),
(10, 'Electronics and Communication Engineering', 'Bachelor''s', 'Engineering', 4, 165000),
(10, 'Mechanical Engineering', 'Bachelor''s', 'Engineering', 4, 160000),
(10, 'Information Technology', 'Bachelor''s', 'Technology', 4, 175000),
(10, 'Electrical Engineering', 'Bachelor''s', 'Engineering', 4, 168000),
(10, 'Bachelor of Business Administration', 'Bachelor''s', 'Business', 4, 145000);

-- Insert programs for Andhra University
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(11, 'Computer Science', 'Bachelor''s', 'Technology', 4, 95000),
(11, 'Physics', 'Bachelor''s', 'Science', 4, 85000),
(11, 'Chemistry', 'Bachelor''s', 'Science', 4, 85000),
(11, 'Mathematics', 'Bachelor''s', 'Science', 4, 80000),
(11, 'English Literature', 'Bachelor''s', 'Humanities', 4, 75000),
(11, 'Master of Science in Computer Science', 'Master''s', 'Technology', 2, 95000);

-- Insert programs for Sri Vasavi
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(12, 'Computer Science and Engineering', 'Bachelor''s', 'Technology', 4, 145000),
(12, 'Electronics and Communication Engineering', 'Bachelor''s', 'Engineering', 4, 140000),
(12, 'Mechanical Engineering', 'Bachelor''s', 'Engineering', 4, 135000),
(12, 'Civil Engineering', 'Bachelor''s', 'Engineering', 4, 130000),
(12, 'Information Technology', 'Bachelor''s', 'Technology', 4, 150000);

-- Insert programs for JNTU Hyderabad RC
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(13, 'Computer Science and Engineering', 'Bachelor''s', 'Technology', 4, 85000),
(13, 'Electronics and Communication Engineering', 'Bachelor''s', 'Engineering', 4, 80000),
(13, 'Mechanical Engineering', 'Bachelor''s', 'Engineering', 4, 75000),
(13, 'Civil Engineering', 'Bachelor''s', 'Engineering', 4, 70000),
(13, 'Information Technology', 'Bachelor''s', 'Technology', 4, 88000);

-- Insert programs for CMR Institute
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(14, 'Computer Science and Engineering', 'Bachelor''s', 'Technology', 4, 160000),
(14, 'Electronics and Communication Engineering', 'Bachelor''s', 'Engineering', 4, 155000),
(14, 'Mechanical Engineering', 'Bachelor''s', 'Engineering', 4, 150000),
(14, 'Civil Engineering', 'Bachelor''s', 'Engineering', 4, 145000),
(14, 'Electrical Engineering', 'Bachelor''s', 'Engineering', 4, 158000),
(14, 'MBA', 'Master''s', 'Business', 2, 135000);

-- Insert programs for Malla Reddy
INSERT INTO programs (institution_id, name, degree_level, field_of_study, duration_years, total_cost) VALUES
(15, 'Computer Science and Engineering', 'Bachelor''s', 'Technology', 4, 155000),
(15, 'Electronics and Communication Engineering', 'Bachelor''s', 'Engineering', 4, 150000),
(15, 'Mechanical Engineering', 'Bachelor''s', 'Engineering', 4, 145000),
(15, 'Civil Engineering', 'Bachelor''s', 'Engineering', 4, 140000),
(15, 'Information Technology', 'Bachelor''s', 'Technology', 4, 160000),
(15, 'Aeronautical Engineering', 'Bachelor''s', 'Engineering', 4, 175000);
