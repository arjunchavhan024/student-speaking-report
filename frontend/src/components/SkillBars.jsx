// src/components/SkillBars.jsx (updated to work with different scales)
import React from "react";

const SkillBars = ({ scores, testType }) => {
  const skills = [
    { name: "Pronunciation", score: scores.pronunciation },
    { name: "Fluency", score: scores.fluency },
    { name: "Vocabulary", score: scores.vocabulary },
    { name: "Grammar", score: scores.grammar },
  ];

  // Get max score based on test type
  const getMaxScore = () => {
    switch (testType) {
      case "cefr":
        return 1; // CEFR uses qualitative scores
      case "speechace":
        return 9;
      case "ielts":
        return 9;
      case "pte":
        return 90;
      case "toefl":
        return 30;
      case "toeic":
        return 200;
      default:
        return 9;
    }
  };

  // Convert CEFR levels to numeric values for progress bars
  const getCEFRNumericValue = (level) => {
    const levels = {
      A1: 10,
      A2: 30,
      B1: 50,
      B2: 70,
      C1: 90,
      C2: 100,
    };
    return levels[level] || 50;
  };

  const getScoreColor = (score, maxScore) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return "bg-green-500";
    if (percentage >= 60) return "bg-blue-500";
    if (percentage >= 40) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getScoreDisplay = (score) => {
    if (testType === "cefr") return score;
    return score.toFixed(
      testType === "speechace" || testType === "ielts" ? 1 : 0
    );
  };

  const maxScore = getMaxScore();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-6">
        Skill-wise Scores ({testType.toUpperCase()})
      </h3>
      <div className="space-y-6">
        {skills.map((skill) => {
          const displayValue =
            testType === "cefr"
              ? skill.score
              : `${getScoreDisplay(skill.score)}/${maxScore}`;

          const progressPercentage =
            testType === "cefr"
              ? getCEFRNumericValue(skill.score)
              : (skill.score / maxScore) * 100;

          return (
            <div key={skill.name} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-700 font-medium">{skill.name}</span>
                <span className="text-gray-800 font-bold">{displayValue}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${getScoreColor(
                    skill.score,
                    maxScore
                  )} transition-all duration-500`}
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
              {testType === "cefr" && (
                <p className="text-xs text-gray-500 mt-1">
                  Level: {skill.score}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillBars;
