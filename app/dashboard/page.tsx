"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { ProgressTracker } from "@/components/progress-tracker"
import { Leaderboard } from "@/components/leaderboard"
import { type QuizResult, getQuizHistory, getLatestResult, getBadgeInfo } from "@/lib/quiz-data"

export default function DashboardPage() {
  const [quizHistory, setQuizHistory] = useState<QuizResult[]>([])
  const [latestResult, setLatestResult] = useState<QuizResult | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const history = getQuizHistory()
    const latest = getLatestResult()
    setQuizHistory(history)
    setLatestResult(latest)
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-spin">📊</div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!latestResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl text-center">
          <CardHeader>
            <div className="text-6xl mb-4 animate-bounce">🎯</div>
            <CardTitle className="text-2xl mb-2">Welcome to Your Dashboard!</CardTitle>
            <CardDescription>
              Take your first quiz to start tracking your disaster preparedness progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/quiz">
              <Button size="lg" className="px-8 hover:scale-105 transform transition-all">
                Take Your First Quiz
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const latestBadge = getBadgeInfo(latestResult.percentage)
  const averageScore =
    quizHistory.length > 0
      ? Math.round(quizHistory.reduce((sum, result) => sum + result.percentage, 0) / quizHistory.length)
      : 0

  const uniqueBadges = Array.from(new Set(quizHistory.map((result) => result.badge)))
  const totalQuizzesTaken = quizHistory.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-2">Your Dashboard</h1>
          <p className="text-muted-foreground">Track your disaster preparedness learning journey</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="hover:scale-105 transform transition-all">
            <CardHeader className="pb-2">
              <CardDescription>Latest Score</CardDescription>
              <CardTitle className="text-3xl text-primary">{latestResult.percentage}%</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {latestResult.score}/{latestResult.totalQuestions} correct
              </p>
            </CardContent>
          </Card>

          <Card className="hover:scale-105 transform transition-all">
            <CardHeader className="pb-2">
              <CardDescription>Average Score</CardDescription>
              <CardTitle className="text-3xl text-secondary">{averageScore}%</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Across all attempts</p>
            </CardContent>
          </Card>

          <Card className="hover:scale-105 transform transition-all">
            <CardHeader className="pb-2">
              <CardDescription>Quizzes Taken</CardDescription>
              <CardTitle className="text-3xl text-accent">{totalQuizzesTaken}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Total attempts</p>
            </CardContent>
          </Card>

          <Card className="hover:scale-105 transform transition-all">
            <CardHeader className="pb-2">
              <CardDescription>Badges Earned</CardDescription>
              <CardTitle className="text-3xl text-chart-3">{uniqueBadges.length}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Unique achievements</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Current Badge */}
          <Card className="hover:scale-[1.02] transform transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>🏆</span>
                Current Badge
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center bg-primary/10 rounded-lg p-6">
                <div className="text-6xl mb-4 animate-bounce">{latestBadge.emoji}</div>
                <h3 className="text-2xl font-bold text-primary mb-2">{latestBadge.title}</h3>
                <p className="text-muted-foreground mb-4">{latestBadge.description}</p>
                <Badge variant="secondary" className="text-sm">
                  {latestResult.percentage}% Score
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="hover:scale-[1.02] transform transition-all">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>📈</span>
                Quick Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Overall Progress</span>
                    <span>{latestResult.percentage}%</span>
                  </div>
                  <Progress value={latestResult.percentage} className="h-3" />
                </div>

                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-muted rounded-lg p-3 hover:bg-primary/10 transition-colors">
                    <div className="text-2xl font-bold text-primary">{latestResult.score}</div>
                    <div className="text-xs text-muted-foreground">Correct</div>
                  </div>
                  <div className="bg-muted rounded-lg p-3 hover:bg-destructive/10 transition-colors">
                    <div className="text-2xl font-bold text-destructive">
                      {latestResult.totalQuestions - latestResult.score}
                    </div>
                    <div className="text-xs text-muted-foreground">Incorrect</div>
                  </div>
                  <div className="bg-muted rounded-lg p-3 hover:bg-accent/10 transition-colors">
                    <div className="text-2xl font-bold text-accent">{latestResult.totalQuestions}</div>
                    <div className="text-xs text-muted-foreground">Total</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Tracking */}
        <div className="mb-8">
          <ProgressTracker />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* All Badges */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>🎖️</span>
                Badge Collection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4">
                {["expert", "intermediate", "beginner"].map((badgeType) => {
                  const badge = getBadgeInfo(badgeType === "expert" ? 90 : badgeType === "intermediate" ? 70 : 50)
                  const earned = uniqueBadges.includes(badgeType as any)

                  return (
                    <div
                      key={badgeType}
                      className={`flex items-center gap-4 p-4 rounded-lg border-2 transition-all hover:scale-[1.02] transform ${
                        earned ? "border-primary bg-primary/5" : "border-border bg-muted/50 opacity-50"
                      }`}
                    >
                      <div className={`text-3xl ${earned ? "animate-pulse" : ""}`}>{badge.emoji}</div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{badge.title}</h4>
                        <p className="text-sm text-muted-foreground">{badge.description}</p>
                      </div>
                      {earned ? <Badge variant="default">Earned</Badge> : <Badge variant="outline">Locked</Badge>}
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <Leaderboard />
        </div>

        {/* Quiz History */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>📚</span>
              Recent Attempts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {quizHistory
                .slice(-5)
                .reverse()
                .map((result, index) => {
                  const badge = getBadgeInfo(result.percentage)
                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-primary/5 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{badge.emoji}</div>
                        <div>
                          <div className="font-medium">{result.percentage}% Score</div>
                          <div className="text-sm text-muted-foreground">
                            {result.score}/{result.totalQuestions} correct
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline">{badge.title}</Badge>
                    </div>
                  )
                })}
              {quizHistory.length === 0 && (
                <p className="text-center text-muted-foreground py-4">No quiz attempts yet</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="mt-8 text-center space-x-4">
          <Link href="/quiz">
            <Button size="lg" className="px-8 hover:scale-105 transform transition-all">
              Take Quiz Again
            </Button>
          </Link>
          <Link href="/">
            <Button
              variant="outline"
              size="lg"
              className="px-8 bg-transparent hover:scale-105 transform transition-all"
            >
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
