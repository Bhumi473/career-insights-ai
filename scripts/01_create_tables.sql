-- Career Outcomes Database Schema
-- Tables for storing university, program, and career outcome data

-- Universities/Institutions table
CREATE TABLE IF NOT EXISTS institutions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    type VARCHAR(100), -- Public, Private, Community College, etc.
    ranking INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Academic Programs table
CREATE TABLE IF NOT EXISTS programs (
    id SERIAL PRIMARY KEY,
    institution_id INTEGER REFERENCES institutions(id),
    name VARCHAR(255) NOT NULL,
    degree_level VARCHAR(100), -- Bachelor's, Master's, PhD, etc.
    field_of_study VARCHAR(255),
    duration_years DECIMAL(3,1),
    total_cost DECIMAL(12,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Career Outcomes table
CREATE TABLE IF NOT EXISTS career_outcomes (
    id SERIAL PRIMARY KEY,
    program_id INTEGER REFERENCES programs(id),
    graduation_year INTEGER NOT NULL,
    employment_rate DECIMAL(5,2), -- Percentage
    avg_starting_salary DECIMAL(12,2),
    median_salary DECIMAL(12,2),
    avg_time_to_employment INTEGER, -- Days
    employed_in_field_rate DECIMAL(5,2), -- Percentage
    continuing_education_rate DECIMAL(5,2), -- Percentage
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Job Placements table
CREATE TABLE IF NOT EXISTS job_placements (
    id SERIAL PRIMARY KEY,
    program_id INTEGER REFERENCES programs(id),
    company_name VARCHAR(255),
    job_title VARCHAR(255),
    industry VARCHAR(255),
    salary_range_min DECIMAL(12,2),
    salary_range_max DECIMAL(12,2),
    placement_count INTEGER DEFAULT 1,
    year INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Post-Graduation Support Services table
CREATE TABLE IF NOT EXISTS support_services (
    id SERIAL PRIMARY KEY,
    institution_id INTEGER REFERENCES institutions(id),
    service_name VARCHAR(255) NOT NULL,
    service_type VARCHAR(100), -- Career Counseling, Job Placement, Networking, Alumni Support, etc.
    description TEXT,
    availability VARCHAR(100), -- During studies, 1 year post-grad, Lifetime, etc.
    rating DECIMAL(3,2), -- 1-5 rating
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Skills Acquired table
CREATE TABLE IF NOT EXISTS program_skills (
    id SERIAL PRIMARY KEY,
    program_id INTEGER REFERENCES programs(id),
    skill_name VARCHAR(255) NOT NULL,
    skill_category VARCHAR(100), -- Technical, Soft Skills, Industry-Specific, etc.
    proficiency_level VARCHAR(50), -- Beginner, Intermediate, Advanced
    market_demand_score DECIMAL(3,2), -- 1-5 score
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Alumni Success Stories table
CREATE TABLE IF NOT EXISTS alumni_stories (
    id SERIAL PRIMARY KEY,
    program_id INTEGER REFERENCES programs(id),
    graduation_year INTEGER,
    current_position VARCHAR(255),
    company VARCHAR(255),
    career_progression TEXT,
    years_to_success INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Industry Trends table
CREATE TABLE IF NOT EXISTS industry_trends (
    id SERIAL PRIMARY KEY,
    industry_name VARCHAR(255) NOT NULL,
    year INTEGER NOT NULL,
    growth_rate DECIMAL(5,2), -- Percentage
    avg_salary DECIMAL(12,2),
    job_openings INTEGER,
    automation_risk DECIMAL(5,2), -- Percentage
    future_outlook VARCHAR(50), -- Excellent, Good, Fair, Declining
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_programs_institution ON programs(institution_id);
CREATE INDEX IF NOT EXISTS idx_career_outcomes_program ON career_outcomes(program_id);
CREATE INDEX IF NOT EXISTS idx_job_placements_program ON job_placements(program_id);
CREATE INDEX IF NOT EXISTS idx_support_services_institution ON support_services(institution_id);
CREATE INDEX IF NOT EXISTS idx_program_skills_program ON program_skills(program_id);
CREATE INDEX IF NOT EXISTS idx_alumni_stories_program ON alumni_stories(program_id);
