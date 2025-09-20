"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Trophy,
  Star,
  Zap,
  Target,
  Award,
  TrendingUp,
  Calendar,
  Users,
  Brain,
  ArrowLeft,
  Crown,
  Flame,
  Gift,
} from "lucide-react"
import Link from "next/link"

// Mock user data
const userData = {
  name: "John Doe",
  email: "john@example.com",
  avatar: "/placeholder.svg?height=100&width=100",
  level: 12,
  currentXP: 2450,
  nextLevelXP: 3000,
  totalCredits: 1250,
  rank: "Creative Catalyst",
  joinDate: "March 2024",
  stats: {
    jamBoardsCreated: 24,
    ideasShared: 156,
    collaborations: 89,
    sessionsHosted: 12,
  },
}

const achievements = [
  {
    id: 1,
    title: "First Steps",
    description: "Created your first jam board",
    icon: <Target className="h-6 w-6" />,
    earned: true,
    earnedDate: "March 15, 2024",
    rarity: "common",
  },
  {
    id: 2,
    title: "Idea Machine",
    description: "Shared 100 ideas",
    icon: <Brain className="h-6 w-6" />,
    earned: true,
    earnedDate: "April 2, 2024",
    rarity: "rare",
  },
  {
    id: 3,
    title: "Collaboration Master",
    description: "Participated in 50 collaborative sessions",
    icon: <Users className="h-6 w-6" />,
    earned: true,
    earnedDate: "April 20, 2024",
    rarity: "epic",
  },
  {
    id: 4,
    title: "Session Host",
    description: "Host 10 live sessions",
    icon: <Crown className="h-6 w-6" />,
    earned: true,
    earnedDate: "May 1, 2024",
    rarity: "rare",
  },
  {
    id: 5,
    title: "Innovation Streak",
    description: "Share ideas for 7 consecutive days",
    icon: <Flame className="h-6 w-6" />,
    earned: false,
    progress: 5,
    total: 7,
    rarity: "legendary",
  },
  {
    id: 6,
    title: "Community Leader",
    description: "Get 1000 total likes on your ideas",
    icon: <Star className="h-6 w-6" />,
    earned: false,
    progress: 756,
    total: 1000,
    rarity: "legendary",
  },
]

const recentActivity = [
  {
    id: 1,
    type: "achievement",
    title: "Earned 'Session Host' achievement",
    description: "Hosted 10 live sessions",
    credits: 100,
    date: "2 days ago",
  },
  {
    id: 2,
    type: "collaboration",
    title: "Joined 'Product Strategy Brainstorm'",
    description: "Contributed 5 ideas",
    credits: 25,
    date: "3 days ago",
  },
  {
    id: 3,
    type: "idea",
    title: "Shared idea in 'Mobile App Redesign'",
    description: "Received 12 likes",
    credits: 15,
    date: "5 days ago",
  },
  {
    id: 4,
    type: "level",
    title: "Reached Level 12",
    description: "Unlocked new customization options",
    credits: 200,
    date: "1 week ago",
  },
]

const rewards = [
  {
    id: 1,
    title: "Custom Avatar Frame",
    description: "Unlock exclusive avatar frames",
    cost: 500,
    type: "cosmetic",
    available: true,
  },
  {
    id: 2,
    title: "Priority Session Access",
    description: "Skip the queue for popular sessions",
    cost: 750,
    type: "utility",
    available: true,
  },
  {
    id: 3,
    title: "Extended Whiteboard Tools",
    description: "Access to premium drawing tools",
    cost: 1000,
    type: "feature",
    available: true,
  },
  {
    id: 4,
    title: "Golden Badge",
    description: "Show off your status with a golden badge",
    cost: 1500,
    type: "cosmetic",
    available: false,
  },
]

export default function ProfilePage() {
  const [selectedTab, setSelectedTab] = useState("overview")
  const progressPercentage = (userData.currentXP / userData.nextLevelXP) * 100

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-500"
      case "rare":
        return "bg-blue-500"
      case "epic":
        return "bg-purple-500"
      case "legendary":
        return "bg-yellow-500"
      default:
        return "bg-gray-500"
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "achievement":
        return <Trophy className="h-4 w-4" />
      case "collaboration":
        return <Users className="h-4 w-4" />
      case "idea":
        return <Brain className="h-4 w-4" />
      case "level":
        return <TrendingUp className="h-4 w-4" />
      default:
        return <Star className="h-4 w-4" />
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
            <h1 className="text-2xl font-bold">Profile</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Overview */}
          <div className="lg:col-span-1 space-y-6">
            {/* User Info */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Card>
                <CardContent className="p-6 text-center">
                  <Avatar className="h-24 w-24 mx-auto mb-4">
                    <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.name} />
                    <AvatarFallback className="text-2xl">
                      {userData.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>

                  <h2 className="text-2xl font-bold mb-1">{userData.name}</h2>
                  <p className="text-muted-foreground mb-2">{userData.email}</p>

                  <Badge className="mb-4 bg-gradient-to-r from-primary to-secondary text-white">{userData.rank}</Badge>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Level {userData.level}</span>
                      <span>
                        {userData.currentXP} / {userData.nextLevelXP} XP
                      </span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                  </div>

                  <div className="flex items-center justify-center gap-2 mt-4 p-3 bg-accent/10 rounded-lg">
                    <Trophy className="h-5 w-5 text-accent" />
                    <span className="font-semibold text-accent">{userData.totalCredits} Credits</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Brain className="h-4 w-4 text-primary" />
                      <span className="text-sm">Jam Boards</span>
                    </div>
                    <Badge variant="secondary">{userData.stats.jamBoardsCreated}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-secondary" />
                      <span className="text-sm">Ideas Shared</span>
                    </div>
                    <Badge variant="secondary">{userData.stats.ideasShared}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-accent" />
                      <span className="text-sm">Collaborations</span>
                    </div>
                    <Badge variant="secondary">{userData.stats.collaborations}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Crown className="h-4 w-4 text-chart-4" />
                      <span className="text-sm">Sessions Hosted</span>
                    </div>
                    <Badge variant="secondary">{userData.stats.sessionsHosted}</Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Tabs value={selectedTab} onValueChange={setSelectedTab}>
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="achievements">Achievements</TabsTrigger>
                  <TabsTrigger value="rewards">Rewards</TabsTrigger>
                  <TabsTrigger value="activity">Activity</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6 mt-6">
                  {/* Level Progress */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Level Progress
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold">Level {userData.level}</span>
                          <span className="text-sm text-muted-foreground">
                            {userData.nextLevelXP - userData.currentXP} XP to next level
                          </span>
                        </div>
                        <Progress value={progressPercentage} className="h-3" />
                        <div className="grid grid-cols-2 gap-4 text-center">
                          <div className="p-3 bg-primary/10 rounded-lg">
                            <p className="text-2xl font-bold text-primary">{userData.currentXP}</p>
                            <p className="text-sm text-muted-foreground">Current XP</p>
                          </div>
                          <div className="p-3 bg-secondary/10 rounded-lg">
                            <p className="text-2xl font-bold text-secondary">{userData.nextLevelXP}</p>
                            <p className="text-sm text-muted-foreground">Next Level</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recent Achievements */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Award className="h-5 w-5" />
                        Recent Achievements
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {achievements
                          .filter((a) => a.earned)
                          .slice(0, 4)
                          .map((achievement) => (
                            <div key={achievement.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                              <div className={`p-2 rounded-lg ${getRarityColor(achievement.rarity)} text-white`}>
                                {achievement.icon}
                              </div>
                              <div className="flex-1">
                                <p className="font-medium text-sm">{achievement.title}</p>
                                <p className="text-xs text-muted-foreground">{achievement.earnedDate}</p>
                              </div>
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="achievements" className="space-y-6 mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {achievements.map((achievement) => (
                      <motion.div
                        key={achievement.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card className={`${achievement.earned ? "bg-muted/30" : "opacity-60"}`}>
                          <CardContent className="p-6">
                            <div className="flex items-start gap-4">
                              <div
                                className={`p-3 rounded-lg ${getRarityColor(achievement.rarity)} text-white flex-shrink-0`}
                              >
                                {achievement.icon}
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <h3 className="font-semibold">{achievement.title}</h3>
                                  <Badge
                                    variant="outline"
                                    className={`text-xs ${getRarityColor(achievement.rarity)} text-white border-0`}
                                  >
                                    {achievement.rarity}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground mb-3">{achievement.description}</p>

                                {achievement.earned ? (
                                  <div className="flex items-center gap-2 text-sm text-green-600">
                                    <Trophy className="h-4 w-4" />
                                    <span>Earned on {achievement.earnedDate}</span>
                                  </div>
                                ) : achievement.progress !== undefined ? (
                                  <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                      <span>Progress</span>
                                      <span>
                                        {achievement.progress} / {achievement.total}
                                      </span>
                                    </div>
                                    <Progress
                                      value={(achievement.progress / achievement.total) * 100}
                                      className="h-2"
                                    />
                                  </div>
                                ) : (
                                  <p className="text-sm text-muted-foreground">Not yet earned</p>
                                )}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="rewards" className="space-y-6 mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Gift className="h-5 w-5" />
                        Reward Store
                      </CardTitle>
                      <CardDescription>Spend your credits on exclusive rewards and upgrades</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {rewards.map((reward) => (
                          <Card key={reward.id} className={`${!reward.available ? "opacity-60" : ""}`}>
                            <CardContent className="p-6">
                              <div className="space-y-4">
                                <div>
                                  <h3 className="font-semibold mb-1">{reward.title}</h3>
                                  <p className="text-sm text-muted-foreground">{reward.description}</p>
                                </div>

                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <Trophy className="h-4 w-4 text-accent" />
                                    <span className="font-semibold text-accent">{reward.cost} Credits</span>
                                  </div>
                                  <Badge variant="outline" className="capitalize">
                                    {reward.type}
                                  </Badge>
                                </div>

                                <Button
                                  className="w-full"
                                  disabled={!reward.available || userData.totalCredits < reward.cost}
                                >
                                  {!reward.available
                                    ? "Coming Soon"
                                    : userData.totalCredits < reward.cost
                                      ? "Insufficient Credits"
                                      : "Purchase"}
                                </Button>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="activity" className="space-y-6 mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        Recent Activity
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recentActivity.map((activity) => (
                          <div key={activity.id} className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                              {getActivityIcon(activity.type)}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-medium mb-1">{activity.title}</h4>
                              <p className="text-sm text-muted-foreground mb-2">{activity.description}</p>
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground">{activity.date}</span>
                                <div className="flex items-center gap-1 text-sm text-accent">
                                  <Trophy className="h-3 w-3" />
                                  <span>+{activity.credits} credits</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}
