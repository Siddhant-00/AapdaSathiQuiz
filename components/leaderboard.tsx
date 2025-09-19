"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

// Mock leaderboard data for demo purposes
const mockLeaderboard = [
  { name: "Alex Chen", score: 95, badge: "expert", avatar: "AC" },
  { name: "Sarah Johnson", score: 92, badge: "expert", avatar: "SJ" },
  { name: "Mike Rodriguez", score: 88, badge: "expert", avatar: "MR" },
  { name: "Emma Wilson", score: 85, badge: "intermediate", avatar: "EW" },
  { name: "David Kim", score: 82, badge: "intermediate", avatar: "DK" },
  { name: "Lisa Zhang", score: 78, badge: "intermediate", avatar: "LZ" },
  { name: "Tom Brown", score: 75, badge: "intermediate", avatar: "TB" },
  { name: "Anna Davis", score: 72, badge: "intermediate", avatar: "AD" },
]

export function Leaderboard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span>🏆</span>
          Top Performers
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {mockLeaderboard.map((user, index) => (
            <div
              key={user.name}
              className={`flex items-center gap-4 p-3 rounded-lg ${
                index < 3 ? "bg-primary/10 border border-primary/20" : "bg-muted"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    index === 0
                      ? "bg-yellow-500 text-yellow-900"
                      : index === 1
                        ? "bg-gray-400 text-gray-900"
                        : index === 2
                          ? "bg-amber-600 text-amber-900"
                          : "bg-muted-foreground text-muted"
                  }`}
                >
                  {index + 1}
                </div>
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="text-xs">{user.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{user.name}</div>
                  <div className="text-sm text-muted-foreground">{user.score}% average</div>
                </div>
              </div>
              <div className="ml-auto">
                <Badge variant={user.badge === "expert" ? "default" : "secondary"}>
                  {user.badge === "expert" ? "🏆 Expert" : "🛡️ Guardian"}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
