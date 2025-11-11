function generateSyntheticInsights(programData: any, outcomesData: any, placementsData: any, skillsData: any): string {
  const employmentRate = outcomesData.employment_rate
  const avgSalary = outcomesData.avg_starting_salary
  const medianSalary = outcomesData.median_salary
  const daysToEmployment = outcomesData.avg_time_to_employment
  const inFieldRate = outcomesData.employed_in_field_rate

  const topEmployers =
    placementsData
      ?.slice(0, 5)
      .map((p: any) => p.company_name)
      .join(", ") || "Various companies"
  const skills =
    skillsData
      ?.slice(0, 6)
      .map((s: any) => s.skill_name)
      .join(", ") || "Professional skills"

  const roi = avgSalary > 0 ? Math.round((avgSalary * 5) / (programData.total_cost || 200000)) : 0
  const breakEven = programData.total_cost ? Math.round(programData.total_cost / (avgSalary / 12)) : 0

  return `## Overall Value Assessment

This ${programData.degree_level} program in ${programData.field_of_study} from ${programData.institution_name} presents ${employmentRate > 85 ? "a strong" : employmentRate > 75 ? "a solid" : "a moderate"} investment opportunity for aspiring professionals.

**Key Verdict:** ${employmentRate > 85 ? "✓ Highly Recommended" : employmentRate > 75 ? "✓ Recommended" : "△ Consider Carefully"}

---

## Key Strengths

- **Strong Employment Outcomes:** ${employmentRate}% employment rate demonstrates solid career placement
- **Competitive Salary:** Starting salary of ₹${avgSalary?.toLocaleString("en-IN")} positions graduates competitively
- **Field Alignment:** ${inFieldRate}% employed in their field of study shows good career relevance
- **Quick Entry:** Average time to first job is only ${daysToEmployment} days
- **Industry Recognition:** Top employers include ${topEmployers}
- **Skill Development:** Core competencies in ${skills}

---

## Potential Concerns

${employmentRate < 80 ? "- Lower employment rate requires active career building post-graduation\n" : ""}${daysToEmployment > 60 ? "- Relatively longer job search period suggests competitive field\n" : ""}${inFieldRate < 80 ? "- Some graduates work outside their field; clarify career support services\n" : ""}${!placementsData || placementsData.length === 0 ? "- Limited placement track record available\n" : ""}${medianSalary < avgSalary * 0.7 ? "- Salary distribution shows significant variation; understand realistic outcomes\n" : ""}- Cost considerations relative to salary expectations

---

## ROI Analysis

**Investment Cost:** ₹${programData.total_cost?.toLocaleString("en-IN")}

**5-Year Earnings Potential:** ₹${(avgSalary * 12 * 5).toLocaleString("en-IN")} (based on starting salary trajectory)

**Break-Even Period:** Approximately ${breakEven} months after employment

**ROI Index:** ${roi}x return on investment over 5 years ${roi > 5 ? "(Excellent)" : roi > 3 ? "(Very Good)" : roi > 1.5 ? "(Good)" : "(Fair)"}

**Long-term Value:** Median salary of ₹${medianSalary?.toLocaleString("en-IN")} suggests sustained earning power post-graduation

---

## Career Prospects & Industry Outlook

The ${programData.field_of_study} sector is experiencing ${employmentRate > 80 ? "strong" : "moderate"} growth and industry demand. This program's ${employmentRate}% placement rate reflects current market dynamics.

**Market Position:** 
- High demand for ${programData.field_of_study} professionals in India's growing economy
- Graduates positioned for roles in leading companies and startups
- Strong prospects for further specialization and advancement

**Growth Trajectory:**
- Early career (1-3 years): Focus on skill development and industry experience
- Mid-career (3-7 years): Leadership opportunities and salary progression expected
- Long-term: Options for specialization, entrepreneurship, or senior management roles

---

## Key Questions for Campus Visits

1. **Placement Support:** What career counseling and job placement support is provided beyond graduation?

2. **Alumni Network:** How active is the alumni network, and what career support do they receive post-graduation?

3. **Curriculum Relevance:** How frequently is the curriculum updated to reflect current industry demands?

4. **Internship Quality:** What is the caliber of internship opportunities, and what percentage of students secure internships?

5. **Mentor Access:** What faculty mentorship and industry expert access do students receive?

6. **Skill Training:** Are there specialized training programs in emerging technologies and soft skills?

7. **Career Outcomes:** Can they provide detailed break-down of graduate employment by company type, location, and role?

---

## Final Recommendation

Based on the data presented, this program offers **${employmentRate > 85 ? "excellent" : employmentRate > 75 ? "good" : "moderate"}** career prospects with a **${roi > 5 ? "strong" : "reasonable"}** financial return. The ${daysToEmployment}-day average time to employment and ${employmentRate}% placement rate indicate industry acceptance.

**Decision Framework:**
- ✓ If career-focused and value industry placement highly
- ✓ If willing to invest in quality education for long-term returns
- △ Compare with 2-3 other programs before finalizing
- △ Verify placement claims directly with recent alumni

*Analysis generated from comprehensive program data including ${placementsData?.length || 0} employer partnerships and ${skillsData?.length || 0} core skills competencies.*`
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { programData, outcomesData, placementsData, skillsData } = body

    const insights = generateSyntheticInsights(programData, outcomesData, placementsData, skillsData)

    return Response.json({ insights })
  } catch (error) {
    console.error("[v0] Error generating insights:", error)
    return Response.json({ error: "Failed to generate insights" }, { status: 500 })
  }
}
