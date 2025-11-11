export async function GET(req: Request, { params }: { params: Promise<{ programId: string }> }) {
  const { programId } = await params

  const details: Record<string, any> = {
    "1": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 89.0,
          avg_starting_salary: 696000, // ₹6.96 LPA
          median_salary: 696000, // ₹6.96 LPA
          avg_time_to_employment: 60,
          employed_in_field_rate: 82.0,
          placed_count: 811,
        },
        {
          graduation_year: 2023,
          employment_rate: 88.0,
          avg_starting_salary: 660000, // ₹6.6 LPA (approx prior year)
          median_salary: 650000, // ₹6.5 LPA
          avg_time_to_employment: 62,
          employed_in_field_rate: 80.0,
        },
      ],
      placements: [
        {
          company_name: "Amazon",
          job_title: "SDE 1",
          industry: "Technology",
          salary_range_min: 500000,
          salary_range_max: 1200000,
          placement_count: 20,
        },
        {
          company_name: "Infosys",
          job_title: "Systems Engineer",
          industry: "IT Services",
          salary_range_min: 400000,
          salary_range_max: 700000,
          placement_count: 60,
        },
        {
          company_name: "TCS",
          job_title: "Assistant System Eng",
          industry: "IT Services",
          salary_range_min: 400000,
          salary_range_max: 750000,
          placement_count: 55,
        },
        {
          company_name: "Wipro",
          job_title: "Project Engineer",
          industry: "IT Services",
          salary_range_min: 400000,
          salary_range_max: 700000,
          placement_count: 40,
        },
        {
          company_name: "Accenture",
          job_title: "Associate Software Eng",
          industry: "Consulting/IT",
          salary_range_min: 450000,
          salary_range_max: 900000,
          placement_count: 35,
        },
        {
          company_name: "Samsung",
          job_title: "Engineer",
          industry: "Electronics",
          salary_range_min: 700000,
          salary_range_max: 1500000,
          placement_count: 5,
        },
        {
          company_name: "Cognizant",
          job_title: "Programmer Analyst",
          industry: "IT Services",
          salary_range_min: 450000,
          salary_range_max: 800000,
          placement_count: 45,
        },
      ],
      skills: [
        {
          skill_name: "Data Structures & Algorithms",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.8,
        },
        {
          skill_name: "Web Development",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.5,
        },
        {
          skill_name: "Databases (SQL/NoSQL)",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.4,
        },
      ],
    },
    "2": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 90.0,
          avg_starting_salary: 620000, // ₹6.2 LPA
          median_salary: 620000, // ₹6.2 LPA
          avg_time_to_employment: 55,
          employed_in_field_rate: 84.0,
          placed_count: 94,
        },
      ],
      placements: [
        {
          company_name: "Infosys",
          job_title: "Data Analyst",
          industry: "IT Services",
          salary_range_min: 500000,
          salary_range_max: 900000,
          placement_count: 8,
        },
        {
          company_name: "Accenture",
          job_title: "Data Engineer",
          industry: "Consulting",
          salary_range_min: 600000,
          salary_range_max: 1100000,
          placement_count: 6,
        },
        {
          company_name: "TCS",
          job_title: "Data Scientist",
          industry: "IT Services",
          salary_range_min: 600000,
          salary_range_max: 1000000,
          placement_count: 7,
        },
      ],
      skills: [
        {
          skill_name: "Machine Learning",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.9,
        },
        {
          skill_name: "Python for Data Science",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.8,
        },
        {
          skill_name: "Statistics & EDA",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.6,
        },
      ],
    },
    "3": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 88.5,
          avg_starting_salary: 5810000, // ₹58.1 LPA
          median_salary: 5478000, // ₹54.78 LPA
          avg_time_to_employment: 58,
          employed_in_field_rate: 82.5,
        },
        {
          graduation_year: 2023,
          employment_rate: 86.8,
          avg_starting_salary: 5561000, // ₹55.61 LPA
          median_salary: 5312000, // ₹53.12 LPA
          avg_time_to_employment: 62,
          employed_in_field_rate: 80.2,
        },
      ],
      placements: [
        {
          company_name: "Tata Motors",
          job_title: "Mechanical Engineer",
          industry: "Automotive",
          salary_range_min: 5644000, // ₹56.44 LPA
          salary_range_max: 7470000, // ₹74.7 LPA
          placement_count: 10,
        },
        {
          company_name: "Larsen & Toubro",
          job_title: "Design Engineer",
          industry: "Engineering",
          salary_range_min: 5395000, // ₹53.95 LPA
          salary_range_max: 7221000, // ₹72.21 LPA
          placement_count: 8,
        },
        {
          company_name: "Mahindra & Mahindra",
          job_title: "Production Engineer",
          industry: "Automotive",
          salary_range_min: 5229000, // ₹52.29 LPA
          salary_range_max: 6972000, // ₹69.72 LPA
          placement_count: 7,
        },
      ],
      skills: [
        {
          skill_name: "CAD/CAM",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.3,
        },
        {
          skill_name: "Thermodynamics",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.1,
        },
        {
          skill_name: "Manufacturing Processes",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.2,
        },
      ],
    },
    "4": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 91.5,
          avg_starting_salary: 6640000, // ₹66.4 LPA
          median_salary: 6225000, // ₹62.25 LPA
          avg_time_to_employment: 48,
          employed_in_field_rate: 85.5,
        },
        {
          graduation_year: 2023,
          employment_rate: 89.8,
          avg_starting_salary: 6391000, // ₹63.91 LPA
          median_salary: 6059000, // ₹60.59 LPA
          avg_time_to_employment: 52,
          employed_in_field_rate: 83.2,
        },
      ],
      placements: [
        {
          company_name: "Deloitte",
          job_title: "Business Analyst",
          industry: "Consulting",
          salary_range_min: 6640000, // ₹66.4 LPA
          salary_range_max: 8715000, // ₹87.15 LPA
          placement_count: 9,
        },
        {
          company_name: "KPMG",
          job_title: "Management Consultant",
          industry: "Consulting",
          salary_range_min: 6225000, // ₹62.25 LPA
          salary_range_max: 8300000, // ₹83 LPA
          placement_count: 7,
        },
        {
          company_name: "Accenture",
          job_title: "Strategy Consultant",
          industry: "Consulting",
          salary_range_min: 6972000, // ₹69.72 LPA
          salary_range_max: 9130000, // ₹91.3 LPA
          placement_count: 8,
        },
      ],
      skills: [
        {
          skill_name: "Business Strategy",
          skill_category: "Business",
          proficiency_level: "Advanced",
          market_demand_score: 4.5,
        },
        {
          skill_name: "Financial Analysis",
          skill_category: "Business",
          proficiency_level: "Advanced",
          market_demand_score: 4.4,
        },
        {
          skill_name: "Project Management",
          skill_category: "Business",
          proficiency_level: "Intermediate",
          market_demand_score: 4.6,
        },
      ],
    },
    "8": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 90.0,
          avg_starting_salary: 620000, // ₹6.2 LPA (aligned with MTech median)
          median_salary: 620000, // ₹6.2 LPA
          avg_time_to_employment: 55,
          employed_in_field_rate: 85.0,
        },
      ],
      placements: [
        {
          company_name: "Amazon",
          job_title: "Applied Scientist (Jr.)",
          industry: "AI/ML",
          salary_range_min: 800000,
          salary_range_max: 1500000,
          placement_count: 3,
        },
        {
          company_name: "Infosys",
          job_title: "AI Engineer",
          industry: "IT Services",
          salary_range_min: 600000,
          salary_range_max: 1100000,
          placement_count: 6,
        },
        {
          company_name: "Cognizant",
          job_title: "ML Engineer",
          industry: "IT Services",
          salary_range_min: 600000,
          salary_range_max: 1000000,
          placement_count: 5,
        },
      ],
      skills: [
        {
          skill_name: "Deep Learning",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.9,
        },
        {
          skill_name: "Computer Vision",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.8,
        },
        {
          skill_name: "MLOps",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.5,
        },
      ],
    },
    "11": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 96.8,
          avg_starting_salary: 11205000, // ₹11.205 LPA
          median_salary: 10790000, // ₹10.79 LPA
          avg_time_to_employment: 35,
          employed_in_field_rate: 93.5,
        },
        {
          graduation_year: 2023,
          employment_rate: 95.2,
          avg_starting_salary: 10624000, // ₹10.624 LPA
          median_salary: 10375000, // ₹10.375 LPA
          avg_time_to_employment: 40,
          employed_in_field_rate: 91.8,
        },
      ],
      placements: [
        {
          company_name: "Google AI",
          job_title: "AI Engineer",
          industry: "AI/ML",
          salary_range_min: 11620000, // ₹11.62 LPA
          salary_range_max: 14940000, // ₹14.94 LPA
          placement_count: 5,
        },
        {
          company_name: "Microsoft Research",
          job_title: "Machine Learning Engineer",
          industry: "AI/ML",
          salary_range_min: 11205000, // ₹11.205 LPA
          salary_range_max: 14525000, // ₹14.525 LPA
          placement_count: 4,
        },
        {
          company_name: "NVIDIA",
          job_title: "Deep Learning Engineer",
          industry: "Technology",
          salary_range_min: 10790000, // ₹10.79 LPA
          salary_range_max: 14110000, // ₹14.11 LPA
          placement_count: 6,
        },
        {
          company_name: "Amazon AI",
          job_title: "Applied Scientist",
          industry: "AI/ML",
          salary_range_min: 12035000, // ₹12.035 LPA
          salary_range_max: 15355000, // ₹15.355 LPA
          placement_count: 3,
        },
      ],
      skills: [
        {
          skill_name: "Machine Learning",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 5.0,
        },
        {
          skill_name: "Deep Learning",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 5.0,
        },
        {
          skill_name: "Computer Vision",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.9,
        },
        {
          skill_name: "Natural Language Processing",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.9,
        },
        {
          skill_name: "Reinforcement Learning",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.8,
        },
        {
          skill_name: "Python & TensorFlow",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.9,
        },
      ],
    },
    "12": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 84.5,
          avg_starting_salary: 5644000, // ₹56.44 LPA
          median_salary: 5395000, // ₹53.95 LPA
          avg_time_to_employment: 62,
          employed_in_field_rate: 79.5,
        },
        {
          graduation_year: 2023,
          employment_rate: 82.8,
          avg_starting_salary: 5312000, // ₹53.12 LPA
          median_salary: 5146000, // ₹51.46 LPA
          avg_time_to_employment: 68,
          employed_in_field_rate: 77.2,
        },
      ],
      placements: [
        {
          company_name: "Arvind Limited",
          job_title: "Textile Process Engineer",
          industry: "Textile",
          salary_range_min: 5146000, // ₹51.46 LPA
          salary_range_max: 6474000, // ₹64.74 LPA
          placement_count: 7,
        },
        {
          company_name: "Welspun India",
          job_title: "Quality Control Engineer",
          industry: "Textile",
          salary_range_min: 4980000, // ₹4.98 LPA
          salary_range_max: 6225000, // ₹6.225 LPA
          placement_count: 6,
        },
        {
          company_name: "Vardhman Textiles",
          job_title: "Production Engineer",
          industry: "Textile",
          salary_range_min: 5395000, // ₹53.95 LPA
          salary_range_max: 6640000, // ₹66.4 LPA
          placement_count: 5,
        },
        {
          company_name: "Trident Group",
          job_title: "Textile Designer",
          industry: "Textile",
          salary_range_min: 4814000, // ₹4.814 LPA
          salary_range_max: 5976000, // ₹5.976 LPA
          placement_count: 4,
        },
      ],
      skills: [
        {
          skill_name: "Textile Technology",
          skill_category: "Industry-Specific",
          proficiency_level: "Advanced",
          market_demand_score: 4.0,
        },
        {
          skill_name: "Fabric Design",
          skill_category: "Industry-Specific",
          proficiency_level: "Intermediate",
          market_demand_score: 3.9,
        },
        {
          skill_name: "Quality Control",
          skill_category: "Industry-Specific",
          proficiency_level: "Advanced",
          market_demand_score: 4.1,
        },
        {
          skill_name: "Weaving & Knitting",
          skill_category: "Industry-Specific",
          proficiency_level: "Intermediate",
          market_demand_score: 3.8,
        },
        {
          skill_name: "Dyeing & Printing",
          skill_category: "Industry-Specific",
          proficiency_level: "Intermediate",
          market_demand_score: 4.0,
        },
        {
          skill_name: "Textile Testing",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 3.9,
        },
      ],
    },
    "13": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 89.5,
          avg_starting_salary: 6806000, // ₹68.06 LPA
          median_salary: 6474000, // ₹64.74 LPA
          avg_time_to_employment: 52,
          employed_in_field_rate: 85.5,
        },
        {
          graduation_year: 2023,
          employment_rate: 87.8,
          avg_starting_salary: 6474000, // ₹64.74 LPA
          median_salary: 6225000, // ₹62.25 LPA
          avg_time_to_employment: 58,
          employed_in_field_rate: 83.2,
        },
      ],
      placements: [
        {
          company_name: "Reliance Industries",
          job_title: "Chemical Engineer",
          industry: "Petrochemical",
          salary_range_min: 6474000, // ₹64.74 LPA
          salary_range_max: 7885000, // ₹78.85 LPA
          placement_count: 8,
        },
        {
          company_name: "BASF India",
          job_title: "Process Engineer",
          industry: "Chemical",
          salary_range_min: 6225000, // ₹62.25 LPA
          salary_range_max: 7636000, // ₹76.36 LPA
          placement_count: 6,
        },
        {
          company_name: "Tata Chemicals",
          job_title: "Production Engineer",
          industry: "Chemical",
          salary_range_min: 5976000, // ₹59.76 LPA
          salary_range_max: 7304000, // ₹73.04 LPA
          placement_count: 7,
        },
        {
          company_name: "UPL Limited",
          job_title: "R&D Engineer",
          industry: "Agrochemical",
          salary_range_min: 6640000, // ₹66.4 LPA
          salary_range_max: 8134000, // ₹81.34 LPA
          placement_count: 5,
        },
      ],
      skills: [
        {
          skill_name: "Chemical Process Design",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.4,
        },
        {
          skill_name: "Process Control",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.3,
        },
        {
          skill_name: "Thermodynamics",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.2,
        },
        {
          skill_name: "Reaction Engineering",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.3,
        },
        {
          skill_name: "Process Safety",
          skill_category: "Industry-Specific",
          proficiency_level: "Advanced",
          market_demand_score: 4.5,
        },
        {
          skill_name: "Chemical Plant Operations",
          skill_category: "Industry-Specific",
          proficiency_level: "Intermediate",
          market_demand_score: 4.2,
        },
      ],
    },
    "14": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 92.0,
          avg_starting_salary: 756000,
          median_salary: 720000,
          avg_time_to_employment: 50,
          employed_in_field_rate: 88.0,
          placed_count: 85,
        },
      ],
      placements: [
        {
          company_name: "TCS",
          job_title: "Systems Engineer",
          industry: "IT Services",
          salary_range_min: 600000,
          salary_range_max: 900000,
          placement_count: 15,
        },
        {
          company_name: "Infosys",
          job_title: "Systems Engineer",
          industry: "IT Services",
          salary_range_min: 600000,
          salary_range_max: 850000,
          placement_count: 18,
        },
      ],
      skills: [
        { skill_name: "Java", skill_category: "Technical", proficiency_level: "Advanced", market_demand_score: 4.7 },
        { skill_name: "Python", skill_category: "Technical", proficiency_level: "Advanced", market_demand_score: 4.8 },
      ],
    },
    "15": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 87.5,
          avg_starting_salary: 684000,
          median_salary: 650000,
          avg_time_to_employment: 55,
          employed_in_field_rate: 80.0,
          placed_count: 70,
        },
      ],
      placements: [
        {
          company_name: "Qualcomm",
          job_title: "Engineer",
          industry: "Telecom",
          salary_range_min: 650000,
          salary_range_max: 950000,
          placement_count: 8,
        },
      ],
      skills: [
        {
          skill_name: "Embedded Systems",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.6,
        },
        {
          skill_name: "Digital Design",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.3,
        },
      ],
    },
    "16": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 82.0,
          avg_starting_salary: 528000,
          median_salary: 504000,
          avg_time_to_employment: 75,
          employed_in_field_rate: 74.0,
          placed_count: 45,
        },
      ],
      placements: [
        {
          company_name: "Biocon",
          job_title: "Biotech Engineer",
          industry: "Biotechnology",
          salary_range_min: 500000,
          salary_range_max: 750000,
          placement_count: 12,
        },
      ],
      skills: [
        {
          skill_name: "Molecular Biology",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.4,
        },
        {
          skill_name: "Genetics",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.2,
        },
      ],
    },
    "17": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 94.5,
          avg_starting_salary: 900000,
          median_salary: 840000,
          avg_time_to_employment: 45,
          employed_in_field_rate: 90.0,
          placed_count: 95,
        },
      ],
      placements: [
        {
          company_name: "Deloitte",
          job_title: "Consultant",
          industry: "Consulting",
          salary_range_min: 900000,
          salary_range_max: 1200000,
          placement_count: 20,
        },
        {
          company_name: "McKinsey",
          job_title: "Business Analyst",
          industry: "Consulting",
          salary_range_min: 950000,
          salary_range_max: 1300000,
          placement_count: 10,
        },
      ],
      skills: [
        {
          skill_name: "Business Analytics",
          skill_category: "Business",
          proficiency_level: "Advanced",
          market_demand_score: 4.8,
        },
        {
          skill_name: "Financial Modeling",
          skill_category: "Business",
          proficiency_level: "Advanced",
          market_demand_score: 4.7,
        },
      ],
    },
    "18": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 91.5,
          avg_starting_salary: 792000,
          median_salary: 756000,
          avg_time_to_employment: 48,
          employed_in_field_rate: 86.0,
          placed_count: 82,
        },
      ],
      placements: [
        {
          company_name: "Tata Motors",
          job_title: "Design Engineer",
          industry: "Automotive",
          salary_range_min: 750000,
          salary_range_max: 1050000,
          placement_count: 14,
        },
      ],
      skills: [
        { skill_name: "CAD", skill_category: "Technical", proficiency_level: "Advanced", market_demand_score: 4.5 },
      ],
    },
    "19": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 95.0,
          avg_starting_salary: 840000,
          median_salary: 804000,
          avg_time_to_employment: 40,
          employed_in_field_rate: 92.0,
          placed_count: 95,
        },
      ],
      placements: [
        {
          company_name: "Google",
          job_title: "Data Scientist",
          industry: "AI/ML",
          salary_range_min: 900000,
          salary_range_max: 1500000,
          placement_count: 8,
        },
      ],
      skills: [
        {
          skill_name: "Machine Learning",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.9,
        },
      ],
    },
    "20": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 93.5,
          avg_starting_salary: 828000,
          median_salary: 792000,
          avg_time_to_employment: 42,
          employed_in_field_rate: 89.0,
          placed_count: 88,
        },
      ],
      placements: [
        {
          company_name: "Cisco",
          job_title: "Security Engineer",
          industry: "Cybersecurity",
          salary_range_min: 800000,
          salary_range_max: 1200000,
          placement_count: 12,
        },
      ],
      skills: [
        {
          skill_name: "Network Security",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.8,
        },
      ],
    },
    "21": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 89.0,
          avg_starting_salary: 900000,
          median_salary: 864000,
          avg_time_to_employment: 50,
          employed_in_field_rate: 85.0,
          placed_count: 71,
        },
      ],
      placements: [
        {
          company_name: "HAL",
          job_title: "Aerospace Engineer",
          industry: "Aerospace",
          salary_range_min: 900000,
          salary_range_max: 1300000,
          placement_count: 10,
        },
      ],
      skills: [
        {
          skill_name: "Aircraft Design",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.6,
        },
      ],
    },
    "101": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 88.5,
          avg_starting_salary: 672000,
          median_salary: 640000,
          avg_time_to_employment: 55,
          employed_in_field_rate: 81.0,
          placed_count: 68,
        },
      ],
      placements: [
        {
          company_name: "Siemens",
          job_title: "Electrical Engineer",
          industry: "Industrial",
          salary_range_min: 650000,
          salary_range_max: 950000,
          placement_count: 10,
        },
      ],
      skills: [
        {
          skill_name: "Power Systems",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.4,
        },
      ],
    },
    "102": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 87.0,
          avg_starting_salary: 648000,
          median_salary: 620000,
          avg_time_to_employment: 60,
          employed_in_field_rate: 79.0,
          placed_count: 65,
        },
      ],
      placements: [
        {
          company_name: "Mahindra",
          job_title: "Mechanical Engineer",
          industry: "Automotive",
          salary_range_min: 600000,
          salary_range_max: 900000,
          placement_count: 12,
        },
      ],
      skills: [
        {
          skill_name: "Thermodynamics",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.3,
        },
      ],
    },
    "103": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 85.5,
          avg_starting_salary: 612000,
          median_salary: 588000,
          avg_time_to_employment: 65,
          employed_in_field_rate: 77.0,
          placed_count: 58,
        },
      ],
      placements: [
        {
          company_name: "L&T",
          job_title: "Civil Engineer",
          industry: "Construction",
          salary_range_min: 600000,
          salary_range_max: 850000,
          placement_count: 14,
        },
      ],
      skills: [
        {
          skill_name: "Structural Analysis",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.2,
        },
      ],
    },
    "104": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 80.5,
          avg_starting_salary: 528000,
          median_salary: 504000,
          avg_time_to_employment: 70,
          employed_in_field_rate: 72.0,
          placed_count: 42,
        },
      ],
      placements: [
        {
          company_name: "ICAR",
          job_title: "Agricultural Engineer",
          industry: "Agriculture",
          salary_range_min: 500000,
          salary_range_max: 700000,
          placement_count: 8,
        },
      ],
      skills: [
        {
          skill_name: "Farm Mechanization",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 3.9,
        },
      ],
    },
    "105": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 93.5,
          avg_starting_salary: 804000,
          median_salary: 768000,
          avg_time_to_employment: 45,
          employed_in_field_rate: 90.0,
          placed_count: 92,
        },
      ],
      placements: [
        {
          company_name: "Microsoft",
          job_title: "SDE",
          industry: "Technology",
          salary_range_min: 900000,
          salary_range_max: 1400000,
          placement_count: 15,
        },
      ],
      skills: [
        {
          skill_name: "Cloud Computing",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.9,
        },
      ],
    },
    "106": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 86.0,
          avg_starting_salary: 816000,
          median_salary: 780000,
          avg_time_to_employment: 55,
          employed_in_field_rate: 80.0,
          placed_count: 68,
        },
      ],
      placements: [
        {
          company_name: "Boeing",
          job_title: "Aerospace Intern",
          industry: "Aerospace",
          salary_range_min: 800000,
          salary_range_max: 1200000,
          placement_count: 9,
        },
      ],
      skills: [
        {
          skill_name: "Flight Mechanics",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.5,
        },
      ],
    },
    "107": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 84.0,
          avg_starting_salary: 576000,
          median_salary: 552000,
          avg_time_to_employment: 68,
          employed_in_field_rate: 76.0,
          placed_count: 52,
        },
      ],
      placements: [
        {
          company_name: "HCC",
          job_title: "Site Engineer",
          industry: "Construction",
          salary_range_min: 550000,
          salary_range_max: 800000,
          placement_count: 12,
        },
      ],
      skills: [
        {
          skill_name: "Project Management",
          skill_category: "Business",
          proficiency_level: "Intermediate",
          market_demand_score: 4.3,
        },
      ],
    },
    "108": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 90.0,
          avg_starting_salary: 720000,
          median_salary: 684000,
          avg_time_to_employment: 52,
          employed_in_field_rate: 86.0,
          placed_count: 78,
        },
      ],
      placements: [
        {
          company_name: "Amazon",
          job_title: "SDE",
          industry: "Technology",
          salary_range_min: 750000,
          salary_range_max: 1200000,
          placement_count: 12,
        },
      ],
      skills: [
        {
          skill_name: "Software Development",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.8,
        },
      ],
    },
    "109": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 86.5,
          avg_starting_salary: 660000,
          median_salary: 632000,
          avg_time_to_employment: 58,
          employed_in_field_rate: 79.0,
          placed_count: 62,
        },
      ],
      placements: [
        {
          company_name: "Broadcom",
          job_title: "Design Engineer",
          industry: "Semiconductor",
          salary_range_min: 700000,
          salary_range_max: 1100000,
          placement_count: 10,
        },
      ],
      skills: [
        {
          skill_name: "IC Design",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.6,
        },
      ],
    },
    "110": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 88.0,
          avg_starting_salary: 684000,
          median_salary: 652000,
          avg_time_to_employment: 55,
          employed_in_field_rate: 83.0,
          placed_count: 76,
        },
      ],
      placements: [
        {
          company_name: "Accenture",
          job_title: "Associate",
          industry: "IT Services",
          salary_range_min: 650000,
          salary_range_max: 1000000,
          placement_count: 16,
        },
      ],
      skills: [
        {
          skill_name: "Full Stack Development",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.7,
        },
      ],
    },
    "111": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 85.0,
          avg_starting_salary: 612000,
          median_salary: 588000,
          avg_time_to_employment: 60,
          employed_in_field_rate: 80.0,
          placed_count: 58,
        },
      ],
      placements: [
        {
          company_name: "Infosys",
          job_title: "Associate",
          industry: "IT Services",
          salary_range_min: 600000,
          salary_range_max: 900000,
          placement_count: 18,
        },
      ],
      skills: [
        {
          skill_name: "Web Development",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.5,
        },
      ],
    },
    "112": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 83.5,
          avg_starting_salary: 588000,
          median_salary: 564000,
          avg_time_to_employment: 62,
          employed_in_field_rate: 77.0,
          placed_count: 52,
        },
      ],
      placements: [
        {
          company_name: "Tech Mahindra",
          job_title: "Engineer",
          industry: "IT Services",
          salary_range_min: 550000,
          salary_range_max: 850000,
          placement_count: 14,
        },
      ],
      skills: [
        {
          skill_name: "Telecommunications",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.2,
        },
      ],
    },
    "113": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 82.0,
          avg_starting_salary: 564000,
          median_salary: 540000,
          avg_time_to_employment: 65,
          employed_in_field_rate: 75.0,
          placed_count: 48,
        },
      ],
      placements: [
        {
          company_name: "Volvo",
          job_title: "Trainee Engineer",
          industry: "Automotive",
          salary_range_min: 550000,
          salary_range_max: 800000,
          placement_count: 8,
        },
      ],
      skills: [
        {
          skill_name: "Manufacturing",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.1,
        },
      ],
    },
    "114": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 80.5,
          avg_starting_salary: 540000,
          median_salary: 516000,
          avg_time_to_employment: 68,
          employed_in_field_rate: 73.0,
          placed_count: 42,
        },
      ],
      placements: [
        {
          company_name: "DLF",
          job_title: "Site Engineer",
          industry: "Real Estate",
          salary_range_min: 520000,
          salary_range_max: 750000,
          placement_count: 10,
        },
      ],
      skills: [
        {
          skill_name: "Building Design",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.0,
        },
      ],
    },
    "115": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 78.0,
          avg_starting_salary: 504000,
          median_salary: 480000,
          avg_time_to_employment: 72,
          employed_in_field_rate: 70.0,
          placed_count: 35,
        },
      ],
      placements: [
        {
          company_name: "JK Tyre",
          job_title: "Agricultural Specialist",
          industry: "Agriculture",
          salary_range_min: 480000,
          salary_range_max: 650000,
          placement_count: 7,
        },
      ],
      skills: [
        {
          skill_name: "Sustainable Farming",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 3.8,
        },
      ],
    },
    "116": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 89.5,
          avg_starting_salary: 708000,
          median_salary: 672000,
          avg_time_to_employment: 52,
          employed_in_field_rate: 85.0,
          placed_count: 80,
        },
      ],
      placements: [
        {
          company_name: "Cognizant",
          job_title: "Programmer",
          industry: "IT Services",
          salary_range_min: 700000,
          salary_range_max: 1050000,
          placement_count: 18,
        },
      ],
      skills: [
        {
          skill_name: "Database Management",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.6,
        },
      ],
    },
    "117": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 86.5,
          avg_starting_salary: 636000,
          median_salary: 612000,
          avg_time_to_employment: 58,
          employed_in_field_rate: 78.0,
          placed_count: 56,
        },
      ],
      placements: [
        {
          company_name: "Komatsu",
          job_title: "Design Engineer",
          industry: "Heavy Equipment",
          salary_range_min: 620000,
          salary_range_max: 900000,
          placement_count: 9,
        },
      ],
      skills: [
        {
          skill_name: "Equipment Design",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.2,
        },
      ],
    },
    "118": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 87.5,
          avg_starting_salary: 672000,
          median_salary: 640000,
          avg_time_to_employment: 55,
          employed_in_field_rate: 82.0,
          placed_count: 70,
        },
      ],
      placements: [
        {
          company_name: "HCL",
          job_title: "Software Engineer",
          industry: "IT Services",
          salary_range_min: 650000,
          salary_range_max: 1000000,
          placement_count: 16,
        },
      ],
      skills: [
        {
          skill_name: "Systems Integration",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.5,
        },
      ],
    },
    "119": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 84.0,
          avg_starting_salary: 576000,
          median_salary: 552000,
          avg_time_to_employment: 62,
          employed_in_field_rate: 78.0,
          placed_count: 54,
        },
      ],
      placements: [
        {
          company_name: "Wipro",
          job_title: "Engineer",
          industry: "IT Services",
          salary_range_min: 550000,
          salary_range_max: 850000,
          placement_count: 20,
        },
      ],
      skills: [
        {
          skill_name: "UNIX Administration",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.2,
        },
      ],
    },
    "120": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 81.5,
          avg_starting_salary: 528000,
          median_salary: 504000,
          avg_time_to_employment: 68,
          employed_in_field_rate: 74.0,
          placed_count: 42,
        },
      ],
      placements: [
        {
          company_name: "Godrej",
          job_title: "Junior Engineer",
          industry: "Manufacturing",
          salary_range_min: 500000,
          salary_range_max: 750000,
          placement_count: 8,
        },
      ],
      skills: [
        {
          skill_name: "Production Engineering",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.0,
        },
      ],
    },
    "121": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 86.0,
          avg_starting_salary: 612000,
          median_salary: 588000,
          avg_time_to_employment: 60,
          employed_in_field_rate: 80.0,
          placed_count: 55,
        },
      ],
      placements: [
        {
          company_name: "Capgemini",
          job_title: "Analyst",
          industry: "IT Services",
          salary_range_min: 600000,
          salary_range_max: 900000,
          placement_count: 14,
        },
      ],
      skills: [
        {
          skill_name: "IT Support",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.3,
        },
      ],
    },
    "122": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 82.0,
          avg_starting_salary: 540000,
          median_salary: 516000,
          avg_time_to_employment: 65,
          employed_in_field_rate: 76.0,
          placed_count: 48,
        },
      ],
      placements: [
        {
          company_name: "Syntel",
          job_title: "Associate",
          industry: "IT Services",
          salary_range_min: 530000,
          salary_range_max: 800000,
          placement_count: 16,
        },
      ],
      skills: [
        {
          skill_name: "Software Testing",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.1,
        },
      ],
    },
    "123": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 79.5,
          avg_starting_salary: 504000,
          median_salary: 480000,
          avg_time_to_employment: 70,
          employed_in_field_rate: 72.0,
          placed_count: 38,
        },
      ],
      placements: [
        {
          company_name: "NTPC",
          job_title: "Trainee",
          industry: "Energy",
          salary_range_min: 480000,
          salary_range_max: 700000,
          placement_count: 12,
        },
      ],
      skills: [
        {
          skill_name: "Thermal Engineering",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 3.9,
        },
      ],
    },
    "124": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 89.0,
          avg_starting_salary: 696000,
          median_salary: 660000,
          avg_time_to_employment: 54,
          employed_in_field_rate: 84.0,
          placed_count: 80,
        },
      ],
      placements: [
        {
          company_name: "TCS",
          job_title: "Senior Developer",
          industry: "IT Services",
          salary_range_min: 700000,
          salary_range_max: 1100000,
          placement_count: 18,
        },
      ],
      skills: [
        {
          skill_name: "Mobile Development",
          skill_category: "Technical",
          proficiency_level: "Advanced",
          market_demand_score: 4.7,
        },
      ],
    },
    "125": {
      outcomes: [
        {
          graduation_year: 2024,
          employment_rate: 87.5,
          avg_starting_salary: 660000,
          median_salary: 632000,
          avg_time_to_employment: 56,
          employed_in_field_rate: 81.0,
          placed_count: 70,
        },
      ],
      placements: [
        {
          company_name: "Infosys",
          job_title: "System Executive",
          industry: "IT Services",
          salary_range_min: 640000,
          salary_range_max: 950000,
          placement_count: 18,
        },
      ],
      skills: [
        {
          skill_name: "Network Administration",
          skill_category: "Technical",
          proficiency_level: "Intermediate",
          market_demand_score: 4.4,
        },
      ],
    },
  }

  const detail = details[programId]

  if (!detail) {
    return Response.json({ error: "Program details not found" }, { status: 404 })
  }

  return Response.json(detail)
}
