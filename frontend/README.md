# Student Speaking Assessment Report

A clean, responsive web application for displaying detailed student speaking assessment reports, similar to the SpeechAce IELTS speaking report page. This functional prototype provides comprehensive visualizations and feedback for speaking skill scores across multiple testing systems.

## 🚀 Features

- 📊 **Multiple Test Systems**: Supports Speechace, CEFR, IELTS, PTE, TOEFL, and TOEIC scoring
- 🎯 **Detailed Score Analysis**: Overall scores with individual skill breakdowns (Pronunciation, Fluency, Vocabulary, Grammar)
- 📈 **Interactive Visualizations**: Radar charts and progress bars for skill comparison
- 💬 **Descriptive Feedback**: Detailed, professional feedback matching official assessment reports
- ❓ **Question Responses**: Individual question analysis with highlighted problem areas
- 📱 **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile
- 🎨 **Clean UI**: Light blue theme with rounded cards and soft shadows
- 🔄 **Dynamic Updates**: All components update when switching between test systems

## 🛠️ Tech Stack

- **React 18** - Frontend library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Styling framework
- **Chart.js** & **react-chartjs-2** - Data visualization
- **In-memory data** - No backend required

## 📁 Project Structure

src/
├── data/
│ └── studentData.js # All assessment data and scores
├── components/
│ ├── ScoreSummary.jsx # Overall score and test selector
│ ├── SkillBars.jsx # Progress bars for each skill
│ ├── Feedback.jsx # Detailed descriptive feedback
│ ├── Questions.jsx # Individual question responses
│ ├── QuestionDetail.jsx # Modal for detailed question analysis
│ ├── RadarChart.jsx # Radar chart visualization
│ └── ErrorBoundary.jsx # Error handling component
├── App.jsx # Main application component
├── main.jsx # Application entry point
└── index.css # Global styles

## 🚦 How to Run the Project

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone or download the project files:

````bash
git clone <repository-url>
cd student-speaking-report



2. Navigate to the project directory:
cd frontend

3. Install dependencies:
```bash
npm install
# or
yarn install

4. Start the development server:
npm run dev
# or
yarn dev

5. Open your browser and navigate to:
http://localhost:5173


##Thank You ! Made By arjunchavhan024
````
