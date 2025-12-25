// src/components/ScoreSummary.jsx
import React, { useState } from "react";

const ScoreSummary = ({
  studentInfo,
  testScores,
  activeTest,
  onTestChange,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const currentTest = testScores[activeTest];
  const testNames = {
    speechace: "Speechace",
    cefr: "CEFR",
    ielts: "IELTS",
    pte: "PTE",
    toefl: "TOEFL",
    toeic: "TOEIC",
  };

  const getOverallScoreDisplay = () => {
    if (activeTest === "cefr") {
      return currentTest.overall;
    }
    return `${currentTest.overall}/${currentTest.scale}`;
  };

  const getSkillScoreDisplay = (skill) => {
    if (activeTest === "cefr") {
      return currentTest[skill];
    }
    return `${currentTest[skill]}/${currentTest.scale}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        Speechace Speaking Tests Report
      </h1>

      <div className="border-b pb-4 mb-4">
        <h2 className="text-2xl font-semibold text-blue-600">
          {studentInfo.name}
        </h2>
        <p className="text-gray-600 mt-1">{studentInfo.date}</p>
        <a
          href={studentInfo.certificateLink}
          className="inline-flex items-center text-blue-500 hover:text-blue-700 mt-2"
        >
          <span>Link to secure online certificate</span>
          <svg
            className="w-4 h-4 ml-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </a>

        <div className="mt-2">
          <span className="text-gray-700 font-medium">
            Report for {studentInfo.name} [{studentInfo.date}]
          </span>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-6 border-l-4 border-blue-400 pl-3 py-2 bg-blue-50 rounded">
        <span className="font-medium">Note:</span> This link can be e-mailed and
        shared with others.
      </p>

      {/* Summary of scores section */}
      <div className="border-t pt-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full text-left mb-4"
        >
          <h3 className="text-xl font-semibold text-gray-800">
            Summary of scores
          </h3>
          <svg
            className={`w-5 h-5 text-gray-500 transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isExpanded && (
          <>
            {/* Test type selector */}
            <div className="flex flex-wrap gap-2 mb-6">
              {Object.keys(testNames).map((testKey) => (
                <button
                  key={testKey}
                  onClick={() => onTestChange(testKey)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTest === testKey
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {testNames[testKey]}
                </button>
              ))}
            </div>

            {/* Current test score */}
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-2xl font-bold text-blue-700">
                    {testNames[activeTest]}
                  </h4>
                  <p className="text-gray-600">Overall Score</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-600">
                    {getOverallScoreDisplay()}
                  </div>
                </div>
              </div>

              {/* Test description */}
              {activeTest === "cefr" ? (
                <p className="text-gray-700 text-sm">
                  Common European Framework of Reference for Languages
                </p>
              ) : (
                <p className="text-gray-700 text-sm">
                  {activeTest.toUpperCase()} scoring scale (0-
                  {currentTest.scale})
                </p>
              )}
            </div>

            {/* Scoring guide table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-700 border">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 border">Speechace</th>
                    <th className="px-4 py-3 border">CEFR</th>
                    <th className="px-4 py-3 border">IELTS</th>
                    <th className="px-4 py-3 border">PTE</th>
                    <th className="px-4 py-3 border">TOEFL</th>
                    <th className="px-4 py-3 border">TOEIC</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    <td className="px-4 py-3 border font-medium">
                      {testScores.speechace.overall}/
                      {testScores.speechace.scale}
                    </td>
                    <td className="px-4 py-3 border font-medium">
                      {testScores.cefr.overall}
                    </td>
                    <td className="px-4 py-3 border font-medium">
                      {testScores.ielts.overall}/{testScores.ielts.scale}
                    </td>
                    <td className="px-4 py-3 border font-medium">
                      {testScores.pte.overall}/{testScores.pte.scale}
                    </td>
                    <td className="px-4 py-3 border font-medium">
                      {testScores.toefl.overall}/{testScores.toefl.scale}
                    </td>
                    <td className="px-4 py-3 border font-medium">
                      {testScores.toeic.overall}/{testScores.toeic.scale}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Detailed skill scores for current test */}
            <div className="mt-6">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">
                Detailed Scores for {testNames[activeTest]}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">
                      Pronunciation
                    </span>
                    <span className="font-bold text-blue-600">
                      {getSkillScoreDisplay("pronunciation")}
                    </span>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">Fluency</span>
                    <span className="font-bold text-blue-600">
                      {getSkillScoreDisplay("fluency")}
                    </span>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">
                      Vocabulary
                    </span>
                    <span className="font-bold text-blue-600">
                      {getSkillScoreDisplay("vocabulary")}
                    </span>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-700">Grammar</span>
                    <span className="font-bold text-blue-600">
                      {getSkillScoreDisplay("grammar")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ScoreSummary;
