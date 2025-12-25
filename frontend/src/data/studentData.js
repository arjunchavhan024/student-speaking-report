// src/data/studentData.js
export const studentData = {
  studentInfo: {
    name: "Jeevan Chopra",
    date: "Oct 14, 2021",
    certificateLink: "#",
  },

  activeTest: "toeic",
  activeQuestion: null,

  // Overall Test Level Scores
  testScores: {
    speechace: {
      scale: 9,
      overall: 7.0,
      pronunciation: 8.3,
      fluency: 9.0,
      vocabulary: 6.2,
      grammar: 6.2,
      descriptiveFeedback: {
        overall:
          "Has reasonably good pronunciation with some accent. Demonstrates generally good fluency and coherence while speaking but may take occasional pauses.",
        pronunciation:
          "Uses a wide range of pronunciation features with minimal accent interference.",
        fluency: "Speaks fluently with rare repetition or self-correction.",
        vocabulary: "Has wide vocabulary and paraphrases successfully.",
        grammar: "Uses mix of simple and complex grammar with minor mistakes.",
      },
    },

    toeic: {
      scale: 200,
      overall: 160,
      pronunciation: 190,
      fluency: 200,
      vocabulary: 120,
      grammar: 120,
      descriptiveFeedback: {
        /* unchanged */
      },
    },

    toefl: {
      scale: 30,
      overall: 23,
      pronunciation: 29,
      fluency: 30,
      vocabulary: 19,
      grammar: 19,
      descriptiveFeedback: {
        /* unchanged */
      },
    },

    pte: {
      scale: 90,
      overall: 66,
      pronunciation: 87,
      fluency: 90,
      vocabulary: 46,
      grammar: 46,
      descriptiveFeedback: {
        /* unchanged */
      },
    },

    ielts: {
      scale: 9,
      overall: 6.5,
      pronunciation: 7.5,
      fluency: 8.0,
      vocabulary: 5.5,
      grammar: 5.5,
      descriptiveFeedback: {
        /* unchanged */
      },
    },

    cefr: {
      scale: "CEFR",
      overall: "B2",
      pronunciation: "C1",
      fluency: "C1",
      vocabulary: "B1",
      grammar: "B1",
      descriptiveFeedback: {
        /* unchanged */
      },
    },
  },

  // Per Question Analysis (NOW PERFECTLY MATCHES YOUR UI)
  questions: [
    {
      id: 1,
      question: "Why did you decide to become a software engineer?",
      response:
        "I got my first computer when I was eight... **A A A programming** ... **A be a software engineer.**",
      metrics: {
        wordsPerMinute: 144,
        badPauses: 4,
      },
      scores: {
        toeic: {
          overall: 170,
          pronunciation: 190,
          fluency: 200,
          vocabulary: 120,
          grammar: 140,
        },
      },
    },

    {
      id: 2,
      question: "What is your favorite programming language and why?",
      response: "My favorite languages are without **🔴** a doubt...",
      metrics: {
        wordsPerMinute: 144,
        badPauses: 4,
      },
      scores: {
        toeic: {
          overall: 170,
          pronunciation: 190,
          fluency: 200,
          vocabulary: 120,
          grammar: 120,
        },
      },
    },

    {
      id: 3,
      question:
        "What is the most challenging software project you have worked on?",
      response:
        "My most challenging project was creating an Arabic language search engine...",
      metrics: {
        wordsPerMinute: 150,
        badPauses: 3,
      },
      scores: {
        toeic: {
          overall: 170,
          pronunciation: 180,
          fluency: 200,
          vocabulary: 140,
          grammar: 120,
        },
      },
    },
  ],
};
