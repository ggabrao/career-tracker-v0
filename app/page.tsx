"use client"

import { useState, useEffect } from "react"
import { Header } from "./components/Header"
import { OverallProgress } from "./components/OverallProgress"
import { AchievementBadges } from "./components/AchievementBadges"
import { SkillsSection } from "./components/SkillsSection"
import { useLocalStorage } from "./hooks/useLocalStorage"
import { getTotalProgress, getAchievements } from "../lib/career-utils"
import type { SkillLevel } from "./data/skills"

export default function CareerTracker() {
  const [mounted, setMounted] = useState(false)
  const [completedSkills, setCompletedSkills] = useLocalStorage<string[]>("completed-skills", [])
  const [currentLevel, setCurrentLevel] = useState<SkillLevel>("starter")

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleSkill = (skillId: string) => {
    setCompletedSkills((prev) => 
      prev.includes(skillId) 
        ? prev.filter((id) => id !== skillId) 
        : [...prev, skillId]
    )
  }

  const resetProgress = () => {
    setCompletedSkills([])
  }

  if (!mounted) return null

  const totalProgress = getTotalProgress(completedSkills)
  const achievements = getAchievements(completedSkills)

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 transition-colors duration-500">
      <div className="container mx-auto px-4 py-6 sm:py-8 max-w-6xl">
        <Header onResetProgress={resetProgress} />
        
        <OverallProgress 
          totalProgress={totalProgress}
          completedSkills={completedSkills}
          currentLevel={currentLevel}
          onLevelChange={setCurrentLevel}
        />
        
        <AchievementBadges achievements={achievements} />
        
        <SkillsSection 
          currentLevel={currentLevel}
          onLevelChange={setCurrentLevel}
          completedSkills={completedSkills}
          onToggleSkill={toggleSkill}
        />
      </div>
    </main>
  )
}
