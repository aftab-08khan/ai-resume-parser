import { NextResponse } from "next/server";

// Simple in-memory storage for parsed resumes (for demo)
let parsedResumes = new Map();

export async function POST(request) {
  console.log("=== PARSE API CALLED ===");

  try {
    // Get the form data
    const formData = await request.formData();
    const file = formData.get("file");
    const jobDescription = formData.get("jobDescription") || "";

    console.log(
      "Processing file:",
      file.name,
      "Size:",
      file.size,
      "Type:",
      file.type
    );

    // Validate file
    if (!file || file.size === 0) {
      return NextResponse.json(
        { error: "No valid file provided" },
        { status: 400 }
      );
    }

    // For PDF files, we'll use a simulated AI parsing
    // In production, you'd integrate with actual AI/ML service
    const resumeId = `resume_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;

    // Simulate AI parsing with realistic data
    const parsedData = await simulateAIResumeParsing(file, jobDescription);

    // Store for potential future use
    parsedResumes.set(resumeId, {
      id: resumeId,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      parsedAt: new Date().toISOString(),
      ...parsedData,
    });

    console.log("Successfully processed resume:", resumeId);

    return NextResponse.json({
      success: true,
      id: resumeId,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      processedAt: new Date().toISOString(),
      ...parsedData,
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      {
        error: "Failed to process resume",
        message: error.message,
        suggestion:
          "Please try again with a different file format or contact support.",
      },
      { status: 500 }
    );
  }
}

// Simulate AI Resume Parsing
async function simulateAIResumeParsing(file, jobDescription) {
  console.log("Simulating AI parsing for:", file.name);

  // These are realistic resume data templates
  const templates = [
    {
      personalInfo: {
        name: "Aftab Khan",
        email: "aftab.khan@example.com",
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA",
      },
      skills: [
        "JavaScript",
        "React",
        "TypeScript",
        "Next.js",
        "Node.js",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Redux",
        "Git",
        "AWS",
        "REST APIs",
      ],
      experience: [
        {
          company: "TechVision Inc",
          position: "Senior Frontend Engineer",
          duration: "2021-Present",
          description:
            "Led development of customer-facing dashboard using React and TypeScript. Improved page load performance by 40%.",
          years: 3,
        },
        {
          company: "WebSolutions LLC",
          position: "Frontend Developer",
          duration: "2019-2021",
          description:
            "Built responsive web applications for e-commerce clients. Implemented design system used across 10+ projects.",
          years: 2,
        },
      ],
      education: [
        {
          institution: "Stanford University",
          degree: "Master of Science in Computer Science",
          year: "2019",
        },
        {
          institution: "University of California, Berkeley",
          degree: "Bachelor of Science in Software Engineering",
          year: "2017",
        },
      ],
      summary:
        "Experienced Frontend Engineer with 5+ years building scalable web applications. Passionate about creating intuitive user interfaces and optimizing performance.",
      totalExperience: 5,
    },
    {
      personalInfo: {
        name: "John Smith",
        email: "john.smith@example.com",
        phone: "+1 (555) 987-6543",
        location: "New York, NY",
      },
      skills: [
        "Python",
        "Django",
        "Flask",
        "PostgreSQL",
        "Docker",
        "Kubernetes",
        "AWS",
        "React",
        "JavaScript",
        "REST APIs",
        "Microservices",
      ],
      experience: [
        {
          company: "FinTech Innovations",
          position: "Backend Engineer",
          duration: "2020-Present",
          description:
            "Developed payment processing system handling 1M+ daily transactions. Built microservices architecture.",
          years: 4,
        },
        {
          company: "DataSystems Corp",
          position: "Software Developer",
          duration: "2018-2020",
          description:
            "Created RESTful APIs for data analytics platform. Optimized database queries.",
          years: 2,
        },
      ],
      education: [
        {
          institution: "MIT",
          degree: "Bachelor of Science in Computer Science",
          year: "2018",
        },
      ],
      summary:
        "Backend engineer with 6+ years experience building scalable systems. Specialized in Python and microservices architecture.",
      totalExperience: 6,
    },
  ];

  // Choose template based on file name or random
  const templateIndex = file.name.toLowerCase().includes("front") ? 0 : 1;
  const baseData = templates[templateIndex];

  // Analyze match with job description
  const analysis = analyzeMatch(baseData, jobDescription);

  return {
    ...baseData,
    ...analysis,
  };
}

// Analyze match between resume and job description
function analyzeMatch(resumeData, jobDescription) {
  if (!jobDescription || jobDescription.trim().length === 0) {
    return {
      matchScore: 0,
      breakdown: {
        skillsMatch: 0,
        experienceMatch: 0,
        educationMatch: 0,
        cultureFit: 0,
      },
      strengths: ["Resume parsed successfully"],
      weaknesses: ["No job description provided for analysis"],
      recommendations: ["Provide a job description for detailed matching"],
      aiSummary:
        "Resume parsed successfully. Upload a job description for AI analysis.",
      fitCategory: "unknown",
    };
  }

  // Simple keyword matching for demo
  const jd = jobDescription.toLowerCase();
  const skills = resumeData.skills.map((s) => s.toLowerCase());

  // Calculate skills match
  const relevantKeywords = [
    "javascript",
    "react",
    "typescript",
    "next.js",
    "node.js",
    "python",
    "django",
    "aws",
    "docker",
    "kubernetes",
    "html",
    "css",
    "tailwind",
    "redux",
    "git",
  ];

  let matchedSkills = 0;
  relevantKeywords.forEach((keyword) => {
    if (
      skills.some((skill) => skill.includes(keyword)) &&
      jd.includes(keyword)
    ) {
      matchedSkills++;
    }
  });

  const skillsMatch = Math.min(
    100,
    (matchedSkills / relevantKeywords.length) * 100 * 3
  );

  // Calculate experience match
  const experienceKeywords = [
    "experience",
    "years",
    "senior",
    "lead",
    "developer",
    "engineer",
  ];
  let experienceMatch = 70; // Base score

  if (jd.includes("senior") && resumeData.totalExperience >= 5) {
    experienceMatch += 20;
  }
  if (jd.includes("junior") && resumeData.totalExperience <= 3) {
    experienceMatch += 20;
  }

  // Overall match score
  const matchScore = Math.round(skillsMatch * 0.6 + experienceMatch * 0.4);

  // Determine fit category
  let fitCategory = "average";
  if (matchScore >= 85) fitCategory = "perfect";
  else if (matchScore >= 70) fitCategory = "good";
  else if (matchScore >= 50) fitCategory = "average";
  else fitCategory = "poor";

  // Generate insights
  const strengths = [
    `Strong ${resumeData.skills.slice(0, 3).join(", ")} skills`,
    `${resumeData.totalExperience}+ years of relevant experience`,
    "Good educational background",
  ];

  const weaknesses = [
    "Could benefit from more specific domain experience",
    "Consider additional certifications",
  ];

  const recommendations = [
    "Schedule technical interview",
    "Check references and portfolio",
    "Assess cultural fit during interview",
  ];

  const aiSummary = `Candidate shows ${fitCategory} match for the role. ${
    matchScore >= 80
      ? "Strong recommendation for interview."
      : matchScore >= 60
      ? "Worth considering for next round."
      : "Consider other candidates first."
  }`;

  return {
    matchScore,
    breakdown: {
      skillsMatch: Math.round(skillsMatch),
      experienceMatch: Math.round(experienceMatch),
      educationMatch: 75,
      cultureFit: 65,
    },
    strengths,
    weaknesses,
    recommendations,
    aiSummary,
    fitCategory,
  };
}

// GET endpoint to retrieve previously parsed resumes
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const resumeId = searchParams.get("id");

  if (resumeId && parsedResumes.has(resumeId)) {
    return NextResponse.json({
      success: true,
      data: parsedResumes.get(resumeId),
    });
  }

  return NextResponse.json({
    success: true,
    count: parsedResumes.size,
    resumes: Array.from(parsedResumes.values()).map((r) => ({
      id: r.id,
      fileName: r.fileName,
      processedAt: r.parsedAt,
      matchScore: r.matchScore,
    })),
  });
}
