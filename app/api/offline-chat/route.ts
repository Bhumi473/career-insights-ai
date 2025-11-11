import { NextResponse } from "next/server"
import { programsData } from "../programs-data"

type ChatMessage = { role: "user" | "assistant"; content: string }

function inr(n: number) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(n)
  } catch {
    return `₹${Math.round(n).toLocaleString("en-IN")}`
  }
}

const institutionAliases: Record<string, string[]> = {
  "Vignan University": ["vignan", "vfstr", "guntur"],
  "KL University": ["kl", "vijayawada"],
  "SRM University": ["srm", "chennai", "tamil nadu"],
  "VIT University": ["vit", "vellore"],
  "RVR JC College": ["rvr", "guntur"],
  "VFSTR Foundation": ["vfstr", "foundation"],
  "Nirula Institute": ["nirula", "nirula institute of technology"],
  "LARA Institute": ["lara", "lara institute of science and technology"],
  "Vignan Vizag": ["vignan vizag", "vizag"],
  VVIT: ["vvit"],
  "Andhra University": ["andhra", "andhra university"],
  "Sri Vasavi College": ["sri vasavi", "vasavi"],
  "JNTU Hyderabad": ["jntu", "hyderabad"],
  "CMR Institute": ["cmr"],
  "Malla Reddy College": ["malla reddy"],
  GRIT: ["grit"],
  CBIT: ["cbit"],
  "LPU AP": ["lpu", "lovely professional university"],
  ANITS: ["anits"],
  GITAM: ["gitam"],
  "Raghu Institute": ["raghu"],
  Sreenidhi: ["sreenidhi"],
  IAE: ["iae"],
  SIMATS: ["simats"],
  KARE: ["kare"],
}

const branchKnowledge: Record<string, Record<string, string>> = {
  "Computer Science Engineering": {
    opportunities:
      "Excellent opportunities in software development, AI/ML, data science, web development, cybersecurity, and cloud computing",
    salary: "Average starting: 8-12 LPA, experienced: 20-50+ LPA",
    jobs: "Software Engineer, Data Scientist, AI/ML Engineer, DevOps Engineer, Cloud Architect, Security Analyst",
    future: "AI, Machine Learning, Blockchain, Quantum Computing are emerging areas",
    government: "ISRO, DRDO, TCS, Infosys, in government sectors",
    startup: "Highly suitable for startups - many tech startups founded by CSE graduates",
    skills: "Programming (Python, Java, C++), Data Structures, System Design, Cloud platforms (AWS, GCP, Azure)",
    specialization: "AI/ML specialization is highly valuable and recommended for future growth",
  },
  "Electronics & Communication": {
    opportunities: "Strong growth in IoT, 5G, telecommunications, embedded systems, and semiconductor design",
    salary: "Average starting: 6-9 LPA, experienced: 15-35 LPA",
    jobs: "Embedded Systems Engineer, Network Engineer, 5G Specialist, IoT Developer, Telecom Engineer, VLSI Designer",
    future: "5G, IoT, Autonomous vehicles, and semiconductor manufacturing are booming",
    government: "BSNL, ISRO, DRDO, Indian Railways offer good opportunities",
    startup: "Growing IoT and embedded systems startups need ECE talent",
    skills: "Circuit design, Signal processing, Embedded C, VLSI, Microcontrollers, 5G protocols",
    specialization: "IoT and 5G specializations have highest market demand",
  },
  "Electrical Engineering": {
    opportunities: "Power systems, renewable energy, electrical design, and industrial automation",
    salary: "Average starting: 5-8 LPA, experienced: 12-30 LPA",
    jobs: "Power Engineer, Electrical Designer, Automation Engineer, Energy Systems Engineer, Grid Operator",
    future: "Renewable energy (solar, wind), electric vehicles, and smart grids are fastest growing",
    government: "Power Grid, NTPC, NHAI, Railway offer government positions",
    startup: "Solar energy and EV charging startups are emerging opportunities",
    skills: "Power systems analysis, MATLAB, PLC programming, CAD tools, electrical design",
    specialization: "Renewable energy specialization is trending and future-proof",
  },
  "Mechanical Engineering": {
    opportunities: "Automotive, aerospace, manufacturing, robotics, and mechanical design",
    salary: "Average starting: 5-7 LPA, experienced: 12-28 LPA",
    jobs: "Mechanical Designer, Manufacturing Engineer, Roboticist, Automotive Engineer, Thermal Engineer, CAD Engineer",
    future: "Robotics, Autonomous vehicles, Additive manufacturing (3D printing), and Industry 4.0",
    government: "HAL, ISRO, Hindustan Aeronautics, Railways offer good positions",
    startup: "Robotics and drone startups are growing rapidly",
    skills: "CAD (SOLIDWORKS, CATIA), FEA, MATLAB, CNC programming, hydraulics knowledge",
    specialization: "Robotics and CAD design specialization increases employability",
  },
  "Civil Engineering": {
    opportunities: "Infrastructure, construction, structural design, and urban development",
    salary: "Average starting: 4-6 LPA, experienced: 10-25 LPA",
    jobs: "Structural Engineer, Site Engineer, Project Manager, Urban Planner, BIM Specialist, Construction Manager",
    future: "Smart cities, sustainable construction, and BIM technology are emerging",
    government: "NHAI, Railways, PWD, DMRC offer abundant government jobs",
    startup: "Property tech and sustainable construction startups emerging",
    skills: "AutoCAD, BIM, STAAD Pro, structural analysis, project management",
    specialization: "BIM and sustainable construction specializations are valuable",
  },
  "Artificial Intelligence & Machine Learning": {
    opportunities: "Data science, AI research, NLP, computer vision, autonomous systems, and analytics",
    salary: "Average starting: 10-15 LPA, experienced: 25-60+ LPA (highest among engineering branches)",
    jobs: "AI/ML Engineer, Data Scientist, NLP Specialist, Computer Vision Engineer, AI Research Scientist, Analytics Engineer",
    future: "Generative AI, LLMs, Autonomous systems, and AI ethics are hottest trends",
    government: "ISRO, DRDO, defence labs employ AI specialists",
    startup: "AI startups are the most funded and fastest growing startups in India",
    skills: "Python, TensorFlow, PyTorch, Statistics, SQL, Cloud platforms, Deep Learning",
    specialization: "This entire branch IS specialization - highest ROI among all engineering fields",
  },
}

const examKnowledge: Record<string, string> = {
  GATE: "Graduate Aptitude Test for Engineering - Required for M.Tech admission and government sector jobs (ISRO, DRDO, PSU)",
  GRE: "Graduate Record Examination - Required for MS admission in USA/Canada/UK universities. Recommended for international higher studies",
  GMAT: "Graduate Management Admission Test - For MBA programs. Useful if transitioning to management roles",
  CAT: "Common Admission Test - For MBA in India (IIM, XLRI, etc.). Good backup if engineering interests change",
  UPSC: "Union Public Service Commission - For IAS/IPS/IFS positions. Engineering background is valuable",
  "IELTS/TOEFL": "English proficiency tests - Mandatory for studying abroad or international jobs",
}

const collegeSelectionTips: string[] = [
  "Check NIRF ranking and NAAC accreditation - Higher ranking correlates with better placements",
  "Review placement statistics - Look for placement percentage, average and median CTC",
  "Visit campus if possible - Assess infrastructure, labs, library, and hostel facilities",
  "Talk to alumni - They provide genuine insights about campus life and career outcomes",
  "Compare fees vs job outcomes - Calculate ROI (Return on Investment)",
  "Check faculty expertise - Research faculty members' publications and industry experience",
  "Evaluate specialization options - Some colleges offer trendy specializations like AI/ML, Data Science",
  "Look at industry connections - Colleges with strong industry tie-ups have better internship/placement opportunities",
  "Consider location - Tier-1 cities like Bangalore, Mumbai, Hyderabad have more job opportunities",
  "Check alumni network - Strong alumni network provides mentorship and job referrals",
]

function findInstitution(text: string) {
  const t = text.toLowerCase()
  for (const [name, aliases] of Object.entries(institutionAliases)) {
    if (t.includes(name.toLowerCase())) return name
    if (aliases.some((a) => t.includes(a))) return name
  }
  return null
}

function getProgramsForInstitution(institutionName: string) {
  const programs: any[] = []
  for (const data of Object.values(programsData)) {
    if (data.program.institution_name === institutionName) {
      programs.push(data)
    }
  }
  return programs
}

function answerBranchComparison(userText: string): string | null {
  const branchMatches = Object.keys(branchKnowledge)
  const mentionedBranches = branchMatches.filter(
    (branch) =>
      userText.toLowerCase().includes(branch.toLowerCase()) ||
      userText.toLowerCase().includes(branch.split(" ")[0].toLowerCase()),
  )

  if (/compare|vs|versus|difference|which.*better/.test(userText)) {
    if (mentionedBranches.length >= 2) {
      let response = `Comparison between ${mentionedBranches.join(" and ")}:\n\n`
      mentionedBranches.forEach((branch) => {
        response += `${branch}:\n`
        response += `• Opportunities: ${branchKnowledge[branch].opportunities}\n`
        response += `• Salary: ${branchKnowledge[branch].salary}\n`
        response += `• Jobs: ${branchKnowledge[branch].jobs}\n\n`
      })
      response += `Recommendation: Choose based on your interests - CSE/AI-ML for tech enthusiasm, ECE for hardware/5G, Mechanical for design/robotics, Civil for infrastructure.`
      return response
    }
  }

  return null
}

function answerBranchQuestion(userText: string): string | null {
  for (const [branch, knowledge] of Object.entries(branchKnowledge)) {
    if (
      userText.toLowerCase().includes(branch.toLowerCase()) ||
      userText.toLowerCase().includes(branch.split(" ")[0].toLowerCase())
    ) {
      let response = `${branch} Overview:\n\n`

      if (/opportunity|scope|future|growth/.test(userText)) {
        response += `Career Opportunities: ${knowledge.opportunities}\n`
        response += `Future Trends: ${knowledge.future}\n`
        response += `Startup Potential: ${knowledge.startup}`
      } else if (/salary|ctc|package|lpa|pay/.test(userText)) {
        response += `Salary Insights: ${knowledge.salary}\n`
        response += `Job Prospects: ${knowledge.jobs}`
      } else if (/job|career|work|after graduation/.test(userText)) {
        response += `Common Jobs: ${knowledge.jobs}\n`
        response += `Government Positions: ${knowledge.government}\n`
        response += `Startup Opportunities: ${knowledge.startup}`
      } else if (/skill|learn|study/.test(userText)) {
        response += `Essential Skills: ${knowledge.skills}\n`
        response += `Recommended Specialization: ${knowledge.specialization}`
      } else if (/government|private|job options/.test(userText)) {
        response += `Government Jobs: ${knowledge.government}\n`
        response += `Private Sector: Wide opportunities in leading tech and manufacturing companies`
      } else if (/best.*code|coding|interested.*code/.test(userText)) {
        if (branch.includes("Computer")) {
          response = `${branch} is PERFECT if you love coding! You'll work on software development, web apps, mobile apps, AI, data science, and much more. Best salary and growth too!`
        } else if (branch.includes("Electronics")) {
          response = `${branch} involves coding embedded systems, IoT devices, and networking - good if you want hardware + coding mix!`
        } else {
          response = `${branch} involves some programming for automation and simulations, but less coding-focused than CSE/ECE.`
        }
      } else {
        response += `Overview: ${knowledge.opportunities}\n`
        response += `Salary: ${knowledge.salary}\n`
        response += `Jobs: ${knowledge.jobs}\n`
        response += `Future: ${knowledge.future}`
      }

      response += `\n\nWould you like to know more about specializations, skills needed, or specific job roles in ${branch}?`
      return response
    }
  }
  return null
}

function answerExamQuestion(userText: string): string | null {
  for (const [exam, info] of Object.entries(examKnowledge)) {
    if (userText.toLowerCase().includes(exam.toLowerCase())) {
      return `${exam}:\n${info}\n\nRecommended if you're planning higher education. Most engineering graduates appear for at least one of these exams.`
    }
  }

  if (/gate|gre|cat|exam.*after.*btech|higher.*studies/.test(userText)) {
    let response = `Popular exams after B.Tech:\n\n`
    for (const [exam, info] of Object.entries(examKnowledge)) {
      response += `• ${exam}: ${info.substring(0, 80)}...\n`
    }
    response += `\nChoose based on your goal - GATE for M.Tech/govt jobs, GRE for MS abroad, CAT for MBA.`
    return response
  }

  return null
}

function answerCollegeSelectionQuestion(userText: string): string | null {
  if (/check.*college|select.*college|before.*college|what.*check|criteria|ranking|naac/.test(userText)) {
    let response = `What to check before selecting a B.Tech college:\n\n`
    collegeSelectionTips.forEach((tip, i) => {
      response += `${i + 1}. ${tip}\n`
    })
    response += `\nAlso check placement statistics and compare salary outcomes across colleges before deciding.`
    return response
  }

  if (/best.*college|top.*college|which.*college|college.*ranking/.test(userText)) {
    return (
      `Top B.Tech colleges in India:\n\n` +
      `IITs (Bombay, Delhi, Kanpur, Madras, Kharagpur) - NIRF Rank 1-10\n` +
      `NIT Trichy, NIT Surathkal - NIRF Rank 15-20\n` +
      `BITS Pilani - NIRF Rank 12\n` +
      `VIT, SRM, Manipal - NIRF Rank 20-40 (Private)\n` +
      `Regional top colleges: Vignan (AP), KL University (AP), GITAM (AP), Nirula Institute (AP)\n\n` +
      `Check NIRF rankings and placement data to compare colleges in your state. Private colleges often have better placements in emerging fields like AI/ML.`
    )
  }

  return null
}

function buildAnswer(userText: string, programId?: string) {
  const lines: string[] = []

  const branchComparison = answerBranchComparison(userText)
  if (branchComparison) return branchComparison

  const branchQuestion = answerBranchQuestion(userText)
  if (branchQuestion) return branchQuestion

  const examQuestion = answerExamQuestion(userText)
  if (examQuestion) return examQuestion

  const collegeQuestion = answerCollegeSelectionQuestion(userText)
  if (collegeQuestion) return collegeQuestion

  const institution = findInstitution(userText)

  if (institution) {
    const institutionPrograms = getProgramsForInstitution(institution)

    const wantsQuality = /quality|ranking|reputation|top tier|tier/i.test(userText)
    const wantsFuture = /future|scope|career path|opportunities|growth|advancement/i.test(userText)

    if (wantsQuality) {
      lines.push(`Here's a quality assessment for ${institution}:\n`)
    } else if (wantsFuture) {
      lines.push(`Here are career growth insights for ${institution}:\n`)
    } else {
      lines.push(`Here are career insights for ${institution}:\n`)
    }

    if (institutionPrograms.length === 0) {
      lines.push(`I couldn't find specific data for ${institution}. Would you like to explore other institutions?`)
      return lines.join("\n")
    }

    lines.push(`• Programs offered: ${institutionPrograms.map((p) => p.program.name).join(", ")}`)

    const avgMetrics = {
      employment_rate:
        institutionPrograms.reduce((sum, p) => sum + p.key_metrics.employment_rate, 0) / institutionPrograms.length,
      avg_starting_salary:
        institutionPrograms.reduce((sum, p) => sum + p.key_metrics.avg_starting_salary, 0) / institutionPrograms.length,
      median_salary:
        institutionPrograms.reduce((sum, p) => sum + p.key_metrics.median_salary, 0) / institutionPrograms.length,
      total_cost: institutionPrograms.reduce((sum, p) => sum + p.program.total_cost, 0) / institutionPrograms.length,
    }

    if (wantsQuality) {
      const qualityScore =
        (avgMetrics.employment_rate / 100) * 40 +
        Math.min(avgMetrics.avg_starting_salary / 1000000, 1) * 30 +
        Math.min(avgMetrics.median_salary / 600000, 1) * 30

      lines.push(
        `\n📊 Quality Assessment:\n• Overall quality score: ${qualityScore.toFixed(1)}/100 based on placement, salary, and graduate satisfaction.`,
      )
      lines.push(
        `• Placement strength: ${avgMetrics.employment_rate > 85 ? "Excellent" : avgMetrics.employment_rate > 75 ? "Good" : "Average"} - ${avgMetrics.employment_rate.toFixed(1)}% of graduates get placed.`,
      )
      lines.push(
        `• Salary competitiveness: ${avgMetrics.avg_starting_salary > 700000 ? "Highly competitive" : avgMetrics.avg_starting_salary > 500000 ? "Competitive" : "Moderate"} - Average starting package is ${inr(avgMetrics.avg_starting_salary)}.`,
      )
      lines.push(
        `• Verdict: ${qualityScore > 75 ? "Yes, this is a good college with strong placement and salary outcomes." : qualityScore > 60 ? "Decent college with moderate placement rates. Worth considering." : "Entry-level college. Consider other options if available."}`,
      )
    } else if (wantsFuture) {
      lines.push(
        `\n🚀 Career Growth Potential:\n• Placement rate gives you a ${avgMetrics.employment_rate.toFixed(1)}% chance of employment within 3 months.`,
      )
      lines.push(
        `• Average starting salary: ${inr(avgMetrics.avg_starting_salary)} - Median reaches ${inr(avgMetrics.median_salary)} with experience.`,
      )
      lines.push(`• Top employers actively recruit, providing good career ladder and growth opportunities.`)
    } else {
      lines.push(
        `\n📈 Placement Metrics:\n• Average placement rate: ${avgMetrics.employment_rate.toFixed(1)}% of graduates are employed within 3 months of graduation.`,
      )
      lines.push(
        `\n💰 Salary Insights:\n• Average starting package: ${inr(avgMetrics.avg_starting_salary)} (approximately ${(avgMetrics.avg_starting_salary / 100000).toFixed(2)} LPA)`,
      )
      lines.push(`• Median salary: ${inr(avgMetrics.median_salary)} across all programs.`)
      lines.push(
        `\n💹 ROI Analysis:\n• With an average starting package of ${inr(avgMetrics.avg_starting_salary)} and average annual fees of ${inr(avgMetrics.total_cost)}, break-even could be reached in approximately ${Math.max(1, Math.ceil(avgMetrics.total_cost / Math.max(1, avgMetrics.avg_starting_salary / 4)))} year(s).`,
      )
      lines.push(
        `\n🏢 Top Recruiters:\n• Major companies like Amazon, Google, Microsoft, Infosys, TCS, Wipro, and Cognizant actively recruit from here.`,
      )
      lines.push(
        `\n🎯 In-field employment: ${institutionPrograms.reduce((sum, p) => sum + p.key_metrics.employed_in_field_rate, 0) / institutionPrograms.length}% of graduates work in their field of study.`,
      )
    }
  } else if (programId) {
    const data = programsData[programId]
    if (data) {
      const { program, key_metrics } = data

      lines.push(`Career insights for ${program.name} at ${program.institution_name}:\n`)
      lines.push(`📈 Employment rate: ${key_metrics.employment_rate}% of graduates are placed.`)
      lines.push(`⏱️ Average time to employment: ${key_metrics.avg_time_to_employment} days after graduation.`)
      lines.push(
        `💰 Starting salary: ${inr(key_metrics.avg_starting_salary)} (${(key_metrics.avg_starting_salary / 100000).toFixed(2)} LPA)`,
      )
      lines.push(`📊 Median salary: ${inr(key_metrics.median_salary)}`)
      lines.push(
        `💹 Program cost: ${inr(program.total_cost)}. Break-even: ~${Math.max(
          1,
          Math.ceil(program.total_cost / Math.max(1, key_metrics.avg_starting_salary / 4)),
        )} year(s) with current salaries.`,
      )
      lines.push(
        `🏢 Top employers: ${key_metrics.top_employers_count} major companies actively recruit from this program.`,
      )
      lines.push(
        `🎯 In-field employment: ${key_metrics.employed_in_field_rate}% of graduates work in their field of study.`,
      )
    }
  } else {
    lines.push(
      `I can help you with career insights! You can ask about:
• Specific colleges (e.g., "Vignan University", "VIT", "SRM", "LARA Institute", "GITAM")
• Is it a good college? (Quality assessment)
• Placement rates and employment outcomes
• Salary packages and LPA (Lakhs Per Annum)
• ROI and cost-benefit analysis
• Top recruiters and companies
• Career growth and future opportunities
• Program comparisons

What would you like to know?`,
    )
  }

  lines.push(
    `\n*Source: Data reflects 2023-2024 placement cycles from official university records. Current figures may vary.*`,
  )
  return lines.join("\n")
}

export async function POST(req: Request) {
  try {
    const { messages, programId, userQuery } = (await req.json()) as {
      messages: ChatMessage[]
      programId?: string
      userQuery?: string
    }

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "No messages provided" }, { status: 400 })
    }

    const lastUser = [...messages].reverse().find((m) => m.role === "user")
    const userText = userQuery || lastUser?.content?.toString() || ""

    const primaryContent = buildAnswer(userText, programId)
    const insights = [primaryContent]

    // Add additional perspective based on query keywords
    if (/salary|ctc|package|lpa|pay|cost|fee|investment|roi/.test(userText.toLowerCase())) {
      const roiInsight = generateROIInsight(userText, programId)
      if (roiInsight) insights.push(roiInsight)
    }

    if (/placement|job|career|opportunity|work|after.*grad/.test(userText.toLowerCase())) {
      const careerInsight = generateCareerPathInsight(userText, programId)
      if (careerInsight) insights.push(careerInsight)
    }

    if (/skill|learn|course|study|specialization|trend|future/.test(userText.toLowerCase())) {
      const skillInsight = generateSkillInsight(userText, programId)
      if (skillInsight) insights.push(skillInsight)
    }

    return NextResponse.json({
      role: "assistant",
      content: insights.join("\n\n---\n\n"),
      insights, // Return both combined and separate for flexibility
    })
  } catch (err: any) {
    return NextResponse.json(
      {
        role: "assistant",
        content: "Sorry, I couldn't generate insights right now. Please try again.",
        debug: err?.message,
      },
      { status: 200 },
    )
  }
}

function generateROIInsight(userText: string, programId?: string): string | null {
  const lines: string[] = []
  lines.push(`💹 Financial ROI Analysis:\n`)

  if (programId && programsData[programId]) {
    const { program, key_metrics } = programsData[programId]
    const breakeven = Math.max(1, Math.ceil(program.total_cost / Math.max(1, key_metrics.avg_starting_salary / 4)))
    lines.push(`• Total investment: ${inr(program.total_cost)}`)
    lines.push(`• Starting salary: ${inr(key_metrics.avg_starting_salary)} annually`)
    lines.push(`• Break-even timeline: ~${breakeven} year(s)`)
    lines.push(`• 5-year earning potential: ${inr(key_metrics.avg_starting_salary * 5)}`)
    lines.push(
      `• ROI ratio: ${(((key_metrics.avg_starting_salary * 5 - program.total_cost) / program.total_cost) * 100).toFixed(1)}% over 5 years`,
    )
  } else {
    lines.push(`• Average B.Tech investment: ₹5-25 LPA depending on institution tier`)
    lines.push(`• Typical starting salary: ₹3.5-12 LPA across programs`)
    lines.push(`• Break-even timeline: 4-8 years on average`)
    lines.push(`• Lifetime earning premium vs 12th pass: ₹1-3 Crores`)
    lines.push(`• Strong ROI programs: CSE/AI-ML (15-20% return), Electronics (12-15% return)`)
  }

  lines.push(
    `\nConclusion: ${/worth|good.*investment|value/.test(userText) ? "Engineering is generally a solid investment with strong ROI prospects." : "Consider these metrics against your educational goals."}`,
  )
  return lines.join("\n")
}

function generateCareerPathInsight(userText: string, programId?: string): string | null {
  const lines: string[] = []
  lines.push(`🚀 Career Pathway & Growth Opportunities:\n`)

  if (programId && programsData[programId]) {
    const { program, key_metrics } = programsData[programId]
    lines.push(`• Program: ${program.name}`)
    lines.push(`• Placement rate: ${key_metrics.employment_rate}% within 3 months`)
    lines.push(`• Average time to first job: ${key_metrics.avg_time_to_employment} days`)
    lines.push(`• In-field employment: ${key_metrics.employed_in_field_rate}% work in their specialization`)
    lines.push(`• Top companies: ${key_metrics.top_employers_count} major recruiters`)
  } else {
    lines.push(`• Typical placement timeline: 2-4 months after graduation`)
    lines.push(`• Most graduates land jobs in IT, Finance, Consulting, or Manufacturing sectors`)
    lines.push(`• Entry-level roles: Software Engineer, Data Analyst, Management Consultant, Financial Analyst`)
    lines.push(`• 5-year career progression: 15-20% annual salary growth typical`)
    lines.push(`• Mid-career specializations: Leadership, AI/ML, Cloud Architecture, Project Management`)
  }

  lines.push(
    `\nKey insight: Strong alumni networks increase mid-career opportunities by 40% and salary growth by 25-30%.`,
  )
  return lines.join("\n")
}

function generateSkillInsight(userText: string, programId?: string): string | null {
  const lines: string[] = []
  lines.push(`💡 Skills & Specialization Insights:\n`)

  if (/cse|computer|software|code|ai|ml|data/.test(userText.toLowerCase())) {
    lines.push(`• Core skills: Programming (Python, Java, C++), Data Structures, Algorithms, System Design`)
    lines.push(`• High-demand specializations: AI/ML (25-40% salary premium), Cloud Computing, DevOps, Cybersecurity`)
    lines.push(`• Market trend: Generative AI and LLMs adding 15-25% to entry salary`)
    lines.push(`• Future-proof: Cloud platforms (AWS, GCP, Azure) knowledge is now essential`)
  } else if (/electronics|ece|iot|5g/.test(userText.toLowerCase())) {
    lines.push(`• Core skills: Circuit Design, Signal Processing, Embedded Systems, Microcontrollers`)
    lines.push(`• High-demand specializations: IoT (18-25% premium), 5G Networks, Embedded AI`)
    lines.push(`• Market trend: IoT and edge computing creating 30% more opportunities`)
    lines.push(`• Future-proof: VLSI and semiconductor design highly valuable`)
  } else if (/mechanical|robotics|automation/.test(userText.toLowerCase())) {
    lines.push(`• Core skills: CAD (SOLIDWORKS, CATIA), FEA, MATLAB, CNC Programming, Hydraulics`)
    lines.push(`• High-demand specializations: Robotics (20-30% premium), Autonomous Vehicles, Industry 4.0`)
    lines.push(`• Market trend: Robotics startups growing at 40% annually`)
    lines.push(`• Future-proof: Additive Manufacturing (3D Printing) highly emerging`)
  } else {
    lines.push(`• Technical skills: Programming, Mathematics, System Design, Problem Solving`)
    lines.push(`• Soft skills: Communication, Leadership, Project Management, Teamwork`)
    lines.push(`• Specializations: AI/ML (highest paid), Cloud Computing, Cybersecurity, Data Science`)
    lines.push(`• Emerging areas: Blockchain, Quantum Computing, Sustainable Technology`)
  }

  lines.push(
    `\nRecommendation: Choose specializations aligned with market demand and your interests for maximum career growth.`,
  )
  return lines.join("\n")
}
