"""
AI-powered API routes for generating insights
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from .ai_agent import agent
import os

router = APIRouter(prefix="/api/ai", tags=["AI Insights"])

class ProgramAnalysisRequest(BaseModel):
    program_id: int
    include_comparisons: bool = False

class InsightRequest(BaseModel):
    program_data: Dict[str, Any]
    outcomes_data: Dict[str, Any]
    placements_data: Optional[List[Dict[str, Any]]] = []
    skills_data: Optional[List[Dict[str, Any]]] = []

@router.post("/analyze-program")
async def analyze_program(request: InsightRequest):
    """
    Generate AI-powered analysis of a program's value and ROI
    """
    try:
        analysis = agent.analyze_program_value(
            request.program_data,
            request.outcomes_data
        )
        
        insights = agent.generate_career_insights(
            request.program_data,
            request.outcomes_data,
            request.placements_data or [],
            request.skills_data or []
        )
        
        questions = agent.generate_questions_to_ask(
            request.program_data,
            request.outcomes_data
        )
        
        return {
            "analysis": analysis,
            "insights": insights,
            "questions_to_ask": questions
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/generate-insights")
async def generate_insights(program_id: int):
    """
    Generate comprehensive AI insights for a program using LLM
    This endpoint uses the AI SDK to generate natural language insights
    """
    # This will be implemented in the Next.js API routes using the AI SDK
    return {
        "message": "Use the Next.js /api/insights endpoint for LLM-powered insights"
    }

@router.post("/compare-programs")
async def compare_programs(programs_data: List[Dict[str, Any]]):
    """
    Compare multiple programs and provide recommendations
    """
    try:
        comparison = agent.compare_programs(programs_data)
        return comparison
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
