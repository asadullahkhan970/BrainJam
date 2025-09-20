"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AchievementToastProps {
  achievement: {
    title: string
    description: string
    rarity: string
    creditsEarned: number
  }
  onClose: () => void
}

export function AchievementToast({ achievement, onClose }: AchievementToastProps) {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "from-gray-500 to-gray-600"
      case "rare":
        return "from-blue-500 to-blue-600"
      case "epic":
        return "from-purple-500 to-purple-600"
      case "legendary":
        return "from-yellow-500 to-yellow-600"
      default:
        return "from-gray-500 to-gray-600"
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -100, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -100, scale: 0.8 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="fixed top-4 right-4 z-50 max-w-sm"
    >
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 shadow-lg">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-lg bg-gradient-to-r ${getRarityColor(achievement.rarity)} text-white`}>
              <Trophy className="h-5 w-5" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-sm">Achievement Unlocked!</h4>
                <Badge variant="outline" className="text-xs capitalize">
                  {achievement.rarity}
                </Badge>
              </div>

              <h3 className="font-bold mb-1">{achievement.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>

              <div className="flex items-center gap-1 text-sm text-accent">
                <Trophy className="h-3 w-3" />
                <span>+{achievement.creditsEarned} credits</span>
              </div>
            </div>

            <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
