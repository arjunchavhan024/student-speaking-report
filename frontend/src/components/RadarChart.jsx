// src/components/RadarChart.jsx (updated)
import React from "react";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js/auto";
import { Radar } from "react-chartjs-2";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

const RadarChart = ({ scores, testType }) => {
  const data = {
    labels: ["Pronunciation", "Fluency", "Vocabulary", "Grammar"],
    datasets: [
      {
        label: "Skill Scores (Normalized to 0-9)",
        data: [
          scores.pronunciation,
          scores.fluency,
          scores.vocabulary,
          scores.grammar,
        ],
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        borderColor: "rgb(59, 130, 246)",
        borderWidth: 2,
        pointBackgroundColor: "rgb(59, 130, 246)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgb(59, 130, 246)",
      },
    ],
  };

  const options = {
    scales: {
      r: {
        angleLines: {
          display: true,
          color: "rgba(0, 0, 0, 0.1)",
        },
        suggestedMin: 0,
        suggestedMax: 9,
        ticks: {
          stepSize: 1,
          color: "rgba(0, 0, 0, 0.5)",
          backdropColor: "transparent",
        },
        pointLabels: {
          color: "#374151",
          font: {
            size: 14,
            weight: "bold",
          },
        },
        grid: {
          color: "rgba(0, 0, 0, 0.1)",
        },
      },
    },
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: (context) => `Score: ${context.raw.toFixed(1)}/9`,
        },
      },
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-6">
        Skill Analysis Radar ({testType ? testType.toUpperCase() : ""})
      </h3>
      <div className="h-80">
        <Radar data={data} options={options} />
      </div>
      <p className="text-sm text-gray-500 text-center mt-4">
        {testType === "cefr"
          ? "CEFR levels converted to numeric scale for visualization"
          : "Scores normalized to 0-9 scale for comparison"}
      </p>
    </div>
  );
};

export default RadarChart;
