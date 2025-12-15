"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Mail,
  Phone,
  Award,
  TrendingUp,
  Star,
} from "lucide-react";

export default function ResultsTable({ results }) {
  const [expandedRow, setExpandedRow] = useState(null);

  const getScoreColor = (score) => {
    if (score >= 80) return "bg-green-100 text-green-800";
    if (score >= 60) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  const getFitColor = (category) => {
    switch (category) {
      case "perfect":
        return "bg-green-100 text-green-800";
      case "good":
        return "bg-blue-100 text-blue-800";
      case "average":
        return "bg-yellow-100 text-yellow-800";
      case "poor":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Candidate
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Match Score
            </th>
            <th className="px6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Skills Match
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Experience
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Fit
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {results.map((result, index) => (
            <>
              <tr
                key={result.id}
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() =>
                  setExpandedRow(expandedRow === index ? null : index)
                }
              >
                <td className="px-6 py-4">
                  <div>
                    <div className="flex items-center gap-3">
                      {index < 3 && (
                        <Star
                          className={`w-5 h-5 ${
                            index === 0
                              ? "text-yellow-500 fill-yellow-500"
                              : index === 1
                              ? "text-gray-400 fill-gray-400"
                              : "text-orange-500 fill-orange-500"
                          }`}
                        />
                      )}
                      <div>
                        <p className="font-medium text-gray-900">
                          {result.personalInfo?.name || "Unknown"}
                        </p>
                        <div className="flex items-center gap-3 mt-1">
                          {result.personalInfo?.email && (
                            <div className="flex items-center gap-1 text-sm text-gray-500">
                              <Mail className="w-3 h-3" />
                              {result.personalInfo.email}
                            </div>
                          )}
                          {result.personalInfo?.phone && (
                            <div className="flex items-center gap-1 text-sm text-gray-500">
                              <Phone className="w-3 h-3" />
                              {result.personalInfo.phone}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 truncate max-w-xs">
                      {result.fileName}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={`px-3 py-1 rounded-full font-bold ${getScoreColor(
                        result.matchScore
                      )}`}
                    >
                      {result.matchScore}%
                    </div>
                    <TrendingUp className="w-4 h-4 text-gray-400" />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="w-32">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{
                          width: `${result.breakdown?.skillsMatch || 0}%`,
                        }}
                      />
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {result.breakdown?.skillsMatch || 0}%
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="w-32">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-600 rounded-full"
                        style={{
                          width: `${result.breakdown?.experienceMatch || 0}%`,
                        }}
                      />
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {result.breakdown?.experienceMatch || 0}%
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getFitColor(
                      result.fitCategory
                    )}`}
                  >
                    {result.fitCategory?.toUpperCase() || "UNKNOWN"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="p-2 hover:bg-gray-100 rounded">
                    {expandedRow === index ? (
                      <ChevronUp className="w-5 h-5 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-600" />
                    )}
                  </button>
                </td>
              </tr>

              {expandedRow === index && (
                <tr className="bg-blue-50">
                  <td colSpan={6} className="px-6 py-4">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                          <Award className="w-4 h-4" />
                          Strengths
                        </h4>
                        <ul className="space-y-1">
                          {result.strengths?.map((strength, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-gray-700 flex items-start gap-2"
                            >
                              <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5" />
                              {strength}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">
                          Areas for Improvement
                        </h4>
                        <ul className="space-y-1">
                          {result.weaknesses?.map((weakness, idx) => (
                            <li
                              key={idx}
                              className="text-sm text-gray-700 flex items-start gap-2"
                            >
                              <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-1.5" />
                              {weakness}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {result.aiSummary && (
                      <div className="mt-4 pt-4 border-t">
                        <h4 className="font-medium text-gray-900 mb-2">
                          AI Insights
                        </h4>
                        <p className="text-sm text-gray-700">
                          {result.aiSummary}
                        </p>
                      </div>
                    )}

                    <div className="mt-4 pt-4 border-t">
                      <h4 className="font-medium text-gray-900 mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {result.skills?.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}
