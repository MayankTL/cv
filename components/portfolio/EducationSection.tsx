"use client";

import { useState } from "react";
import { ChevronDown, X } from "lucide-react";

export function EducationSection() {
  const [expandedEducation, setExpandedEducation] = useState<number | null>(
    null
  );

  const education = [
    {
      id: 1,
      institution: "JD College of Engineering and Management, Nagpur",
      degree: "B.Tech, CSE (Data Science) — CGPA: 7.86/10",
      period: "2025 - 2028",
      description:
        "Pursuing Bachelor of Technology in Computer Science & Engineering with specialization in Data Science. Focused on machine learning, data analysis, and predictive modeling.",
    },
    {
      id: 2,
      institution: "JD College of Engineering and Management, Nagpur",
      degree: "Diploma — 71.03%",
      period: "2023 - 2025",
      description:
        "Completed Diploma in Engineering with a strong foundation in programming and computer science fundamentals.",
    },
    {
      id: 3,
      institution: "ST. Paul Public & Junior College, Nagpur",
      degree: "Intermediate — 61.50%",
      period: "2021 - 2023",
      description:
        "Completed intermediate education with focus on science and mathematics.",
    },
  ];

  const toggleEducation = (id: number) => {
    setExpandedEducation((prev) => (prev === id ? null : id));
  };

  return (
    <section>
      <div className="mb-6">
        <span className="text-gray-900 text-base inline-block border px-3 border-gray-300 rounded-lg mb-4 bg-gray-50 capitalize text-center">
          EDUCATION
        </span>
      </div>
      <div className="bg-gray-50">
        <div className="space-y-4">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow duration-200 ease-in-out"
              onClick={() => toggleEducation(edu.id)}
            >
              <div className="px-3 py-1">
                <div className="flex items-center justify-between">
                  <div className="pl-2 pb-1">
                    <h3 className="text-gray-900 text-sm sm:text-base">
                      {edu.institution}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600">
                      {edu.degree}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[12px] text-gray-500">
                      {edu.period}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleEducation(edu.id);
                      }}
                      className="p-1 hover:bg-white/50 rounded-md transition-colors"
                    >
                      {expandedEducation === edu.id ? (
                        <X className="w-4 h-4 text-gray-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {expandedEducation === edu.id && (
                <div className="p-4 border-t border-gray-100">
                  <p className="leading-relaxed text-gray-600 text-sm">
                    {edu.description}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
