"""
FastAPI Backend for Career Insights AI Platform
Provides REST API endpoints for career data and AI-powered insights
"""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
import os
from datetime import datetime

app = FastAPI(
    title="Career Insights AI API",
    description="AI-powered career outcomes and post-graduation support insights for parents",
    version="1.0.0"
)

# CORS middleware for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database connection helper
def get_db_connection():
    """Get database connection using environment variables"""
    from urllib.parse import urlparse
    import psycopg2
    
    database_url = os.environ.get('DATABASE_URL')
    if not database_url:
        raise Exception("DATABASE_URL environment variable not set")
    
    # Parse the database URL
    result = urlparse(database_url)
    
    conn = psycopg2.connect(
        database=result.path[1:],
        user=result.username,
        password=result.password,
        host=result.hostname,
        port=result.port
    )
    return conn

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "Career Insights AI API",
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/institutions")
async def get_institutions():
    """Get all institutions"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        cur.execute("""
            SELECT id, name, location, type, ranking
            FROM institutions
            ORDER BY ranking ASC
        """)
        
        institutions = []
        for row in cur.fetchall():
            institutions.append({
                "id": row[0],
                "name": row[1],
                "location": row[2],
                "type": row[3],
                "ranking": row[4]
            })
        
        cur.close()
        conn.close()
        
        return {"institutions": institutions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/programs")
async def get_programs(institution_id: Optional[int] = None):
    """Get programs, optionally filtered by institution"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        if institution_id:
            cur.execute("""
                SELECT p.id, p.name, p.degree_level, p.field_of_study, 
                       p.duration_years, p.total_cost, i.name as institution_name
                FROM programs p
                JOIN institutions i ON p.institution_id = i.id
                WHERE p.institution_id = %s
                ORDER BY p.name
            """, (institution_id,))
        else:
            cur.execute("""
                SELECT p.id, p.name, p.degree_level, p.field_of_study, 
                       p.duration_years, p.total_cost, i.name as institution_name
                FROM programs p
                JOIN institutions i ON p.institution_id = i.id
                ORDER BY p.name
            """)
        
        programs = []
        for row in cur.fetchall():
            programs.append({
                "id": row[0],
                "name": row[1],
                "degree_level": row[2],
                "field_of_study": row[3],
                "duration_years": float(row[4]) if row[4] else None,
                "total_cost": float(row[5]) if row[5] else None,
                "institution_name": row[6]
            })
        
        cur.close()
        conn.close()
        
        return {"programs": programs}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/career-outcomes/{program_id}")
async def get_career_outcomes(program_id: int):
    """Get career outcomes for a specific program"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        # Get program details
        cur.execute("""
            SELECT p.name, p.degree_level, p.field_of_study, i.name as institution_name
            FROM programs p
            JOIN institutions i ON p.institution_id = i.id
            WHERE p.id = %s
        """, (program_id,))
        
        program_row = cur.fetchone()
        if not program_row:
            raise HTTPException(status_code=404, detail="Program not found")
        
        # Get career outcomes
        cur.execute("""
            SELECT graduation_year, employment_rate, avg_starting_salary, 
                   median_salary, avg_time_to_employment, employed_in_field_rate,
                   continuing_education_rate
            FROM career_outcomes
            WHERE program_id = %s
            ORDER BY graduation_year DESC
        """, (program_id,))
        
        outcomes = []
        for row in cur.fetchall():
            outcomes.append({
                "graduation_year": row[0],
                "employment_rate": float(row[1]) if row[1] else None,
                "avg_starting_salary": float(row[2]) if row[2] else None,
                "median_salary": float(row[3]) if row[3] else None,
                "avg_time_to_employment": row[4],
                "employed_in_field_rate": float(row[5]) if row[5] else None,
                "continuing_education_rate": float(row[6]) if row[6] else None
            })
        
        cur.close()
        conn.close()
        
        return {
            "program": {
                "name": program_row[0],
                "degree_level": program_row[1],
                "field_of_study": program_row[2],
                "institution_name": program_row[3]
            },
            "outcomes": outcomes
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/job-placements/{program_id}")
async def get_job_placements(program_id: int):
    """Get job placement data for a specific program"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        cur.execute("""
            SELECT company_name, job_title, industry, 
                   salary_range_min, salary_range_max, placement_count, year
            FROM job_placements
            WHERE program_id = %s
            ORDER BY placement_count DESC, company_name
        """, (program_id,))
        
        placements = []
        for row in cur.fetchall():
            placements.append({
                "company_name": row[0],
                "job_title": row[1],
                "industry": row[2],
                "salary_range_min": float(row[3]) if row[3] else None,
                "salary_range_max": float(row[4]) if row[4] else None,
                "placement_count": row[5],
                "year": row[6]
            })
        
        cur.close()
        conn.close()
        
        return {"placements": placements}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/support-services/{institution_id}")
async def get_support_services(institution_id: int):
    """Get post-graduation support services for an institution"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        cur.execute("""
            SELECT service_name, service_type, description, availability, rating
            FROM support_services
            WHERE institution_id = %s
            ORDER BY rating DESC
        """, (institution_id,))
        
        services = []
        for row in cur.fetchall():
            services.append({
                "service_name": row[0],
                "service_type": row[1],
                "description": row[2],
                "availability": row[3],
                "rating": float(row[4]) if row[4] else None
            })
        
        cur.close()
        conn.close()
        
        return {"services": services}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/program-skills/{program_id}")
async def get_program_skills(program_id: int):
    """Get skills acquired in a program"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        cur.execute("""
            SELECT skill_name, skill_category, proficiency_level, market_demand_score
            FROM program_skills
            WHERE program_id = %s
            ORDER BY market_demand_score DESC
        """, (program_id,))
        
        skills = []
        for row in cur.fetchall():
            skills.append({
                "skill_name": row[0],
                "skill_category": row[1],
                "proficiency_level": row[2],
                "market_demand_score": float(row[3]) if row[3] else None
            })
        
        cur.close()
        conn.close()
        
        return {"skills": skills}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/industry-trends")
async def get_industry_trends(industry: Optional[str] = None):
    """Get industry trends data"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        if industry:
            cur.execute("""
                SELECT industry_name, year, growth_rate, avg_salary, 
                       job_openings, automation_risk, future_outlook
                FROM industry_trends
                WHERE industry_name = %s
                ORDER BY year DESC
            """, (industry,))
        else:
            cur.execute("""
                SELECT industry_name, year, growth_rate, avg_salary, 
                       job_openings, automation_risk, future_outlook
                FROM industry_trends
                WHERE year = 2024
                ORDER BY growth_rate DESC
            """)
        
        trends = []
        for row in cur.fetchall():
            trends.append({
                "industry_name": row[0],
                "year": row[1],
                "growth_rate": float(row[2]) if row[2] else None,
                "avg_salary": float(row[3]) if row[3] else None,
                "job_openings": row[4],
                "automation_risk": float(row[5]) if row[5] else None,
                "future_outlook": row[6]
            })
        
        cur.close()
        conn.close()
        
        return {"trends": trends}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/dashboard-summary/{program_id}")
async def get_dashboard_summary(program_id: int):
    """Get comprehensive dashboard summary for a program"""
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        
        # Get program info
        cur.execute("""
            SELECT p.name, p.degree_level, p.field_of_study, p.total_cost,
                   i.name as institution_name, i.id as institution_id
            FROM programs p
            JOIN institutions i ON p.institution_id = i.id
            WHERE p.id = %s
        """, (program_id,))
        
        program_row = cur.fetchone()
        if not program_row:
            raise HTTPException(status_code=404, detail="Program not found")
        
        # Get latest career outcomes
        cur.execute("""
            SELECT employment_rate, avg_starting_salary, median_salary,
                   avg_time_to_employment, employed_in_field_rate
            FROM career_outcomes
            WHERE program_id = %s
            ORDER BY graduation_year DESC
            LIMIT 1
        """, (program_id,))
        
        outcome_row = cur.fetchone()
        
        # Get top employers count
        cur.execute("""
            SELECT COUNT(DISTINCT company_name)
            FROM job_placements
            WHERE program_id = %s
        """, (program_id,))
        
        employer_count = cur.fetchone()[0]
        
        # Get support services count
        cur.execute("""
            SELECT COUNT(*)
            FROM support_services
            WHERE institution_id = %s
        """, (program_row[5],))
        
        services_count = cur.fetchone()[0]
        
        cur.close()
        conn.close()
        
        return {
            "program": {
                "name": program_row[0],
                "degree_level": program_row[1],
                "field_of_study": program_row[2],
                "total_cost": float(program_row[3]) if program_row[3] else None,
                "institution_name": program_row[4]
            },
            "key_metrics": {
                "employment_rate": float(outcome_row[0]) if outcome_row and outcome_row[0] else None,
                "avg_starting_salary": float(outcome_row[1]) if outcome_row and outcome_row[1] else None,
                "median_salary": float(outcome_row[2]) if outcome_row and outcome_row[2] else None,
                "avg_time_to_employment": outcome_row[3] if outcome_row else None,
                "employed_in_field_rate": float(outcome_row[4]) if outcome_row and outcome_row[4] else None,
                "top_employers_count": employer_count,
                "support_services_count": services_count
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
