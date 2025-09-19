"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { getQuizHistory } from "@/lib/quiz-data"

interface ProgressStats {
  totalAttempts: number
  averageScore: number
  bestScore: number
  improvementTrend: number
  streakCount: number
  topicsProgress: {
    earthquakes: number
    floods: number
    fires: number
    general: number
  }
}

export function ProgressTracker() {
  const [stats, setStats] = useState<ProgressStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const calculateStats = () => {
      const history = getQuizHistory()

      if (history.length === 0) {
        setStats(null)
        setIsLoading(false)
        return
      }

      const totalAttempts = history.length
      const averageScore = Math.round(history.reduce((sum, result) => sum + result.percentage, 0) / totalAttempts)
      const bestScore = Math.max(...history.map((result) => result.percentage))

      // Calculate improvement trend (last 3 vs first 3 attempts)
      const recentAttempts = history.slice(-3)
      const earlyAttempts = history.slice(0, 3)
      const recentAvg = recentAttempts.reduce((sum, r) => sum + r.percentage, 0) / recentAttempts.length
      const earlyAvg = earlyAttempts.reduce((sum, r) => sum + r.percentage, 0) / earlyAttempts.length
      const improvementTrend = Math.round(recentAvg - earlyAvg)

      // Calculate current streak of improving scores
      let streakCount = 0
      for (let i = history.length - 1; i > 0; i--) {
        if (history[i].percentage >= history[i - 1].percentage) {
          streakCount++
        } else {
          break
        }
      }

      // Mock topic progress (in a real app, this would be based on question categories)
      const topicsProgress = {
        earthquakes: Math.min(100, averageScore + Math.random() * 20 - 10),
        floods: Math.min(100, averageScore + Math.random() * 20 - 10),
        fires: Math.min(100, averageScore + Math.random() * 20 - 10),
        general: Math.min(100, averageScore + Math.random() * 20 - 10),
      }

      setStats({
        totalAttempts,
        averageScore,
        bestScore,
        improvementTrend,
        streakCount,
        topicsProgress,
      })
      setIsLoading(false)
    }

    calculateStats()
  }, [])

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Loading Progress...</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!stats) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>📊</span>
            Progress Tracking
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">Take a quiz to start tracking your progress!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>📊</span>
            Learning Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{stats.averageScore}%</div>
              <div className="text-sm text-muted-foreground">Average Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary">{stats.bestScore}%</div>
              <div className="text-sm text-muted-foreground">Best Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{stats.totalAttempts}</div>
              <div className="text-sm text-muted-foreground">Total Attempts</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-chart-3">{stats.streakCount}</div>
              <div className="text-sm text-muted-foreground">Improvement Streak</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Topic Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>🎯</span>
            Topic Mastery
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(stats.topicsProgress).map(([topic, progress]) => (
              <div key={topic}>
                <div className="flex justify-between items-center mb-2">
                  <span className="capitalize font-medium">{topic}</span>
                  <Badge variant={progress >= 80 ? "default" : progress >= 60 ? "secondary" : "outline"}>
                    {Math.round(progress)}%
                  </Badge>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Improvement Trend */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span>📈</span>
            Learning Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-lg font-semibold">
                {stats.improvementTrend > 0
                  ? "Improving!"
                  : stats.improvementTrend < 0
                    ? "Keep Practicing"
                    : "Steady Progress"}
              </div>
              <div className="text-sm text-muted-foreground">
                {stats.improvementTrend > 0
                  ? `+${stats.improvementTrend}% improvement in recent attempts`
                  : stats.improvementTrend < 0
                    ? `${stats.improvementTrend}% change in recent attempts`
                    : "Consistent performance across attempts"}
              </div>
            </div>
            <div className="text-3xl">
              {stats.improvementTrend > 0 ? "📈" : stats.improvementTrend < 0 ? "📉" : "➡️"}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
