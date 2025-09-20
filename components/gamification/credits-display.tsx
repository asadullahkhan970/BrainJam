"use client"

import { motion } from "framer-motion"
import { Trophy, TrendingUp } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface CreditsDisplayProps {
  credits: number
  showAnimation?: boolean
  size?: "sm" | "md" | "lg"
}

export function CreditsDisplay({ credits, showAnimation = false, size = "md" }: CreditsDisplayProps) {
  const sizeClasses = {
    sm: "text-sm px-2 py-1",
    md: "text-base px-3 py-1",
    lg: "text-lg px-4 py-2",
  }

  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  }

  return (
    <motion.div
      initial={showAnimation ? { scale: 0.8, opacity: 0 } : false}
      animate={showAnimation ? { scale: 1, opacity: 1 } : false}
      transition={{ duration: 0.3, type: "spring" }}
    >
      <Badge className={`bg-accent/10 text-accent border-accent/20 ${sizeClasses[size]} flex items-center gap-2`}>
        <Trophy className={iconSizes[size]} />
        <span className="font-medium">{credits.toLocaleString()} Credits</span>
        {showAnimation && <TrendingUp className={`${iconSizes[size]} animate-pulse`} />}
      </Badge>
    </motion.div>
  )
}
