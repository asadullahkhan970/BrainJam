"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  ArrowLeft,
  Share2,
  Settings,
  Plus,
  MessageSquare,
  MoreVertical,
  Palette,
  FileImage,
  Lightbulb,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"
import { UpvoteButton } from "@/components/social/upvote-button"
import { CommentSection } from "@/components/social/comment-section"

// Mock data for board content
const boardData = {
  id: 1,
  title: "Mobile App Redesign",
  description: "Brainstorming session for the new mobile app interface",
  color: "bg-gradient-to-br from-blue-500 to-purple-600",
  participants: [
    { id: 1, name: "John Doe", avatar: "/placeholder.svg?height=32&width=32", initials: "JD" },
    { id: 2, name: "Jane Smith", avatar: "/placeholder.svg?height=32&width=32", initials: "JS" },
    { id: 3, name: "Mike Johnson", avatar: "/placeholder.svg?height=32&width=32", initials: "MJ" },
  ],
}

const ideas = [
  {
    id: 1,
    type: "text",
    content: "What if we used a card-based layout for the main navigation?",
    author: "John Doe",
    timestamp: "2 hours ago",
    likes: 5,
    comments: [
      {
        id: 1,
        author: "Jane Smith",
        authorAvatar: "/placeholder.svg",
        content: "Great idea! Cards would make the interface more intuitive.",
        timestamp: "1 hour ago",
        likes: 2,
        isLiked: false,
      },
      {
        id: 2,
        author: "Mike Johnson",
        authorAvatar: "/placeholder.svg",
        content: "We should consider accessibility implications too.",
        timestamp: "45 minutes ago",
        likes: 1,
        isLiked: true,
      },
    ],
  },
  {
    id: 2,
    type: "sketch",
    content: "Quick wireframe of the new dashboard concept",
    author: "Jane Smith",
    timestamp: "1 hour ago",
    likes: 8,
    comments: [
      {
        id: 3,
        author: "John Doe",
        authorAvatar: "/placeholder.svg",
        content: "Love the clean layout! The spacing looks perfect.",
        timestamp: "30 minutes ago",
        likes: 3,
        isLiked: false,
      },
    ],
    imageUrl: "/wireframe-sketch.jpg",
  },
  {
    id: 3,
    type: "text",
    content: "Consider using dark mode as the default theme - it's trending and easier on the eyes",
    author: "Mike Johnson",
    timestamp: "30 minutes ago",
    likes: 3,
    comments: [],
  },
]

export default function BoardPage({ params }: { params: { id: string } }) {
  const [newIdea, setNewIdea] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedTab, setSelectedTab] = useState("ideas")

  const handleSubmitIdea = async () => {
    if (!newIdea.trim()) return

    setIsSubmitting(true)
    // TODO: Implement idea submission
    setTimeout(() => {
      setIsSubmitting(false)
      setNewIdea("")
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>

              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg ${boardData.color}`} />
                <div>
                  <h1 className="text-xl font-bold">{boardData.title}</h1>
                  <p className="text-sm text-muted-foreground">{boardData.description}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center -space-x-2">
                {boardData.participants.map((participant) => (
                  <Avatar key={participant.id} className="h-8 w-8 border-2 border-background">
                    <AvatarImage src={participant.avatar || "/placeholder.svg"} alt={participant.name} />
                    <AvatarFallback className="text-xs">{participant.initials}</AvatarFallback>
                  </Avatar>
                ))}
                <Button variant="outline" size="sm" className="h-8 w-8 rounded-full p-0 ml-2 bg-transparent">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Edit Board</DropdownMenuItem>
                  <DropdownMenuItem>Export Ideas</DropdownMenuItem>
                  <DropdownMenuItem>Board Settings</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs value={selectedTab} onValueChange={setSelectedTab}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="ideas">Ideas & Discussion</TabsTrigger>
                <TabsTrigger value="overview">Board Overview</TabsTrigger>
              </TabsList>

              <TabsContent value="ideas" className="space-y-6">
                {/* Add New Idea */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Share Your Idea</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Textarea
                        placeholder="What's your brilliant idea?"
                        value={newIdea}
                        onChange={(e) => setNewIdea(e.target.value)}
                        rows={3}
                      />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <FileImage className="h-4 w-4 mr-2" />
                            Add Image
                          </Button>
                          <Button variant="outline" size="sm">
                            <Palette className="h-4 w-4 mr-2" />
                            Sketch
                          </Button>
                        </div>
                        <Button onClick={handleSubmitIdea} disabled={isSubmitting || !newIdea.trim()}>
                          {isSubmitting ? "Posting..." : "Post Idea"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Ideas Feed */}
                <div className="space-y-6">
                  {ideas.map((idea, index) => (
                    <motion.div
                      key={idea.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                    >
                      <Card className="hover:shadow-md transition-shadow duration-300">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback>
                                {idea.author
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>

                            <div className="flex-1 space-y-3">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium">{idea.author}</p>
                                  <p className="text-sm text-muted-foreground">{idea.timestamp}</p>
                                </div>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                      <MoreVertical className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem>Edit</DropdownMenuItem>
                                    <DropdownMenuItem>Share</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>

                              <div>
                                {idea.type === "sketch" && idea.imageUrl && (
                                  <div className="mb-3">
                                    <img
                                      src={idea.imageUrl || "/placeholder.svg"}
                                      alt="Sketch"
                                      className="rounded-lg border max-w-full h-auto"
                                    />
                                  </div>
                                )}
                                <p className="text-foreground">{idea.content}</p>
                              </div>

                              <div className="flex items-center gap-4">
                                <UpvoteButton initialCount={idea.likes} variant="heart" />
                                <Button variant="ghost" size="sm" className="text-muted-foreground">
                                  <MessageSquare className="h-4 w-4 mr-1" />
                                  {idea.comments.length}
                                </Button>
                              </div>

                              {/* Comments Section */}
                              {idea.comments.length > 0 && (
                                <div className="mt-4 pt-4 border-t">
                                  <CommentSection comments={idea.comments} />
                                </div>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Board Analytics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-primary/10 rounded-lg">
                        <p className="text-2xl font-bold text-primary">24</p>
                        <p className="text-sm text-muted-foreground">Total Ideas</p>
                      </div>
                      <div className="text-center p-4 bg-secondary/10 rounded-lg">
                        <p className="text-2xl font-bold text-secondary">156</p>
                        <p className="text-sm text-muted-foreground">Total Likes</p>
                      </div>
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <p className="text-2xl font-bold text-accent">43</p>
                        <p className="text-sm text-muted-foreground">Comments</p>
                      </div>
                      <div className="text-center p-4 bg-chart-4/10 rounded-lg">
                        <p className="text-2xl font-bold text-chart-4">89</p>
                        <p className="text-sm text-muted-foreground">Collaborations</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Board Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Lightbulb className="h-5 w-5" />
                    Board Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Ideas</span>
                    <Badge variant="secondary">24</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Contributors</span>
                    <Badge variant="secondary">{boardData.participants.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Likes</span>
                    <Badge variant="secondary">156</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Comments</span>
                    <Badge variant="secondary">43</Badge>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <p className="font-medium">Jane Smith</p>
                    <p className="text-muted-foreground">Added a new sketch • 1h ago</p>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Mike Johnson</p>
                    <p className="text-muted-foreground">Liked an idea • 2h ago</p>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">John Doe</p>
                    <p className="text-muted-foreground">Posted a comment • 3h ago</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}
