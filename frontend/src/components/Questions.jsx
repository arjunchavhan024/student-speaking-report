// src/components/Questions.jsx (new component for individual questions)
import React from "react";

const Questions = ({ questions, activeTest, onQuestionSelect }) => {
  const formatResponse = (text) => {
    // Highlight problematic areas with red background
    return text
      .replace(
        /\*\*(.*?)\*\*/g,
        '<mark class="bg-red-100 text-red-800 px-1 rounded">$1</mark>'
      )
      .replace(
        /🔴/g,
        '<span class="inline-block w-2 h-2 bg-red-500 rounded-full mr-1"></span>'
      );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">
        Question Responses
      </h2>

      <div className="space-y-8">
        {questions.map((q) => {
          const scores = q.scores[activeTest] || q.scores.toeic;

          return (
            <div
              key={q.id}
              className="border rounded-lg p-6 hover:border-blue-300 transition-colors"
            >
              {/* Question Header */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Question {q.id}: {q.question}
                </h3>

                {/* Question Scores */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {scores.overall}/
                      {activeTest === "toeic"
                        ? 200
                        : activeTest === "toefl"
                        ? 30
                        : activeTest === "pte"
                        ? 90
                        : 9}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {activeTest.toUpperCase()}
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-xl font-bold text-gray-800">
                      {scores.pronunciation}/
                      {activeTest === "toeic"
                        ? 200
                        : activeTest === "toefl"
                        ? 30
                        : activeTest === "pte"
                        ? 90
                        : 9}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      Pronunciation
                    </div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-xl font-bold text-gray-800">
                      {scores.fluency}/
                      {activeTest === "toeic"
                        ? 200
                        : activeTest === "toefl"
                        ? 30
                        : activeTest === "pte"
                        ? 90
                        : 9}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Fluency</div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-xl font-bold text-gray-800">
                      {scores.vocabulary}/
                      {activeTest === "toeic"
                        ? 200
                        : activeTest === "toefl"
                        ? 30
                        : activeTest === "pte"
                        ? 90
                        : 9}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Vocabulary</div>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-xl font-bold text-gray-800">
                      {scores.grammar}/
                      {activeTest === "toeic"
                        ? 200
                        : activeTest === "toefl"
                        ? 30
                        : activeTest === "pte"
                        ? 90
                        : 9}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">Grammar</div>
                  </div>
                </div>
              </div>

              {/* Response Section */}
              <div className="border-t pt-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-gray-800 text-lg">
                    Fluency | Pronunciation
                  </h4>
                  <div className="text-sm text-gray-600">
                    <span className="mr-4">
                      {q.metrics.wordsPerMinute} Words per minute
                    </span>
                    <span>{q.metrics.badPauses} bad pauses</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <div
                    className="text-gray-700 leading-relaxed whitespace-pre-line"
                    dangerouslySetInnerHTML={{
                      __html: formatResponse(q.response),
                    }}
                  />
                </div>

                {/* Action Button */}
                <div className="mt-6">
                  <button
                    onClick={() => onQuestionSelect(q.id)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    View Detailed Analysis
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Questions;
