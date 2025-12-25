// src/components/QuestionDetail.jsx (new component for detailed question view)
import React from "react";

const QuestionDetail = ({ question, activeTest, onClose }) => {
  if (!question) return null;

  const scores = question.scores[activeTest] || question.scores.toeic;
  const scale =
    activeTest === "toeic"
      ? 200
      : activeTest === "toefl"
      ? 30
      : activeTest === "pte"
      ? 90
      : 9;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                Question {question.id}: {question.question}
              </h2>
              <p className="text-gray-600 mt-2">Detailed Analysis</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Scores Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <div className="bg-blue-100 p-4 rounded-xl">
              <div className="text-3xl font-bold text-blue-700">
                {scores.overall}/{scale}
              </div>
              <div className="text-sm text-blue-600 font-medium mt-1">
                {activeTest.toUpperCase()}
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-xl">
              <div className="text-2xl font-bold text-green-700">
                {scores.pronunciation}/{scale}
              </div>
              <div className="text-sm text-green-600 mt-1">Pronunciation</div>
            </div>

            <div className="bg-purple-50 p-4 rounded-xl">
              <div className="text-2xl font-bold text-purple-700">
                {scores.fluency}/{scale}
              </div>
              <div className="text-sm text-purple-600 mt-1">Fluency</div>
            </div>

            <div className="bg-yellow-50 p-4 rounded-xl">
              <div className="text-2xl font-bold text-yellow-700">
                {scores.vocabulary}/{scale}
              </div>
              <div className="text-sm text-yellow-600 mt-1">Vocabulary</div>
            </div>

            <div className="bg-red-50 p-4 rounded-xl">
              <div className="text-2xl font-bold text-red-700">
                {scores.grammar}/{scale}
              </div>
              <div className="text-sm text-red-600 mt-1">Grammar</div>
            </div>
          </div>

          {/* Response with Analysis */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800">
                Response Analysis
              </h3>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  <span>Problem areas highlighted</span>
                </div>
                <div>
                  <span className="mr-4">
                    {question.metrics.wordsPerMinute} WPM
                  </span>
                  <span>{question.metrics.badPauses} pauses</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                {question.response
                  .split(/(\*\*.*?\*\*|🔴)/)
                  .map((part, index) => {
                    if (part.startsWith("**") && part.endsWith("**")) {
                      const content = part.slice(2, -2);
                      return (
                        <span
                          key={index}
                          className="bg-red-100 text-red-800 px-1 rounded mx-1"
                        >
                          {content}
                        </span>
                      );
                    } else if (part === "🔴") {
                      return (
                        <span
                          key={index}
                          className="inline-block w-3 h-3 bg-red-500 rounded-full mx-1"
                        ></span>
                      );
                    }
                    return part;
                  })}
              </div>
            </div>
          </div>

          {/* Feedback */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Performance Feedback
            </h3>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-400 pl-4 py-2">
                <h4 className="font-bold text-gray-700">
                  Pronunciation ({scores.pronunciation}/{scale})
                </h4>
                <p className="text-gray-600 mt-1">
                  {scores.pronunciation >= scale * 0.8
                    ? "Clear pronunciation with good articulation. Accent does not affect intelligibility."
                    : scores.pronunciation >= scale * 0.6
                    ? "Generally clear pronunciation with occasional issues."
                    : "Pronunciation needs improvement for better clarity."}
                </p>
              </div>

              <div className="border-l-4 border-green-400 pl-4 py-2">
                <h4 className="font-bold text-gray-700">
                  Fluency ({scores.fluency}/{scale})
                </h4>
                <p className="text-gray-600 mt-1">
                  {scores.fluency >= scale * 0.8
                    ? "Very fluent with natural pacing and appropriate pauses."
                    : scores.fluency >= scale * 0.6
                    ? "Generally fluent with some hesitations."
                    : "Fluency needs work to reduce hesitations and improve flow."}
                </p>
              </div>

              <div className="border-l-4 border-yellow-400 pl-4 py-2">
                <h4 className="font-bold text-gray-700">
                  Vocabulary ({scores.vocabulary}/{scale})
                </h4>
                <p className="text-gray-600 mt-1">
                  {scores.vocabulary >= scale * 0.8
                    ? "Rich and varied vocabulary used appropriately."
                    : scores.vocabulary >= scale * 0.6
                    ? "Adequate vocabulary for the topic."
                    : "Vocabulary range is limited for this context."}
                </p>
              </div>

              <div className="border-l-4 border-red-400 pl-4 py-2">
                <h4 className="font-bold text-gray-700">
                  Grammar ({scores.grammar}/{scale})
                </h4>
                <p className="text-gray-600 mt-1">
                  {scores.grammar >= scale * 0.8
                    ? "Accurate grammar with good use of complex structures."
                    : scores.grammar >= scale * 0.6
                    ? "Generally accurate grammar with some errors."
                    : "Grammar accuracy needs improvement."}
                </p>
              </div>
            </div>
          </div>

          {/* Close Button */}
          <div className="mt-8 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionDetail;
