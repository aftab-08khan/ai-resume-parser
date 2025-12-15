"use client";

import { useState, useCallback } from "react";
import FileUpload from "@/components/ui/FileUpload";
import JobDescriptionInput from "@/components/JobDescriptionInput";
import ResultsTable from "@/components/ui/ResultsTable";
// import DashboardStats from "@/components/DashboardStats";
import {
  Upload,
  FileText,
  Users,
  TrendingUp,
  Search,
  Filter,
  Sparkles,
  AlertCircle,
} from "lucide-react";

export default function DashboardPage() {
  const [jobDescription, setJobDescription] = useState("");
  const [files, setFiles] = useState([]);
  const [results, setResults] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [aiSummary, setAiSummary] = useState("");
  const [error, setError] = useState("");

  const handleFilesUpload = useCallback((uploadedFiles) => {
    setFiles((prev) => [...prev, ...uploadedFiles]);
  }, []);

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      setError("Please enter a job description");
      return;
    }

    if (files.length === 0) {
      setError("Please upload at least one resume");
      return;
    }

    setIsProcessing(true);
    setError("");
    setResults([]);

    try {
      const allResults = [];

      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("jobDescription", jobDescription);

        const response = await fetch("/api/parse", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          throw new Error(`Failed to process ${file.name}`);
        }

        const data = await response.json();
        allResults.push({
          id: Date.now() + Math.random(),
          fileName: file.name,
          ...data,
        });
      }

      // Sort by match score
      allResults.sort((a, b) => b.matchScore - a.matchScore);
      setResults(allResults);

      // Get AI summary
      const summaryResponse = await fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ results: allResults }),
      });

      if (summaryResponse.ok) {
        const { summary } = await summaryResponse.json();
        console.log(summary, ":summary");

        setAiSummary(summary);
      }
    } catch (err) {
      setError(err.message || "Failed to analyze resumes");
    } finally {
      setIsProcessing(false);
    }
  };

  console.log("aiSummary:", aiSummary);

  const testDebugAPI = async () => {
    if (files.length === 0) {
      alert("Please upload a file first");
      return;
    }

    const testFile = files[0];
    const formData = new FormData();
    formData.append("file", testFile);
    formData.append("jobDescription", jobDescription || "Test JD");

    console.log("Testing debug API with file:", testFile.name);

    try {
      const response = await fetch("/api/debug", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      console.log("Debug API Response:", data);

      if (response.ok) {
        alert("Debug successful! Check console for details.");
      } else {
        alert(`Debug failed: ${data.error || response.statusText}`);
      }
    } catch (error) {
      console.error("Debug test failed:", error);
      alert("Debug test failed: " + error.message);
    }
  };

  const handleExport = () => {
    const csv = [
      [
        "Name",
        "Email",
        "Match Score",
        "Skills Match",
        "Experience Match",
        "Status",
        "AI Insights",
      ],
      ...results.map((r) => [
        r.personalInfo?.name || "N/A",
        r.personalInfo?.email || "N/A",
        r.matchScore,
        r.breakdown?.skillsMatch || 0,
        r.breakdown?.experienceMatch || 0,
        r.fitCategory || "unknown",
        r.aiSummary || "",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `resume-analysis-${
      new Date().toISOString().split("T")[0]
    }.csv`;
    a.click();
  };

  const totalResumes = files.length;
  const avgMatchScore =
    results.length > 0
      ? results.reduce((acc, r) => acc + r.matchScore, 0) / results.length
      : 0;
  const topCandidates = results.filter((r) => r.matchScore >= 80).length;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                AI Resume Parser
              </h1>
              <p className="text-gray-600 mt-2">
                Upload job description and resumes to find the best candidates
                using AI
              </p>
            </div>
            <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
              <Sparkles className="w-5 h-5" />
              <span className="font-medium">Powered by AI</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Resumes</p>
                <p className="text-2xl font-bold text-gray-900">
                  {totalResumes}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg Match Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {avgMatchScore.toFixed(1)}%
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Top Candidates</p>
                <p className="text-2xl font-bold text-gray-900">
                  {topCandidates}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Left Column - Inputs */}
          <div className="lg:col-span-1 space-y-6">
            <JobDescriptionInput
              value={jobDescription}
              onChange={setJobDescription}
              placeholder="Paste job description here..."
            />

            <FileUpload
              onFilesUpload={handleFilesUpload}
              existingFiles={files}
              onRemoveFile={(index) => {
                setFiles((prev) => prev.filter((_, i) => i !== index));
              }}
            />

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                <span>{error}</span>
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={
                isProcessing || !jobDescription.trim() || files.length === 0
              }
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Analyzing Resumes...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Analyze with AI
                </>
              )}
            </button>

            {results.length > 0 && (
              <button
                onClick={handleExport}
                className="w-full bg-green-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <TrendingUp className="w-5 h-5" />
                Export Results (CSV)
              </button>
            )}
          </div>
          {/* Right Column - Results */}
          <div className="lg:col-span-2">
            {isProcessing ? (
              <div className="bg-white rounded-xl shadow p-8 text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
                <p className="mt-4 text-gray-600">AI is analyzing resumes...</p>
                <p className="text-sm text-gray-500">This may take a moment</p>
              </div>
            ) : results.length > 0 ? (
              <>
                <div className="bg-white rounded-xl shadow overflow-hidden">
                  <div className="p-6 border-b">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-bold text-gray-900">
                        Analysis Results
                      </h2>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">
                          Sorted by Match Score
                        </span>
                        <Filter className="w-5 h-5 text-gray-400" />
                      </div>
                    </div>
                  </div>
                  <ResultsTable results={results} />
                </div>

                {aiSummary && (
                  <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl shadow p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Sparkles className="w-6 h-6 text-blue-600" />
                      <h3 className="text-lg font-bold text-gray-900">
                        AI Summary
                      </h3>
                    </div>
                    <p className="text-gray-700 whitespace-pre-line">
                      {aiSummary}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white rounded-xl shadow p-12 text-center">
                <div className="w-24 h-24 mx-auto mb-6 text-gray-300">
                  <FileText className="w-full h-full" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No Analysis Results Yet
                </h3>
                <p className="text-gray-500">
                  Upload job description and resumes, then click "Analyze with
                  AI" to see results
                </p>
              </div>
            )}
          </div>
          {/* In your action buttons section */}
          <button
            onClick={testDebugAPI}
            className="px-4 py-2 text-sm bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg"
          >
            Debug API
          </button>
        </div>
      </div>
    </div>
  );
}
