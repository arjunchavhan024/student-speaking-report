// src/components/Feedback.jsx (completely rewritten to match images)
import React from "react";

const Feedback = ({ scores, testType, scale, descriptiveFeedback }) => {
  // If no descriptive feedback provided, use default
  const feedback = descriptiveFeedback || {
    overall: "Detailed feedback not available for this test type.",
    pronunciation: "Pronunciation feedback not available.",
    fluency: "Fluency feedback not available.",
    vocabulary: "Vocabulary feedback not available.",
    grammar: "Grammar feedback not available.",
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">
        Descriptive feedback
      </h1>

      {/* Overall Feedback */}
      <div className="mb-8">
        <div className="flex items-start mb-4">
          <div className="min-w-32">
            <h3 className="text-lg font-bold text-gray-800">
              Overall{" "}
              <span className="text-blue-600">
                ({testType === "cefr" ? scores.overall : `${scores.overall}`})
              </span>
            </h3>
          </div>
          <div className="flex-1">
            <p className="text-gray-700 leading-relaxed">{feedback.overall}</p>
          </div>
        </div>
      </div>

      {/* Skill-specific Feedback */}
      <div className="space-y-6">
        {/* Pronunciation */}
        <div className="border-t pt-4">
          <div className="flex items-start">
            <div className="min-w-32">
              <h4 className="font-bold text-gray-800">
                Pronunciation{" "}
                <span className="text-blue-600">
                  (
                  {testType === "cefr"
                    ? scores.pronunciation
                    : `${scores.pronunciation}/${scale}`}
                  )
                </span>
              </h4>
            </div>
            <div className="flex-1">
              <p className="text-gray-700 leading-relaxed">
                {feedback.pronunciation}
              </p>
            </div>
          </div>
        </div>

        {/* Fluency */}
        <div className="border-t pt-4">
          <div className="flex items-start">
            <div className="min-w-32">
              <h4 className="font-bold text-gray-800">
                Fluency{" "}
                <span className="text-blue-600">
                  (
                  {testType === "cefr"
                    ? scores.fluency
                    : `${scores.fluency}/${scale}`}
                  )
                </span>
              </h4>
            </div>
            <div className="flex-1">
              <p className="text-gray-700 leading-relaxed">
                {feedback.fluency}
              </p>
            </div>
          </div>
        </div>

        {/* Vocabulary */}
        <div className="border-t pt-4">
          <div className="flex items-start">
            <div className="min-w-32">
              <h4 className="font-bold text-gray-800">
                Vocabulary{" "}
                <span className="text-blue-600">
                  (
                  {testType === "cefr"
                    ? scores.vocabulary
                    : `${scores.vocabulary}/${scale}`}
                  )
                </span>
              </h4>
            </div>
            <div className="flex-1">
              <p className="text-gray-700 leading-relaxed">
                {feedback.vocabulary}
              </p>
            </div>
          </div>
        </div>

        {/* Grammar */}
        <div className="border-t pt-4">
          <div className="flex items-start">
            <div className="min-w-32">
              <h4 className="font-bold text-gray-800">
                Grammar{" "}
                <span className="text-blue-600">
                  (
                  {testType === "cefr"
                    ? scores.grammar
                    : `${scores.grammar}/${scale}`}
                  )
                </span>
              </h4>
            </div>
            <div className="flex-1">
              <p className="text-gray-700 leading-relaxed">
                {feedback.grammar}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scoring Information */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg border-l-4 border-blue-400">
        <h4 className="font-semibold text-gray-700 mb-2">
          Scoring Information
        </h4>
        <p className="text-sm text-gray-600">
          Feedback is based on the {testType.toUpperCase()} scoring scale.
          {testType === "cefr"
            ? " CEFR levels range from A1 (beginner) to C2 (proficient)."
            : ` Scores range from 0 to ${scale}.`}
        </p>
      </div>
    </div>
  );
};

export default Feedback;
