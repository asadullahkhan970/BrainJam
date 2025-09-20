"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, Filter, Heart, MessageSquare, Share2, Bookmark, TrendingUp, Users, Brain, Zap } from "lucide-react"
import Link from "next/link"

// Mock data for explore content
const trendingIdeas = [
  {
    id: 1,
    title: "AI-Powered Code Review Assistant",
    description: "What if we built an AI that could review code and suggest improvements in real-time?",
    author: "Sarah Chen",
    authorAvatar: "/placeholder.svg",
    likes: 156,
    comments: 23,
    shares: 12,
    tags: ["AI", "Development", "Productivity"],
    timeAgo: "2 hours ago",
    isLiked: false,
    isBookmarked: true,
  },
  {
    id: 2,
    title: "Sustainable Packaging Revolution",
    description: "Biodegradable packaging made from mushroom mycelium - could this replace plastic?",
    author: "Alex Rivera",
    authorAvatar: "/placeholder.svg",
    likes: 89,
    comments: 15,
    shares: 8,
    tags: ["Sustainability", "Innovation", "Environment"],
    timeAgo: "4 hours ago",
    isLiked: true,
    isBookmarked: false,
  },
  {
    id: 3,
    title: "Virtual Reality Therapy Sessions",
    description: "Using VR environments to help people overcome phobias and anxiety disorders",
    author: "Dr. Emma Thompson",
    authorAvatar: "/placeholder.svg",
    likes: 234,
    comments: 31,
    shares: 19,
    tags: ["Healthcare", "VR", "Mental Health"],
    timeAgo: "6 hours ago",
    isLiked: false,
    isBookmarked: false,
  },
]

const popularBoards = [
  {
    id: 1,
    title: "Future of Work",
    description: "Exploring how remote work will evolve in the next decade",
    participants: 45,
    ideas: 128,
    color: "bg-gradient-to-br from-blue-500 to-purple-600",
    tags: ["Future", "Work", "Remote"],
    isPublic: true,
  },
  {
    id: 2,
    title: "Climate Solutions",
    description: "Innovative approaches to combat climate change",
    participants: 67,
    ideas: 203,
    color: "bg-gradient-to-br from-green-500 to-teal-600",
    tags: ["Climate", "Environment", "Innovation"],
    isPublic: true,
  },
  {
    id: 3,
    title: "EdTech Revolution",
    description: "Transforming education through technology",
    participants: 32,
    ideas: 89,
    color: "bg-gradient-to-br from-orange-500 to-red-600",
    tags: ["Education", "Technology", "Learning"],
    isPublic: true,
  },
]

const topCreators = [
  {
    id: 1,
    name: "Sarah Chen",
    avatar: "/placeholder.svg",
    title: "Innovation Strategist",
    followers: 1234,
    ideas: 89,
    badge: "Top Contributor",
    isFollowing: false,
  },
  {
    id: 2,
    name: "Alex Rivera",
    avatar: "/placeholder.svg",
    title: "Design Thinking Expert",
    followers: 987,
    ideas: 76,
    badge: "Creative Catalyst",
    isFollowing: true,
  },
  {
    id: 3,
    name: "Dr. Emma Thompson",
    avatar: "/placeholder.svg",
    title: "Healthcare Innovator",
    followers: 2156,
    ideas: 134,
    badge: "Thought Leader",
    isFollowing: false,
  },
]

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTab, setSelectedTab] = useState("ideas")
  const [likedIdeas, setLikedIdeas] = useState<number[]>([2])
  const [bookmarkedIdeas, setBookmarkedIdeas] = useState<number[]>([1])
  const [followedCreators, setFollowedCreators] = useState<number[]>([2])

  const toggleLike = (ideaId: number) => {
    setLikedIdeas((prev) => (prev.includes(ideaId) ? prev.filter((id) => id !== ideaId) : [...prev, ideaId]))
  }

  const toggleBookmark = (ideaId: number) => {
    setBookmarkedIdeas((prev) => (prev.includes(ideaId) ? prev.filter((id) => id !== ideaId) : [...prev, ideaId]))
  }

  const toggleFollow = (creatorId: number) => {
    setFollowedCreators((prev) =>
      prev.includes(creatorId) ? prev.filter((id) => id !== creatorId) : [...prev, creatorId],
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <Brain className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-primary">Brain Jam</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
                Dashboard
              </Link>
              <Link href="/explore" className="text-foreground font-medium">
                Explore
              </Link>
              <Link href="/sessions" className="text-muted-foreground hover:text-foreground">
                Live Sessions
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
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
          <h1 className="text-4xl font-bold mb-4">Explore Ideas</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover trending ideas, popular jam boards, and connect with creative minds from around the world
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex gap-4 justify-center mb-8"
        >
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search ideas, boards, or creators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="bg-transparent">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Most Recent</DropdownMenuItem>
              <DropdownMenuItem>Most Liked</DropdownMenuItem>
              <DropdownMenuItem>Most Commented</DropdownMenuItem>
              <DropdownMenuItem>Trending</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </motion.div>

        {/* Content Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto mb-8">
              <TabsTrigger value="ideas" className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Ideas
              </TabsTrigger>
              <TabsTrigger value="boards" className="flex items-center gap-2">
                <Brain className="h-4 w-4" />
                Boards
              </TabsTrigger>
              <TabsTrigger value="creators" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Creators
              </TabsTrigger>
            </TabsList>

            <TabsContent value="ideas" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {trendingIdeas.map((idea, index) => (
                  <motion.div
                    key={idea.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow duration-300">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={idea.authorAvatar || "/placeholder.svg"} alt={idea.author} />
                              <AvatarFallback>
                                {idea.author
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{idea.author}</p>
                              <p className="text-sm text-muted-foreground">{idea.timeAgo}</p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleBookmark(idea.id)}
                            className={bookmarkedIdeas.includes(idea.id) ? "text-accent" : ""}
                          >
                            <Bookmark className="h-4 w-4" />
                          </Button>
                        </div>

                        <CardTitle className="text-lg mb-2">{idea.title}</CardTitle>
                        <CardDescription className="text-base">{idea.description}</CardDescription>

                        <div className="flex flex-wrap gap-1 mt-3">
                          {idea.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardHeader>

                      <CardContent className="pt-0">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleLike(idea.id)}
                              className={`${
                                likedIdeas.includes(idea.id) ? "text-red-500" : "text-muted-foreground"
                              } hover:text-red-500`}
                            >
                              <Heart className={`h-4 w-4 mr-1 ${likedIdeas.includes(idea.id) ? "fill-current" : ""}`} />
                              {idea.likes + (likedIdeas.includes(idea.id) && !idea.isLiked ? 1 : 0)}
                            </Button>

                            <Button variant="ghost" size="sm" className="text-muted-foreground">
                              <MessageSquare className="h-4 w-4 mr-1" />
                              {idea.comments}
                            </Button>

                            <Button variant="ghost" size="sm" className="text-muted-foreground">
                              <Share2 className="h-4 w-4 mr-1" />
                              {idea.shares}
                            </Button>
                          </div>

                          <Badge variant="outline" className="flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" />
                            Trending
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="boards" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {popularBoards.map((board, index) => (
                  <motion.div
                    key={board.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  >
                    <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                      <CardHeader className="pb-3">
                        <div className={`h-32 rounded-lg ${board.color} mb-4 relative overflow-hidden`}>
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <Button variant="secondary" size="sm">
                              Join Board
                            </Button>
                          </div>
                        </div>

                        <CardTitle className="text-lg mb-1">{board.title}</CardTitle>
                        <CardDescription>{board.description}</CardDescription>

                        <div className="flex flex-wrap gap-1 mt-2">
                          {board.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardHeader>

                      <CardContent className="pt-0">
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              <span>{board.participants}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Zap className="h-4 w-4" />
                              <span>{board.ideas} ideas</span>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            Public
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="creators" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {topCreators.map((creator, index) => (
                  <motion.div
                    key={creator.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  >
                    <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                      <CardContent className="p-6">
                        <Avatar className="h-16 w-16 mx-auto mb-4">
                          <AvatarImage src={creator.avatar || "/placeholder.svg"} alt={creator.name} />
                          <AvatarFallback>
                            {creator.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>

                        <h3 className="font-bold text-lg mb-1">{creator.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{creator.title}</p>

                        <Badge className="mb-4 bg-gradient-to-r from-primary to-secondary text-white">
                          {creator.badge}
                        </Badge>

                        <div className="flex items-center justify-center gap-6 mb-4 text-sm">
                          <div className="text-center">
                            <p className="font-semibold">{creator.followers}</p>
                            <p className="text-muted-foreground">Followers</p>
                          </div>
                          <div className="text-center">
                            <p className="font-semibold">{creator.ideas}</p>
                            <p className="text-muted-foreground">Ideas</p>
                          </div>
                        </div>

                        <Button
                          variant={followedCreators.includes(creator.id) ? "outline" : "default"}
                          size="sm"
                          className="w-full"
                          onClick={() => toggleFollow(creator.id)}
                        >
                          {followedCreators.includes(creator.id) ? "Following" : "Follow"}
                        </Button>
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
