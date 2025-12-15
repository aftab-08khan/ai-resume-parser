"use client";

import { TrendingUp, Users, Target, Clock, Award, Zap } from "lucide-react";

export default function DashboardStats({ results = [] }) {
  const stats = {
    totalResumes: results.length,
    avgMatchScore:
      results.length > 0
        ? results.reduce((acc, r) => acc + (r.matchScore || 0), 0) /
          results.length
        : 0,
    topMatch:
      results.length > 0
        ? Math.max(...results.map((r) => r.matchScore || 0))
        : 0,
    strongCandidates: results.filter((r) => (r.matchScore || 0) >= 80).length,
    avgProcessingTime: results.length * 2.5, // Mock data
    perfectMatches: results.filter((r) => r.fitCategory === "perfect").length,
  };

  const statCards = [
    {
      title: "Total Resumes",
      value: stats.totalResumes,
      icon: Users,
      color: "bg-blue-500",
      textColor: "text-blue-700",
      bgColor: "bg-blue-50",
      change: "+12%",
    },
    {
      title: "Avg Match Score",
      value: `${stats.avgMatchScore.toFixed(1)}%`,
      icon: TrendingUp,
      color: "bg-green-500",
      textColor: "text-green-700",
      bgColor: "bg-green-50",
      change: "+5.2%",
    },
    {
      title: "Top Match",
      value: `${stats.topMatch.toFixed(1)}%`,
      icon: Target,
      color: "bg-purple-500",
      textColor: "text-purple-700",
      bgColor: "bg-purple-50",
      change: "Highest",
    },
    {
      title: "Strong Candidates",
      value: stats.strongCandidates,
      icon: Award,
      color: "bg-amber-500",
      textColor: "text-amber-700",
      bgColor: "bg-amber-50",
      change: `${
        stats.totalResumes > 0
          ? Math.round((stats.strongCandidates / stats.totalResumes) * 100)
          : 0
      }%`,
    },
    {
      title: "Perfect Matches",
      value: stats.perfectMatches,
      icon: Zap,
      color: "bg-emerald-500",
      textColor: "text-emerald-700",
      bgColor: "bg-emerald-50",
      change: "Best Fit",
    },
    {
      title: "Avg Processing",
      value: `${stats.avgProcessingTime.toFixed(1)}s`,
      icon: Clock,
      color: "bg-gray-500",
      textColor: "text-gray-700",
      bgColor: "bg-gray-50",
      change: "Fast",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {statCards.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {stat.value}
                </p>
                <p className={`text-xs font-medium ${stat.textColor} mt-2`}>
                  {stat.change}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <Icon className={`w-6 h-6 ${stat.textColor}`} />
              </div>
            </div>

            {/* Progress bar for percentage-based stats */}
            {(stat.title.includes("Score") || stat.title.includes("Match")) &&
              stat.value.includes("%") && (
                <div className="mt-4">
                  <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${stat.color} rounded-full`}
                      style={{
                        width: `${parseFloat(stat.value)}%`,
                        maxWidth: "100%",
                      }}
                    />
                  </div>
                </div>
              )}
          </div>
        );
      })}
    </div>
  );
}
