"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Star, Target, Zap } from 'lucide-react'
import type { Achievement } from "../../lib/types"

interface AchievementBadgesProps {
  achievements: Achievement[]
}

const iconMap = {
  Trophy,
  Star,
  Target,
  Zap,
}

export function AchievementBadges({ achievements }: AchievementBadgesProps) {
  if (achievements.length === 0) return null

  return (
    <Card className="mb-6 sm:mb-8 border-2 border-yellow-200 dark:border-yellow-800 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-yellow-700 dark:text-yellow-300 text-lg sm:text-xl">
          <span role="img" aria-label="Trophy">🏆</span>
          Achievements Unlocked
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div 
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4"
          role="list"
          aria-label="Achievement badges"
        >
          {achievements.map((achievement) => {
            const Icon = iconMap[achievement.icon]
            return (
              <div
                key={achievement.id}
                className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border shadow-sm animate-in slide-in-from-bottom-2 duration-500"
                role="listitem"
              >
                <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${achievement.color} flex-shrink-0`} aria-hidden="true" />
                <div className="min-w-0">
                  <h4 className="font-medium text-sm sm:text-base leading-tight">{achievement.title}</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{achievement.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
