import { OpenAI } from "openai";
import { streamText } from "ai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function parseResumeWithAI(resumeText, jobDescription = "") {
  const systemPrompt = `You are an expert HR resume parser. Extract structured data from resumes.
  Return ONLY valid JSON with this structure:
  {
    "personalInfo": {
      "name": "string",
      "email": "string",
      "phone": "string",
      "location": "string"
    },
    "skills": ["string"],
    "experience": [
      {
        "company": "string",
        "position": "string",
        "duration": "string",
        "description": "string",
        "years": number
      }
    ],
    "education": [
      {
        "institution": "string",
        "degree": "string",
        "year": "string"
      }
    ],
    "summary": "string",
    "totalExperience": number
  }`;

  const userPrompt = `Parse this resume text:\n\n${resumeText.substring(
    0,
    8000
  )}`;

  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo-1106",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.1,
    response_format: { type: "json_object" },
  });

  return JSON.parse(response.choices[0].message.content);
}

export async function analyzeMatchWithAI(resumeData, jobDescription) {
  const systemPrompt = `You are an expert HR analyst. Analyze resume against job description.
  Return ONLY valid JSON with this structure:
  {
    "matchScore": number (0-100),
    "breakdown": {
      "skillsMatch": number (0-100),
      "experienceMatch": number (0-100),
      "educationMatch": number (0-100),
      "cultureFit": number (0-100)
    },
    "strengths": ["string"],
    "weaknesses": ["string"],
    "recommendations": ["string"],
    "aiSummary": "string",
    "fitCategory": "perfect" | "good" | "average" | "poor"
  }`;

  const userPrompt = `
  RESUME DATA:
  ${JSON.stringify(resumeData, null, 2)}
  
  JOB DESCRIPTION:
  ${jobDescription}
  
  Analyze the match objectively and provide scores.
  Consider:
  1. Required skills vs candidate skills
  2. Experience level match
  3. Education requirements
  4. Overall fit for the role
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo-1106",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.2,
    response_format: { type: "json_object" },
  });

  return JSON.parse(response.choices[0].message.content);
}

export async function generateSummaryWithAI(analysisResults) {
  const systemPrompt = `You are an HR expert. Provide a concise summary of analysis results.`;

  const userPrompt = `
  Analysis Results:
  ${JSON.stringify(analysisResults, null, 2)}
  
  Provide a brief summary highlighting:
  1. Total candidates analyzed
  2. Top match scores
  3. Key strengths found in candidates
  4. Any critical gaps
  5. Recommendations for next steps
  `;

  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.3,
    max_tokens: 500,
  });

  return response.choices[0].message.content;
}
