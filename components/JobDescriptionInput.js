"use client";

import { useState } from "react";
import { FileText, Clipboard, Eye, EyeOff, Sparkles } from "lucide-react";

export default function JobDescriptionInput({
  value,
  onChange,
  placeholder = "Paste job description here...",
  className = "",
}) {
  const [wordCount, setWordCount] = useState(0);
  const [isPreview, setIsPreview] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [showAIInsights, setShowAIInsights] = useState(false);

  const handleChange = (e) => {
    const text = e.target.value;
    onChange(text);

    // Calculate counts
    const words = text
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0);
    setWordCount(words.length);
    setCharCount(text.length);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
      const words = text
        .trim()
        .split(/\s+/)
        .filter((word) => word.length > 0);
      setWordCount(words.length);
      setCharCount(text.length);
    } catch (err) {
      console.error("Failed to read clipboard:", err);
    }
  };

  const handleClear = () => {
    onChange("");
    setWordCount(0);
    setCharCount(0);
  };

  const handleGenerateSample = () => {
    const sampleJD = `# Senior Software Engineer

## Company Overview
We are a fast-growing tech company looking for a Senior Software Engineer to join our team and help build innovative solutions.

## Responsibilities
- Design, develop, and maintain scalable web applications
- Collaborate with cross-functional teams to define, design, and ship new features
- Write clean, efficient, and maintainable code following best practices
- Participate in code reviews and mentor junior developers
- Troubleshoot and debug complex technical issues

## Requirements
- 5+ years of experience in software development
- Strong proficiency in JavaScript/TypeScript, React, and Node.js
- Experience with cloud platforms (AWS, Azure, or GCP)
- Knowledge of modern development practices (CI/CD, TDD, Agile)
- Excellent problem-solving and communication skills

## Preferred Skills
- Experience with microservices architecture
- Knowledge of containerization (Docker, Kubernetes)
- Familiarity with machine learning concepts
- Previous experience in a senior or lead role

## Education
- Bachelor's degree in Computer Science or related field

## Benefits
- Competitive salary and equity package
- Health, dental, and vision insurance
- Flexible work hours and remote options
- Professional development opportunities`;

    onChange(sampleJD);
    const words = sampleJD
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0);
    setWordCount(words.length);
    setCharCount(sampleJD.length);
  };

  const getComplexityLevel = () => {
    if (wordCount < 50) return "Very Simple";
    if (wordCount < 150) return "Simple";
    if (wordCount < 300) return "Moderate";
    if (wordCount < 500) return "Detailed";
    return "Very Detailed";
  };

  const getComplexityColor = () => {
    const level = getComplexityLevel();
    switch (level) {
      case "Very Simple":
        return "text-red-500 bg-red-50";
      case "Simple":
        return "text-orange-500 bg-orange-50";
      case "Moderate":
        return "text-yellow-500 bg-yellow-50";
      case "Detailed":
        return "text-green-500 bg-green-50";
      case "Very Detailed":
        return "text-blue-500 bg-blue-50";
      default:
        return "text-gray-500 bg-gray-50";
    }
  };

  const extractKeyRequirements = () => {
    if (!value) return [];

    // Simple keyword extraction (in production, you'd use AI for this)
    const keywords = [
      "experience",
      "years",
      "degree",
      "bachelor",
      "master",
      "phd",
      "javascript",
      "react",
      "node",
      "python",
      "java",
      "aws",
      "azure",
      "docker",
      "kubernetes",
      "sql",
      "nosql",
      "agile",
      "scrum",
      "leadership",
      "management",
      "communication",
      "team",
      "remote",
    ];

    const foundKeywords = keywords.filter((keyword) =>
      value.toLowerCase().includes(keyword)
    );

    return [...new Set(foundKeywords)].slice(0, 8);
  };

  const keyRequirements = extractKeyRequirements();

  return (
    <div className={`bg-white rounded-xl shadow ${className}`}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Job Description</h3>
              <p className="text-sm text-gray-600">
                Paste or type the job description
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePaste}
              className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
              title="Paste from clipboard"
            >
              <Clipboard className="w-4 h-4" />
              Paste
            </button>

            <button
              onClick={() => setIsPreview(!isPreview)}
              className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              {isPreview ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
              {isPreview ? "Edit" : "Preview"}
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="flex flex-wrap items-center gap-4 p-3 bg-gray-50 rounded-lg mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Words:</span>
            <span className="font-medium text-gray-900">{wordCount}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Characters:</span>
            <span className="font-medium text-gray-900">{charCount}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Complexity:</span>
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${getComplexityColor()}`}
            >
              {getComplexityLevel()}
            </span>
          </div>

          {keyRequirements.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Key Terms:</span>
              <span className="font-medium text-gray-900">
                {keyRequirements.length}
              </span>
            </div>
          )}
        </div>

        {/* Text Area / Preview */}
        {isPreview ? (
          <div className="border rounded-lg p-4 bg-gray-50 min-h-[300px] max-h-[400px] overflow-y-auto">
            <div className="prose prose-sm max-w-none">
              {value ? (
                <div
                  className="whitespace-pre-line text-gray-700"
                  dangerouslySetInnerHTML={{
                    __html: value
                      .replace(
                        /# (.*)/g,
                        '<h1 class="text-xl font-bold text-gray-900 mt-4 mb-2">$1</h1>'
                      )
                      .replace(
                        /## (.*)/g,
                        '<h2 class="text-lg font-semibold text-gray-900 mt-3 mb-2">$1</h2>'
                      )
                      .replace(
                        /### (.*)/g,
                        '<h3 class="font-medium text-gray-900 mt-2 mb-1">$1</h3>'
                      )
                      .replace(/\*\*(.*)\*\*/g, "<strong>$1</strong>")
                      .replace(/\*(.*)\*/g, "<em>$1</em>")
                      .replace(/^- (.*)/gm, '<li class="ml-4">$1</li>')
                      .replace(/(\d+\) .*)/g, '<li class="ml-4">$1</li>')
                      .replace(/\n/g, "<br>"),
                  }}
                />
              ) : (
                <p className="text-gray-500 italic">No content to preview</p>
              )}
            </div>
          </div>
        ) : (
          <textarea
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            className="w-full h-[300px] px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
            rows={10}
          />
        )}

        {/* Key Requirements Chips */}
        {keyRequirements.length > 0 && !isPreview && (
          <div className="mt-4">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">
                Detected Keywords:
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {keyRequirements.map((keyword, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between items-center mt-6">
          <div className="flex gap-2">
            <button
              onClick={handleGenerateSample}
              className="px-4 py-2 text-sm bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg transition-colors font-medium"
            >
              Load Sample JD
            </button>

            <button
              onClick={handleClear}
              disabled={!value}
              className="px-4 py-2 text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Clear All
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAIInsights(!showAIInsights)}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-lg transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              AI Insights
            </button>
          </div>
        </div>

        {/* AI Insights Panel */}
        {showAIInsights && (
          <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-100">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h4 className="font-medium text-gray-900">
                AI Suggestions for Better JD
              </h4>
            </div>

            <div className="space-y-3 text-sm">
              {wordCount < 100 && (
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-1.5"></div>
                  <p className="text-gray-700">
                    <span className="font-medium">Add more details:</span>{" "}
                    Consider adding specific responsibilities, requirements, and
                    qualifications.
                  </p>
                </div>
              )}

              {!value.toLowerCase().includes("experience") && (
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-1.5"></div>
                  <p className="text-gray-700">
                    <span className="font-medium">Specify experience:</span> Add
                    minimum years of experience required for better candidate
                    matching.
                  </p>
                </div>
              )}

              {!value.toLowerCase().includes("skills") &&
                !value.toLowerCase().includes("technologies") && (
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-1.5"></div>
                    <p className="text-gray-700">
                      <span className="font-medium">
                        List technical skills:
                      </span>{" "}
                      Include specific technologies, frameworks, and tools
                      required.
                    </p>
                  </div>
                )}

              {keyRequirements.length > 5 && (
                <div className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5"></div>
                  <p className="text-gray-700">
                    <span className="font-medium">Good detail level:</span> Your
                    JD has sufficient keywords for accurate matching.
                  </p>
                </div>
              )}

              <div className="pt-3 border-t">
                <p className="text-gray-700">
                  <span className="font-medium">Tip:</span> A detailed job
                  description with specific requirements leads to better AI
                  matching results.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
