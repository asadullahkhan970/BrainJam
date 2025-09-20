"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Heart, ArrowUp } from "lucide-react"

interface UpvoteButtonProps {
  initialCount: number
  initialIsUpvoted?: boolean
  variant?: "heart" | "arrow"
  size?: "sm" | "md" | "lg"
  onUpvote?: (isUpvoted: boolean, newCount: number) => void
}

export function UpvoteButton({
  initialCount,
  initialIsUpvoted = false,
  variant = "heart",
  size = "md",
  onUpvote,
}: UpvoteButtonProps) {
  const [count, setCount] = useState(initialCount)
  const [isUpvoted, setIsUpvoted] = useState(initialIsUpvoted)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleUpvote = () => {
    const newIsUpvoted = !isUpvoted
    const newCount = newIsUpvoted ? count + 1 : count - 1

    setIsUpvoted(newIsUpvoted)
    setCount(newCount)
    setIsAnimating(true)

    // Reset animation after a short delay
    setTimeout(() => setIsAnimating(false), 300)

    onUpvote?.(newIsUpvoted, newCount)
  }

  const getIcon = () => {
    if (variant === "heart") {
      return <Heart className={`h-4 w-4 mr-1 ${isUpvoted ? "fill-current" : ""}`} />
    }
    return <ArrowUp className="h-4 w-4 mr-1" />
  }

  const getButtonSize = () => {
    switch (size) {
      case "sm":
        return "text-xs px-2 py-1"
      case "lg":
        return "text-base px-4 py-2"
      default:
        return "text-sm px-3 py-1"
    }
  }

  const getColor = () => {
    if (variant === "heart") {
      return isUpvoted ? "text-red-500 hover:text-red-600" : "text-muted-foreground hover:text-red-500"
    }
    return isUpvoted ? "text-primary hover:text-primary/80" : "text-muted-foreground hover:text-primary"
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleUpvote}
      className={`${getButtonSize()} ${getColor()} transition-colors duration-200`}
    >
      <motion.div
        animate={isAnimating ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.3 }}
        className="flex items-center"
      >
        {getIcon()}
        <motion.span animate={isAnimating ? { scale: [1, 1.1, 1] } : {}} transition={{ duration: 0.3 }}>
          {count}
        </motion.span>
      </motion.div>
    </Button>
  )
}
