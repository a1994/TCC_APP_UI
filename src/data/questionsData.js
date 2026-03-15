// Revoral Quit Test™ - Question Data Structure
// Total possible score: 0-36 points

export const questionsData = {
  // SECTION 2: Your Tobacco Story (5 questions, 0-12 points)
  section2: {
    title: "Your Tobacco Story",
    description: "Let's understand your tobacco usage patterns and how they impact your daily life.",
    questions: [
      {
        id: "s2_q1",
        question: "Which tobacco product do you primarily use?",
        type: "multiple",
        options: [
          { label: "Cigarettes", value: "cigarettes", points: 2 },
          { label: "Gutka / Pan Masala", value: "gutka", points: 2 },
          { label: "Hookah / Vape", value: "hookah", points: 1 },
          { label: "Bidi", value: "bidi", points: 2 },
          { label: "Chewing Tobacco / Khaini", value: "chewing", points: 2 },
          { label: "Other", value: "other", points: 1 }
        ]
      },
      {
        id: "s2_q2",
        question: "How long have you been using tobacco?",
        type: "single",
        options: [
          { label: "Less than 1 year", value: "less_1", points: 0 },
          { label: "1–3 years", value: "1_3", points: 1 },
          { label: "4–6 years", value: "4_6", points: 2 },
          { label: "More than 6 years", value: "more_6", points: 2 }
        ]
      },
      {
        id: "s2_q3",
        question: "How many times a day do you use tobacco?",
        type: "single",
        options: [
          { label: "1–2 times", value: "1_2", points: 0 },
          { label: "3–5 times", value: "3_5", points: 1 },
          { label: "6–10 times", value: "6_10", points: 2 },
          { label: "More than 10 times", value: "more_10", points: 3 }
        ]
      },
      {
        id: "s2_q4",
        question: "When do you use tobacco for the first time each day?",
        type: "single",
        options: [
          { label: "Within 5 minutes of waking up", value: "within_5", points: 3 },
          { label: "Within 30 minutes", value: "within_30", points: 2 },
          { label: "After 1 hour", value: "after_1", points: 1 },
          { label: "Later in the day", value: "later", points: 0 }
        ]
      },
      {
        id: "s2_q5",
        question: "In which situations do you use tobacco the most?",
        type: "multiple",
        options: [
          { label: "When stressed", value: "stressed", points: 1 },
          { label: "After meals", value: "meals", points: 1 },
          { label: "With friends", value: "friends", points: 1 },
          { label: "When bored", value: "bored", points: 1 },
          { label: "At work", value: "work", points: 1 },
          { label: "All the time", value: "all_time", points: 2 }
        ]
      }
    ]
  },

  // SECTION 3: Your Quit Triggers (6 questions, 0-12 points)
  section3: {
    title: "Your Quit Triggers",
    description: "Understanding what triggers your tobacco use is key to breaking the habit.",
    questions: [
      {
        id: "s3_q1",
        question: "Have you tried to quit before?",
        type: "single",
        options: [
          { label: "Never tried", value: "never", points: 2 },
          { label: "Tried once", value: "once", points: 1 },
          { label: "Tried 2–3 times", value: "2_3", points: 1 },
          { label: "Tried more than 3 times", value: "more_3", points: 2 }
        ]
      },
      {
        id: "s3_q2",
        question: "When you tried to quit, did you experience any of these?",
        type: "multiple",
        options: [
          { label: "Irritability / Anger", value: "irritability", points: 1 },
          { label: "Trouble sleeping", value: "sleep", points: 1 },
          { label: "Strong cravings", value: "cravings", points: 1 },
          { label: "Difficulty concentrating", value: "concentration", points: 1 },
          { label: "None", value: "none", points: 0 }
        ]
      },
      {
        id: "s3_q3",
        question: "How strong are your cravings to use tobacco?",
        type: "single",
        options: [
          { label: "Mild", value: "mild", points: 0 },
          { label: "Moderate", value: "moderate", points: 1 },
          { label: "Strong", value: "strong", points: 2 }
        ]
      },
      {
        id: "s3_q4",
        question: "Do you use tobacco when you're stressed or upset?",
        type: "single",
        options: [
          { label: "Always", value: "always", points: 2 },
          { label: "Sometimes", value: "sometimes", points: 1 },
          { label: "Rarely", value: "rarely", points: 0 }
        ]
      },
      {
        id: "s3_q5",
        question: "Do you feel you need tobacco in social situations?",
        type: "single",
        options: [
          { label: "Yes, always", value: "yes_always", points: 2 },
          { label: "Sometimes", value: "sometimes", points: 1 },
          { label: "No", value: "no", points: 0 }
        ]
      },
      {
        id: "s3_q6",
        question: "How confident are you that you can quit?",
        type: "single",
        options: [
          { label: "Very confident", value: "very", points: 0 },
          { label: "Somewhat confident", value: "somewhat", points: 1 },
          { label: "Not confident", value: "not", points: 2 }
        ]
      }
    ]
  },

  // SECTION 4: Health Check (2 questions, 0-6 points)
  section4: {
    title: "Health Check",
    description: "Let's assess the current impact of tobacco on your physical health.",
    questions: [
      {
        id: "s4_q1",
        question: "Are you experiencing any of these health issues?",
        type: "multiple",
        options: [
          { label: "Persistent cough", value: "cough", points: 1 },
          { label: "Breathing difficulty", value: "breathing", points: 1 },
          { label: "Mouth sores / Pain", value: "mouth_sores", points: 1 },
          { label: "Chest pain / Discomfort", value: "chest_pain", points: 1 },
          { label: "Frequent infections", value: "infections", points: 1 },
          { label: "None", value: "none", points: 0 }
        ]
      },
      {
        id: "s4_q2",
        question: "How is your sleep and appetite?",
        type: "single",
        options: [
          { label: "Normal", value: "normal", points: 0 },
          { label: "Slightly affected", value: "slightly", points: 1 },
          { label: "Significantly affected", value: "significantly", points: 3 }
        ]
      }
    ]
  },

  // SECTION 5: Ready to Quit? (5 questions, 0-10 points)
  section5: {
    title: "Ready to Quit?",
    description: "Your mindset and readiness are crucial factors in your quit journey.",
    questions: [
      {
        id: "s5_q1",
        question: "How motivated are you to quit right now?",
        type: "single",
        options: [
          { label: "Very motivated", value: "very", points: 0 },
          { label: "Somewhat motivated", value: "somewhat", points: 1 },
          { label: "Not sure", value: "not_sure", points: 2 }
        ]
      },
      {
        id: "s5_q2",
        question: "Do you have support from family or friends?",
        type: "single",
        options: [
          { label: "Yes, strong support", value: "yes_strong", points: 0 },
          { label: "Some support", value: "some", points: 1 },
          { label: "No support", value: "no", points: 2 }
        ]
      },
      {
        id: "s5_q3",
        question: "What's your biggest barrier to quitting?",
        type: "single",
        options: [
          { label: "Fear of withdrawal", value: "withdrawal", points: 2 },
          { label: "Social pressure", value: "social", points: 1 },
          { label: "Stress management", value: "stress", points: 2 },
          { label: "Don't know how to start", value: "dont_know", points: 1 }
        ]
      },
      {
        id: "s5_q4",
        question: "Are you willing to set a quit date within the next 30 days?",
        type: "single",
        options: [
          { label: "Yes, within 7 days", value: "7_days", points: 0 },
          { label: "Within 30 days", value: "30_days", points: 1 },
          { label: "Not sure", value: "not_sure", points: 2 }
        ]
      },
      {
        id: "s5_q5",
        question: "Would you commit to a structured quit program?",
        type: "single",
        options: [
          { label: "Yes, definitely", value: "yes", points: 0 },
          { label: "Maybe", value: "maybe", points: 1 },
          { label: "Not sure", value: "not_sure", points: 2 }
        ]
      }
    ]
  }
}

// Scoring interpretation
export const scoreInterpretation = {
  mild: {
    range: [0, 8],
    level: "Mild Dependence",
    color: "#4CAF50",
    description: "Low use, minimal withdrawal risk, early-stage habit.",
    recommendation: "1-Month Quit Program",
    details: "You're in a great position to quit! With low dependency and minimal withdrawal risk, a structured 1-month program will help you break the habit before it becomes deeply ingrained."
  },
  moderate: {
    range: [9, 20],
    level: "Moderate Dependence",
    color: "#FF9800",
    description: "Habit-driven use with emotional or social triggers and early health signs.",
    recommendation: "2-3 Month Quit Program",
    details: "Your tobacco use has developed into a moderate habit with emotional and social triggers. A comprehensive 2-3 month program will address both physical dependence and behavioral patterns."
  },
  severe: {
    range: [21, 36],
    level: "Severe Dependence",
    color: "#F44336",
    description: "High frequency, strong dependency, multiple health or behavioral concerns.",
    recommendation: "Compulsory 3-Month Structured Program",
    details: "You show signs of strong physical, emotional, and habitual dependence. A long-term, structured approach is essential to break the cycle, reduce health risks, and avoid relapse."
  }
}

// Helper function to calculate total score
export const calculateScore = (answers) => {
  let total = 0
  Object.values(answers).forEach(answer => {
    if (Array.isArray(answer)) {
      // Multiple choice - sum all selected points
      answer.forEach(selectedValue => {
        total += selectedValue.points || 0
      })
    } else if (answer && answer.points !== undefined) {
      // Single choice
      total += answer.points
    }
  })
  return total
}

// Helper function to get score interpretation
export const getScoreInterpretation = (score) => {
  if (score <= scoreInterpretation.mild.range[1]) {
    return scoreInterpretation.mild
  } else if (score <= scoreInterpretation.moderate.range[1]) {
    return scoreInterpretation.moderate
  } else {
    return scoreInterpretation.severe
  }
}
