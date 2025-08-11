"use client"

import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, Circle } from 'lucide-react'
import type { Skill } from "../data/skills"

interface SkillCardProps {
  skill: Skill
  isCompleted: boolean
  onToggle: () => void
}

export function SkillCard({ skill, isCompleted, onToggle }: SkillCardProps) {
  return (
    <Card
      className={`cursor-pointer transition-all duration-300 hover:shadow-md focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 ${
        isCompleted ? "bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800" : "hover:bg-muted/50"
      }`}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onToggle()
        }
      }}
      tabIndex={0}
      role="button"
      aria-pressed={isCompleted}
      aria-label={`${skill.title}: ${isCompleted ? 'completed' : 'not completed'}. Click to toggle.`}
    >
      <CardContent className="p-3 sm:p-4">
        <div className="flex items-start gap-3">
          <div className="mt-1 flex-shrink-0">
            {isCompleted ? (
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" aria-hidden="true" />
            ) : (
              <Circle className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
            )}
          </div>
          <div className="flex-1 space-y-1 sm:space-y-2 min-w-0">
            <h4 className={`font-medium text-sm sm:text-base leading-tight ${isCompleted ? "text-green-700 dark:text-green-300" : ""}`}>
              {skill.title}
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{skill.description}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
