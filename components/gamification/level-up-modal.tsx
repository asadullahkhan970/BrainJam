"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Trophy, Star, Zap, Gift } from "lucide-react"

interface LevelUpModalProps {
  isOpen: boolean
  onClose: () => void
  newLevel: number
  creditsEarned: number
  unlockedFeatures: string[]
}

export function LevelUpModal({ isOpen, onClose, newLevel, creditsEarned, unlockedFeatures }: LevelUpModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden">
        <div className="bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 p-8 text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="mb-6"
          >
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-12 w-12 text-white" />
              </div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="absolute -top-2 -right-2"
              >
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <Star className="h-4 w-4 text-white" />
                </div>
              </motion.div>
            </div>
          </motion.div>

          <DialogHeader className="text-center mb-6">
            <DialogTitle className="text-3xl font-bold mb-2">Level Up!</DialogTitle>
            <DialogDescription className="text-lg">
              Congratulations! You've reached{" "}
              <Badge className="bg-gradient-to-r from-primary to-secondary text-white text-lg px-3 py-1">
                Level {newLevel}
              </Badge>
            </DialogDescription>
          </DialogHeader>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="space-y-6"
          >
            {/* Credits Earned */}
            <Card className="bg-accent/10 border-accent/20">
              <CardContent className="p-4">
                <div className="flex items-center justify-center gap-2">
                  <Zap className="h-5 w-5 text-accent" />
                  <span className="text-lg font-semibold">+{creditsEarned} Credits Earned!</span>
                </div>
              </CardContent>
            </Card>

            {/* Unlocked Features */}
            {unlockedFeatures.length > 0 && (
              <Card className="bg-secondary/10 border-secondary/20">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Gift className="h-5 w-5 text-secondary" />
                    <span className="font-semibold">New Features Unlocked:</span>
                  </div>
                  <div className="space-y-2">
                    {unlockedFeatures.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-2 h-2 bg-secondary rounded-full" />
                        <span className="text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Button onClick={onClose} className="w-full" size="lg">
              Continue Jamming!
            </Button>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
