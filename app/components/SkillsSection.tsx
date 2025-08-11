"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Target, Star } from 'lucide-react'
import { SkillCard } from "./SkillCard"
import { skillsData, type SkillLevel } from "../data/skills"
import { getLevelProgress } from "../../lib/career-utils"

interface SkillsSectionProps {
  currentLevel: SkillLevel
  onLevelChange: (level: SkillLevel) => void
  completedSkills: string[]
  onToggleSkill: (skillId: string) => void
}

export function SkillsSection({ 
  currentLevel, 
  onLevelChange, 
  completedSkills, 
  onToggleSkill 
}: SkillsSectionProps) {
  return (
    <Tabs
      value={currentLevel}
      onValueChange={(value) => onLevelChange(value as SkillLevel)}
      className="space-y-4 sm:space-y-6"
    >
      <TabsList className="grid w-full grid-cols-4 h-10 sm:h-12" role="tablist">
        <TabsTrigger value="starter" className="text-xs sm:text-sm" role="tab">
          Starter
        </TabsTrigger>
        <TabsTrigger value="junior" className="text-xs sm:text-sm" role="tab">
          Junior
        </TabsTrigger>
        <TabsTrigger value="mid" className="text-xs sm:text-sm" role="tab">
          Mid
        </TabsTrigger>
        <TabsTrigger value="senior" className="text-xs sm:text-sm" role="tab">
          Senior
        </TabsTrigger>
      </TabsList>

      {(["starter", "junior", "mid", "senior"] as SkillLevel[]).map((level) => (
        <TabsContent key={level} value={level} className="space-y-4 sm:space-y-6" role="tabpanel">
          <div className="text-center space-y-2 mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold capitalize">{level} Developer</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base px-4">
              {skillsData[level].description}
            </p>
            <div className="flex justify-center">
              <Badge variant="secondary" className="text-sm sm:text-lg px-3 sm:px-4 py-1 sm:py-2">
                {Math.round(getLevelProgress(level, completedSkills))}% Complete
              </Badge>
            </div>
          </div>

          <div className="grid gap-6 lg:gap-8">
            {/* Technical Skills */}
            <Card className="border-2 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                  <Target className="h-5 w-5" />
                  Technical Skills
                </CardTitle>
                <CardDescription>Core technical competencies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                {skillsData[level].hardSkills.map((skill) => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    isCompleted={completedSkills.includes(skill.id)}
                    onToggle={() => onToggleSkill(skill.id)}
                  />
                ))}
              </CardContent>
            </Card>

            {/* Soft Skills */}
            <Card className="border-2 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-600 dark:text-green-400">
                  <Star className="h-5 w-5" />
                  Soft Skills
                </CardTitle>
                <CardDescription>Professional and interpersonal skills</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                {skillsData[level].softSkills.map((skill) => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    isCompleted={completedSkills.includes(skill.id)}
                    onToggle={() => onToggleSkill(skill.id)}
                  />
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
