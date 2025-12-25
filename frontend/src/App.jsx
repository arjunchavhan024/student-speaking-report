// src/App.jsx (updated to include questions)
import React, { useState } from "react";
import ScoreSummary from "./components/ScoreSummary";
import SkillBars from "./components/SkillBars";
import Feedback from "./components/Feedback";
import Questions from "./components/Questions";
import QuestionDetail from "./components/QuestionDetail";
import RadarChart from "./components/RadarChart";
import { studentData } from "./data/studentData";

function App() {
  const [activeTest, setActiveTest] = useState(studentData.activeTest);
  const [activeQuestion, setActiveQuestion] = useState(null);

  const currentTest = studentData.testScores[activeTest];
  const currentQuestion = studentData.questions.find(
    (q) => q.id === activeQuestion
  );

  // Convert scores to a common 0-9 scale for visualization
  const getNormalizedScore = (score, scale) => {
    if (typeof scale === "string") return 5; // Default for CEFR
    return (score / scale) * 9;
  };

  // Get normalized scores for radar chart
  const getRadarChartScores = () => {
    const test = studentData.testScores[activeTest];
    if (activeTest === "cefr") {
      // Return default scores for CEFR
      return {
        pronunciation: 7,
        fluency: 8,
        vocabulary: 6,
        grammar: 6,
      };
    }

    const scale = test.scale;
    return {
      pronunciation: getNormalizedScore(test.pronunciation, scale),
      fluency: getNormalizedScore(test.fluency, scale),
      vocabulary: getNormalizedScore(test.vocabulary, scale),
      grammar: getNormalizedScore(test.grammar, scale),
    };
  };

  const handleTestChange = (testKey) => {
    setActiveTest(testKey);
  };

  const handleQuestionSelect = (questionId) => {
    setActiveQuestion(questionId);
  };

  const handleQuestionClose = () => {
    setActiveQuestion(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <ScoreSummary
          studentInfo={studentData.studentInfo}
          testScores={studentData.testScores}
          activeTest={activeTest}
          onTestChange={handleTestChange}
        />

        <Questions
          questions={studentData.questions}
          activeTest={activeTest}
          onQuestionSelect={handleQuestionSelect}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div>
            <SkillBars scores={currentTest} testType={activeTest} />
          </div>
          <div>
            <RadarChart scores={getRadarChartScores()} testType={activeTest} />
          </div>
        </div>

        <div className="mb-6">
          <Feedback
            scores={currentTest}
            testType={activeTest}
            scale={currentTest.scale}
            descriptiveFeedback={currentTest.descriptiveFeedback}
          />
        </div>

        <footer className="mt-8 text-center text-gray-500 text-sm">
          <p>© 2024 Speechace Speaking Assessment Report</p>
          <p className="mt-1">
            Click on different test types in "Summary of scores" to see
            different scoring systems
          </p>
        </footer>

        {/* Question Detail Modal */}
        {activeQuestion && (
          <QuestionDetail
            question={currentQuestion}
            activeTest={activeTest}
            onClose={handleQuestionClose}
          />
        )}
      </div>
    </div>
  );
}

export default App;
