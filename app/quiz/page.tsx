"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ConfettiAnimation } from "@/components/confetti-animation"
import { AchievementPopup } from "@/components/achievement-popup"
import { type QuizQuestion, saveQuizResult, getBadgeInfo, getLatestResult } from "@/lib/quiz-data"
import quizData from "@/data/quiz-questions.json"

export default function QuizPage() {
  const router = useRouter()
  const [questions] = useState<QuizQuestion[]>(quizData)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string>("")
  const [showFeedback, setShowFeedback] = useState(false)
  const [score, setScore] = useState(0)
  const [isCorrect, setIsCorrect] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [showAchievement, setShowAchievement] = useState(false)
  const [newBadgeEarned, setNewBadgeEarned] = useState<any>(null)

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  const handleAnswerSelect = (answer: string) => {
    if (showFeedback) return
    setSelectedAnswer(answer)
  }

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return

    const correct = selectedAnswer === currentQuestion.answer
    setIsCorrect(correct)
    setShowFeedback(true)

    if (correct) {
      setScore(score + 1)
      setShowConfetti(true)
    }
  }

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer("")
      setShowFeedback(false)
      setShowConfetti(false)
    } else {
      // Quiz completed
      const finalScore = score + (isCorrect ? 1 : 0)
      const percentage = Math.round((finalScore / questions.length) * 100)
      const badge = getBadgeInfo(percentage)

      const result = {
        score: finalScore,
        totalQuestions: questions.length,
        percentage,
        badge: badge.type,
        completedAt: new Date(),
      }

      const previousResult = getLatestResult()
      const previousBadge = previousResult ? getBadgeInfo(previousResult.percentage) : null

      if (!previousBadge || badge.type !== previousBadge.type) {
        setNewBadgeEarned(badge.type)
        setShowAchievement(true)
      }

      saveQuizResult(result)
      setQuizCompleted(true)
      setShowConfetti(true)
    }
  }

  const handleRetakeQuiz = () => {
    setCurrentQuestionIndex(0)
    setSelectedAnswer("")
    setShowFeedback(false)
    setScore(0)
    setIsCorrect(false)
    setQuizCompleted(false)
    setShowConfetti(false)
    setShowAchievement(false)
    setNewBadgeEarned(null)
  }

  const handleGoToDashboard = () => {
    router.push("/dashboard")
  }

  if (quizCompleted) {
    const finalScore = score
    const percentage = Math.round((finalScore / questions.length) * 100)
    const badge = getBadgeInfo(percentage)

    return (
      <>
        <ConfettiAnimation show={showConfetti} onComplete={() => setShowConfetti(false)} />
        {newBadgeEarned && (
          <AchievementPopup
            show={showAchievement}
            badgeType={newBadgeEarned}
            onClose={() => setShowAchievement(false)}
          />
        )}

        <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl text-center">
            <CardHeader>
              <div className="text-6xl mb-4 animate-bounce">{badge.emoji}</div>
              <CardTitle className="text-3xl mb-2">Quiz Complete!</CardTitle>
              <div className="text-2xl font-bold text-primary mb-2">
                {finalScore}/{questions.length} Correct
              </div>
              <div className="text-lg text-muted-foreground mb-4">{percentage}% Score</div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-primary/10 rounded-lg p-6">
                <div className="text-4xl mb-2">{badge.emoji}</div>
                <h3 className="text-xl font-bold text-primary mb-2">{badge.title}</h3>
                <p className="text-muted-foreground">{badge.description}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={handleRetakeQuiz} variant="outline" size="lg">
                  Retake Quiz
                </Button>
                <Button onClick={handleGoToDashboard} size="lg">
                  View Dashboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </>
    )
  }

  return (
    <>
      <ConfettiAnimation show={showConfetti && !quizCompleted} onComplete={() => setShowConfetti(false)} />

      <div className="min-h-screen bg-gradient-to-br from-background to-muted p-4">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Disaster Preparedness Quiz</h1>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
              <span className="text-sm text-muted-foreground">
                Score: {score}/{currentQuestionIndex + (showFeedback && isCorrect ? 1 : 0)}
              </span>
            </div>
            <Progress value={progress} className="w-full h-2" />
          </div>

          {/* Question Card */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-xl text-balance">{currentQuestion.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(option)}
                    disabled={showFeedback}
                    className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                      selectedAnswer === option
                        ? showFeedback
                          ? option === currentQuestion.answer
                            ? "border-primary bg-primary/10 text-primary animate-pulse"
                            : "border-destructive bg-destructive/10 text-destructive animate-shake"
                          : "border-primary bg-primary/5"
                        : showFeedback && option === currentQuestion.answer
                          ? "border-primary bg-primary/10 text-primary animate-pulse"
                          : "border-border bg-card hover:border-primary/50 hover:bg-primary/5 hover:scale-[1.02] transform"
                    } ${showFeedback ? "cursor-default" : "cursor-pointer"}`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showFeedback && option === currentQuestion.answer && (
                        <span className="text-primary text-xl animate-bounce">✓</span>
                      )}
                      {showFeedback && selectedAnswer === option && option !== currentQuestion.answer && (
                        <span className="text-destructive text-xl animate-pulse">✗</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Feedback Card */}
          {showFeedback && (
            <Card className={`mb-6 animate-fade-in ${isCorrect ? "border-primary" : "border-destructive"}`}>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className={`text-4xl mb-2 ${isCorrect ? "animate-bounce" : "animate-pulse"}`}>
                    {isCorrect ? "🎉" : "⚠️"}
                  </div>
                  <p className={`text-lg ${isCorrect ? "text-primary" : "text-destructive"}`}>
                    {isCorrect ? currentQuestion.correctMsg : currentQuestion.wrongMsg}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="text-center">
            {!showFeedback ? (
              <Button
                onClick={handleSubmitAnswer}
                disabled={!selectedAnswer}
                size="lg"
                className="px-8 hover:scale-105 transform transition-all"
              >
                Submit Answer
              </Button>
            ) : (
              <Button onClick={handleNextQuestion} size="lg" className="px-8 hover:scale-105 transform transition-all">
                {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Finish Quiz"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
