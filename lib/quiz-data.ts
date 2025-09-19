export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  answer: string
  correctMsg: string
  wrongMsg: string
}

export interface QuizResult {
  score: number
  totalQuestions: number
  percentage: number
  badge: BadgeType
  completedAt: Date
}

export type BadgeType = "beginner" | "intermediate" | "expert"

export const getBadgeInfo = (
  percentage: number,
): { type: BadgeType; title: string; emoji: string; description: string } => {
  if (percentage >= 85) {
    return {
      type: "expert",
      title: "Disaster Expert",
      emoji: "🏆",
      description: "Outstanding! You're a disaster preparedness champion!",
    }
  } else if (percentage >= 65) {
    return {
      type: "intermediate",
      title: "Safety Guardian",
      emoji: "🛡️",
      description: "Great job! You know how to stay safe in emergencies!",
    }
  } else {
    return {
      type: "beginner",
      title: "Safety Learner",
      emoji: "🚦",
      description: "Good start! Keep learning to improve your preparedness!",
    }
  }
}

export const saveQuizResult = (result: QuizResult) => {
  const results = getQuizHistory()
  results.push(result)
  localStorage.setItem("quiz-results", JSON.stringify(results))
}

export const getQuizHistory = (): QuizResult[] => {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem("quiz-results")
  return stored ? JSON.parse(stored) : []
}

export const getLatestResult = (): QuizResult | null => {
  const history = getQuizHistory()
  return history.length > 0 ? history[history.length - 1] : null
}
