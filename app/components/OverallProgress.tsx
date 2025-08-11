"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Trophy } from 'lucide-react'
import { LevelProgress } from "./LevelProgress"
import { getLevelProgress } from "../../lib/career-utils"
import type { SkillLevel } from "../data/skills"

interface OverallProgressProps {
  totalProgress: number
  completedSkills: string[]
  currentLevel: SkillLevel
  onLevelChange: (level: SkillLevel) => void
}

export function OverallProgress({ 
  totalProgress, 
  completedSkills, 
  currentLevel, 
  onLevelChange 
}: OverallProgressProps) {
  return (
    <Card className="mb-6 sm:mb-8 border-2 border-primary/20 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
          <Trophy className="h-5 w-5 text-primary" aria-hidden="true" />
          Overall Progress
        </CardTitle>
        <CardDescription className="text-sm sm:text-base">
          Your journey across all skill levels
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between text-sm sm:text-base">
            <span>Total Progress</span>
            <span className="font-medium">{Math.round(totalProgress)}%</span>
          </div>
          <Progress 
            value={totalProgress} 
            className="h-3" 
            aria-label={`Overall progress: ${Math.round(totalProgress)}%`}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6">
            {(["starter", "junior", "mid", "senior"] as SkillLevel[]).map((level) => (
              <LevelProgress
                key={level}
                level={level}
                progress={getLevelProgress(level, completedSkills)}
                isActive={currentLevel === level}
                onClick={() => onLevelChange(level)}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
