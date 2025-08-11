import { skillsData, type SkillLevel } from "../app/data/skills"

export function getLevelProgress(level: SkillLevel, completedSkills: string[]): number {
  const levelSkills = [...skillsData[level].hardSkills, ...skillsData[level].softSkills]
  const completedCount = levelSkills.filter((skill) => completedSkills.includes(skill.id)).length
  return (completedCount / levelSkills.length) * 100
}

export function getTotalProgress(completedSkills: string[]): number {
  const allSkills = Object.values(skillsData).flatMap((level) => [...level.hardSkills, ...level.softSkills])
  const completedCount = allSkills.filter((skill) => completedSkills.includes(skill.id)).length
  return (completedCount / allSkills.length) * 100
}

export function getAchievements(completedSkills: string[]) {
  const achievements = []
  const levels: SkillLevel[] = ["starter", "junior", "mid", "senior"]

  // Level completion achievements
  levels.forEach((level) => {
    const progress = getLevelProgress(level, completedSkills)
    if (progress === 100) {
      achievements.push({
        id: `${level}-complete`,
        title: `${level.charAt(0).toUpperCase() + level.slice(1)} Level Complete`,
        description: `Completed all ${level} level skills`,
        icon: "Trophy" as const,
        color:
          level === "senior"
            ? "text-yellow-500"
            : level === "mid"
              ? "text-purple-500"
              : level === "junior"
                ? "text-blue-500"
                : "text-green-500",
      })
    }
  })

  // Progress milestone achievements
  const totalProgress = getTotalProgress(completedSkills)
  if (totalProgress >= 25)
    achievements.push({
      id: "quarter",
      title: "Getting Started",
      description: "25% progress achieved",
      icon: "Star" as const,
      color: "text-green-500",
    })
  if (totalProgress >= 50)
    achievements.push({
      id: "half",
      title: "Halfway There",
      description: "50% progress achieved",
      icon: "Target" as const,
      color: "text-blue-500",
    })
  if (totalProgress >= 75)
    achievements.push({
      id: "almost",
      title: "Almost There",
      description: "75% progress achieved",
      icon: "Zap" as const,
      color: "text-purple-500",
    })
  if (totalProgress === 100)
    achievements.push({
      id: "master",
      title: "React Master",
      description: "100% progress achieved",
      icon: "Trophy" as const,
      color: "text-yellow-500",
    })

  return achievements
}
