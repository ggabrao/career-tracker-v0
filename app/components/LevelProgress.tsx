"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import type { SkillLevel } from "../data/skills"

interface LevelProgressProps {
  level: SkillLevel
  progress: number
  isActive: boolean
  onClick: () => void
}

const levelColors = {
  starter: "border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/20",
  junior: "border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/20",
  mid: "border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/20",
  senior: "border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-950/20",
}

const levelIcons = {
  starter: "🌱",
  junior: "🚀",
  mid: "⚡",
  senior: "👑",
}

const levelLabels = {
  starter: "Beginner level",
  junior: "Junior level", 
  mid: "Mid level",
  senior: "Senior level",
}

export function LevelProgress({ level, progress, isActive, onClick }: LevelProgressProps) {
  return (
    <Card
      className={`cursor-pointer transition-all duration-300 hover:shadow-md focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 ${
        isActive ? `ring-2 ring-primary ${levelColors[level]}` : levelColors[level]
      }`}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick()
        }
      }}
      tabIndex={0}
      role="button"
      aria-pressed={isActive}
      aria-label={`${levelLabels[level]}: ${Math.round(progress)}% complete. Click to view details.`}
    >
      <CardContent className="p-3 sm:p-4 text-center space-y-2 sm:space-y-3">
        <div className="text-xl sm:text-2xl" role="img" aria-label={levelLabels[level]}>
          {levelIcons[level]}
        </div>
        <div>
          <h3 className="font-medium capitalize text-sm sm:text-base text-foreground">{level}</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">{Math.round(progress)}% complete</p>
        </div>
        <Progress 
          value={progress} 
          className="h-2" 
          aria-label={`${level} level progress: ${Math.round(progress)}%`}
        />
        {progress === 100 && (
          <Badge variant="secondary" className="text-xs">
            <span role="img" aria-label="Checkmark">✓</span> Complete
          </Badge>
        )}
      </CardContent>
    </Card>
  )
}
