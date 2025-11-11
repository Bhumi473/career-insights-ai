"""
AI Agent for Career Insights Analysis
Uses AI to generate personalized insights and recommendations for parents
"""

from typing import Dict, List, Any, Optional
import json

class CareerInsightsAgent:
    """
    Agentic AI for analyzing career data and generating insights
    """
    
    def __init__(self):
        self.context = {}
    
    def analyze_program_value(self, program_data: Dict, outcomes_data: Dict) -> Dict[str, Any]:
        """
        Analyze the value proposition of a program
        Returns ROI analysis and key insights
        """
        total_cost = program_data.get('total_cost', 0)
        avg_salary = outcomes_data.get('avg_starting_salary', 0)
        employment_rate = outcomes_data.get('employment_rate', 0)
        
        # Calculate ROI metrics
        years_to_break_even = total_cost / avg_salary if avg_salary > 0 else None
        lifetime_earnings_potential = avg_salary * 40  # 40 year career
        roi_percentage = ((lifetime_earnings_potential - total_cost) / total_cost * 100) if total_cost > 0 else None
        
        # Risk assessment
        risk_level = self._assess_risk(employment_rate, outcomes_data.get('employed_in_field_rate', 0))
        
        return {
            "roi_metrics": {
                "years_to_break_even": round(years_to_break_even, 1) if years_to_break_even else None,
                "lifetime_earnings_potential": lifetime_earnings_potential,
                "roi_percentage": round(roi_percentage, 1) if roi_percentage else None
            },
            "risk_assessment": risk_level,
            "value_score": self._calculate_value_score(employment_rate, avg_salary, total_cost)
        }
    
    def _assess_risk(self, employment_rate: float, in_field_rate: float) -> str:
        """Assess investment risk level"""
        if employment_rate >= 90 and in_field_rate >= 85:
            return "Low Risk"
        elif employment_rate >= 80 and in_field_rate >= 75:
            return "Moderate Risk"
        else:
            return "Higher Risk"
    
    def _calculate_value_score(self, employment_rate: float, avg_salary: float, total_cost: float) -> float:
        """Calculate overall value score (0-100)"""
        employment_score = employment_rate
        salary_score = min((avg_salary / 150000) * 100, 100)  # Normalize to 150k max
        cost_efficiency = max(100 - (total_cost / 250000) * 100, 0)  # Normalize to 250k max
        
        # Weighted average
        value_score = (employment_score * 0.4) + (salary_score * 0.4) + (cost_efficiency * 0.2)
        return round(value_score, 1)
    
    def generate_career_insights(self, program_data: Dict, outcomes_data: Dict, 
                                 placements_data: List[Dict], skills_data: List[Dict]) -> Dict[str, Any]:
        """
        Generate comprehensive career insights using AI analysis
        """
        insights = {
            "strengths": [],
            "considerations": [],
            "opportunities": [],
            "recommendations": []
        }
        
        # Analyze employment rate
        employment_rate = outcomes_data.get('employment_rate', 0)
        if employment_rate >= 90:
            insights["strengths"].append(
                f"Excellent employment rate of {employment_rate}% - significantly above national average"
            )
        elif employment_rate >= 80:
            insights["strengths"].append(
                f"Strong employment rate of {employment_rate}%"
            )
        else:
            insights["considerations"].append(
                f"Employment rate of {employment_rate}% is below optimal - consider additional career support"
            )
        
        # Analyze salary potential
        avg_salary = outcomes_data.get('avg_starting_salary', 0)
        if avg_salary >= 100000:
            insights["strengths"].append(
                f"High earning potential with average starting salary of ${avg_salary:,.0f}"
            )
        
        # Analyze time to employment
        time_to_job = outcomes_data.get('avg_time_to_employment', 0)
        if time_to_job <= 60:
            insights["strengths"].append(
                f"Quick job placement - average of {time_to_job} days to employment"
            )
        
        # Analyze top employers
        if placements_data:
            top_companies = [p['company_name'] for p in placements_data[:3]]
            insights["opportunities"].append(
                f"Strong industry connections with placements at {', '.join(top_companies)}"
            )
        
        # Analyze skills
        high_demand_skills = [s for s in skills_data if s.get('market_demand_score', 0) >= 4.5]
        if high_demand_skills:
            skill_names = [s['skill_name'] for s in high_demand_skills[:3]]
            insights["strengths"].append(
                f"Curriculum includes high-demand skills: {', '.join(skill_names)}"
            )
        
        # Generate recommendations
        insights["recommendations"].append(
            "Schedule a campus visit to meet with career services staff"
        )
        insights["recommendations"].append(
            "Connect with current students and alumni to understand their experiences"
        )
        
        if outcomes_data.get('employed_in_field_rate', 0) < 85:
            insights["recommendations"].append(
                "Discuss career pathway flexibility and alternative career options with advisors"
            )
        
        return insights
    
    def compare_programs(self, programs_data: List[Dict]) -> Dict[str, Any]:
        """
        Compare multiple programs and provide comparative analysis
        """
        if len(programs_data) < 2:
            return {"error": "Need at least 2 programs to compare"}
        
        comparison = {
            "best_employment_rate": None,
            "best_salary": None,
            "best_value": None,
            "summary": []
        }
        
        # Find best in each category
        best_employment = max(programs_data, key=lambda x: x.get('employment_rate', 0))
        best_salary = max(programs_data, key=lambda x: x.get('avg_starting_salary', 0))
        
        comparison["best_employment_rate"] = {
            "program": best_employment.get('program_name'),
            "rate": best_employment.get('employment_rate')
        }
        
        comparison["best_salary"] = {
            "program": best_salary.get('program_name'),
            "salary": best_salary.get('avg_starting_salary')
        }
        
        return comparison
    
    def generate_questions_to_ask(self, program_data: Dict, outcomes_data: Dict) -> List[str]:
        """
        Generate intelligent questions parents should ask during campus visits
        """
        questions = [
            "What percentage of graduates are employed within 6 months of graduation?",
            "Can you provide specific examples of recent graduate success stories?",
            "What career support services are available, and for how long after graduation?",
            "How does the program stay current with industry trends and employer needs?",
            "What is the alumni network like, and how active are they in supporting new graduates?"
        ]
        
        # Add context-specific questions
        if outcomes_data.get('employed_in_field_rate', 0) < 85:
            questions.append(
                "What percentage of graduates work in their field of study, and what alternative careers do others pursue?"
            )
        
        if outcomes_data.get('avg_time_to_employment', 0) > 90:
            questions.append(
                "What support is provided for students who take longer to find employment?"
            )
        
        return questions

# Global agent instance
agent = CareerInsightsAgent()
