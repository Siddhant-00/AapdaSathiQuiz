"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getBadgeInfo, type BadgeType } from "@/lib/quiz-data"

interface AchievementPopupProps {
  show: boolean
  badgeType: BadgeType
  onClose: () => void
}

export function AchievementPopup({ show, badgeType, onClose }: AchievementPopupProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (show) {
      setIsVisible(true)
      const timer = setTimeout(() => {
        setIsVisible(false)
        setTimeout(onClose, 300) // Wait for animation to complete
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [show, onClose])

  if (!show) return null

  const badge = getBadgeInfo(badgeType === "expert" ? 90 : badgeType === "intermediate" ? 70 : 50)

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
      <Card
        className={`pointer-events-auto transform transition-all duration-300 ${
          isVisible ? "scale-100 opacity-100" : "scale-75 opacity-0"
        } bg-primary/95 text-primary-foreground border-primary`}
      >
        <CardContent className="p-6 text-center">
          <div className="text-6xl mb-4 animate-bounce">{badge.emoji}</div>
          <h3 className="text-2xl font-bold mb-2">Achievement Unlocked!</h3>
          <h4 className="text-xl mb-2">{badge.title}</h4>
          <p className="text-primary-foreground/80 mb-4">{badge.description}</p>
          <Badge variant="secondary" className="bg-primary-foreground text-primary">
            New Badge Earned!
          </Badge>
        </CardContent>
      </Card>
    </div>
  )
}
