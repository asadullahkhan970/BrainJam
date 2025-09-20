"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Crown, Medal, Star, TrendingUp, Users, Brain, Zap, ArrowLeft } from "lucide-react"
import Link from "next/link"

// Mock leaderboard data
const weeklyLeaders = [
  {
    rank: 1,
    name: "Sarah Chen",
    avatar: "/placeholder.svg",
    level: 15,
    credits: 2850,
    weeklyGain: 450,
    badge: "Innovation Master",
  },
  {
    rank: 2,
    name: "Alex Rivera",
    avatar: "/placeholder.svg",
    level: 13,
    credits: 2340,
    weeklyGain: 380,
    badge: "Creative Catalyst",
  },
  {
    rank: 3,
    name: "Emma Thompson",
    avatar: "/placeholder.svg",
    level: 14,
    credits: 2180,
    weeklyGain: 320,
    badge: "Collaboration Expert",
  },
  {
    rank: 4,
    name: "David Kim",
    avatar: "/placeholder.svg",
    level: 12,
    credits: 1950,
    weeklyGain: 290,
    badge: "Idea Generator",
  },
  {
    rank: 5,
    name: "Lisa Park",
    avatar: "/placeholder.svg",
    level: 11,
    credits: 1820,
    weeklyGain: 275,
    badge: "Session Host",
  },
]

const allTimeLeaders = [
  {
    rank: 1,
    name: "Michael Johnson",
    avatar: "/placeholder.svg",
    level: 18,
    credits: 5240,
    totalContributions: 892,
    badge: "Legend",
  },
  {
    rank: 2,
    name: "Sarah Chen",
    avatar: "/placeholder.svg",
    level: 15,
    credits: 4850,
    totalContributions: 756,
    badge: "Innovation Master",
  },
  {
    rank: 3,
    name: "Jennifer Wu",
    avatar: "/placeholder.svg",
    level: 16,
    credits: 4320,
    totalContributions: 689,
    badge: "Creative Genius",
  },
]

const categories = [
  {
    title: "Most Ideas Shared",
    leaders: [
      { name: "Alex Rivera", count: 156, avatar: "/placeholder.svg" },
      { name: "Emma Thompson", count: 142, avatar: "/placeholder.svg" },
      { name: "David Kim", count: 128, avatar: "/placeholder.svg" },
    ],
  },
  {
    title: "Most Sessions Hosted",
    leaders: [
      { name: "Sarah Chen", count: 24, avatar: "/placeholder.svg" },
      { name: "Lisa Park", count: 19, avatar: "/placeholder.svg" },
      { name: "Michael Johnson", count: 17, avatar: "/placeholder.svg" },
    ],
  },
  {
    title: "Most Collaborations",
    leaders: [
      { name: "Jennifer Wu", count: 89, avatar: "/placeholder.svg" },
      { name: "David Kim", count: 76, avatar: "/placeholder.svg" },
      { name: "Emma Thompson", count: 71, avatar: "/placeholder.svg" },
    ],
  },
]

export default function LeaderboardPage() {
  const [selectedTab, setSelectedTab] = useState("weekly")

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Medal className="h-6 w-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
    }
  }

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-500 to-yellow-600 text-white"
      case 2:
        return "bg-gradient-to-r from-gray-400 to-gray-500 text-white"
      case 3:
        return "bg-gradient-to-r from-amber-600 to-amber-700 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">Leaderboard</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold mb-4">Top Collaborators</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Celebrate the most active and creative members of our Brain Jam community
          </p>
        </motion.div>

        {/* Leaderboard Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-8">
              <TabsTrigger value="weekly">This Week</TabsTrigger>
              <TabsTrigger value="alltime">All Time</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
            </TabsList>

            <TabsContent value="weekly" className="space-y-6">
              {/* Top 3 Podium */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {weeklyLeaders.slice(0, 3).map((leader, index) => (
                  <motion.div
                    key={leader.rank}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                    className={`${index === 0 ? "md:order-2" : index === 1 ? "md:order-1" : "md:order-3"}`}
                  >
                    <Card className={`text-center ${leader.rank === 1 ? "ring-2 ring-yellow-500" : ""}`}>
                      <CardContent className="p-6">
                        <div className="mb-4">{getRankIcon(leader.rank)}</div>
                        <Avatar className="h-16 w-16 mx-auto mb-4">
                          <AvatarImage src={leader.avatar || "/placeholder.svg"} alt={leader.name} />
                          <AvatarFallback>
                            {leader.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <h3 className="font-bold text-lg mb-1">{leader.name}</h3>
                        <Badge className={getRankBadge(leader.rank)} variant="outline">
                          {leader.badge}
                        </Badge>
                        <div className="mt-4 space-y-2">
                          <div className="flex items-center justify-center gap-2">
                            <Trophy className="h-4 w-4 text-accent" />
                            <span className="font-semibold">{leader.credits} Credits</span>
                          </div>
                          <div className="flex items-center justify-center gap-2 text-sm text-green-600">
                            <TrendingUp className="h-3 w-3" />
                            <span>+{leader.weeklyGain} this week</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Rest of the leaderboard */}
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Rankings</CardTitle>
                  <CardDescription>Top performers this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {weeklyLeaders.slice(3).map((leader, index) => (
                      <motion.div
                        key={leader.rank}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                        className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg"
                      >
                        <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-full">
                          <span className="font-bold text-sm">#{leader.rank}</span>
                        </div>
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={leader.avatar || "/placeholder.svg"} alt={leader.name} />
                          <AvatarFallback>
                            {leader.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="font-semibold">{leader.name}</h4>
                          <p className="text-sm text-muted-foreground">Level {leader.level}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-sm">
                            <Trophy className="h-3 w-3 text-accent" />
                            <span>{leader.credits}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-green-600">
                            <TrendingUp className="h-2 w-2" />
                            <span>+{leader.weeklyGain}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="alltime" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {allTimeLeaders.map((leader, index) => (
                  <motion.div
                    key={leader.rank}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  >
                    <Card className={`text-center ${leader.rank === 1 ? "ring-2 ring-yellow-500" : ""}`}>
                      <CardContent className="p-6">
                        <div className="mb-4">{getRankIcon(leader.rank)}</div>
                        <Avatar className="h-16 w-16 mx-auto mb-4">
                          <AvatarImage src={leader.avatar || "/placeholder.svg"} alt={leader.name} />
                          <AvatarFallback>
                            {leader.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <h3 className="font-bold text-lg mb-1">{leader.name}</h3>
                        <Badge className={getRankBadge(leader.rank)} variant="outline">
                          {leader.badge}
                        </Badge>
                        <div className="mt-4 space-y-2">
                          <div className="flex items-center justify-center gap-2">
                            <Trophy className="h-4 w-4 text-accent" />
                            <span className="font-semibold">{leader.credits} Credits</span>
                          </div>
                          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                            <Star className="h-3 w-3" />
                            <span>{leader.totalContributions} contributions</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="categories" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {categories.map((category, categoryIndex) => (
                  <motion.div
                    key={category.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.1 }}
                  >
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                          {categoryIndex === 0 && <Brain className="h-5 w-5" />}
                          {categoryIndex === 1 && <Users className="h-5 w-5" />}
                          {categoryIndex === 2 && <Zap className="h-5 w-5" />}
                          {category.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {category.leaders.map((leader, index) => (
                            <div key={index} className="flex items-center gap-3">
                              <div className="flex items-center justify-center w-6 h-6 bg-muted rounded-full text-xs font-bold">
                                {index + 1}
                              </div>
                              <Avatar className="h-8 w-8">
                                <AvatarImage src={leader.avatar || "/placeholder.svg"} alt={leader.name} />
                                <AvatarFallback className="text-xs">
                                  {leader.name
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <p className="font-medium text-sm">{leader.name}</p>
                              </div>
                              <Badge variant="secondary">{leader.count}</Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  )
}
