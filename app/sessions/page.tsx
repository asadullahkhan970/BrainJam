"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Search, Video, Users, Clock, Zap, Brain, ArrowRight, Calendar } from "lucide-react"
import Link from "next/link"

// Mock data for live sessions
const liveSessions = [
  {
    id: 1,
    title: "Product Strategy Brainstorm",
    description: "Defining our Q1 product roadmap",
    host: "Sarah Chen",
    participants: 8,
    maxParticipants: 12,
    status: "live",
    duration: "45 min",
    tags: ["Strategy", "Product"],
  },
  {
    id: 2,
    title: "Design System Workshop",
    description: "Building our component library",
    host: "Alex Rivera",
    participants: 5,
    maxParticipants: 8,
    status: "live",
    duration: "1h 20min",
    tags: ["Design", "Workshop"],
  },
  {
    id: 3,
    title: "Marketing Campaign Ideas",
    description: "Creative concepts for summer campaign",
    host: "Emma Thompson",
    participants: 12,
    maxParticipants: 15,
    status: "live",
    duration: "30 min",
    tags: ["Marketing", "Creative"],
  },
]

const upcomingSessions = [
  {
    id: 4,
    title: "Engineering Architecture Review",
    description: "Technical discussion on system scalability",
    host: "David Kim",
    participants: 0,
    maxParticipants: 10,
    status: "scheduled",
    scheduledTime: "Today, 3:00 PM",
    tags: ["Engineering", "Architecture"],
  },
  {
    id: 5,
    title: "User Research Synthesis",
    description: "Analyzing recent user interviews",
    host: "Lisa Park",
    participants: 3,
    maxParticipants: 6,
    status: "scheduled",
    scheduledTime: "Tomorrow, 10:00 AM",
    tags: ["Research", "UX"],
  },
]

export default function SessionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [newSession, setNewSession] = useState({
    title: "",
    description: "",
    maxParticipants: 10,
    privacy: "public",
  })

  const handleCreateSession = () => {
    // TODO: Implement session creation
    setCreateDialogOpen(false)
    setNewSession({
      title: "",
      description: "",
      maxParticipants: 10,
      privacy: "public",
    })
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
              <Link href="/explore" className="text-muted-foreground hover:text-foreground">
                Explore
              </Link>
              <Link href="/sessions" className="text-foreground font-medium">
                Live Sessions
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Start Session
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Start Live Session</DialogTitle>
                  <DialogDescription>Create a new collaborative brainstorming session</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="session-title">Session Title</Label>
                    <Input
                      id="session-title"
                      placeholder="Enter session title..."
                      value={newSession.title}
                      onChange={(e) => setNewSession((prev) => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="session-description">Description</Label>
                    <Textarea
                      id="session-description"
                      placeholder="What will you be brainstorming about?"
                      value={newSession.description}
                      onChange={(e) => setNewSession((prev) => ({ ...prev, description: e.target.value }))}
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max-participants">Max Participants</Label>
                    <Input
                      id="max-participants"
                      type="number"
                      min="2"
                      max="50"
                      value={newSession.maxParticipants}
                      onChange={(e) =>
                        setNewSession((prev) => ({ ...prev, maxParticipants: Number.parseInt(e.target.value) || 10 }))
                      }
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateSession} disabled={!newSession.title.trim()}>
                    Start Session
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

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
          <h1 className="text-4xl font-bold mb-4">Live Collaboration Sessions</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join real-time brainstorming sessions with video, chat, and shared whiteboards
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-md mx-auto mb-8"
        >
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search sessions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </motion.div>

        {/* Sessions Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs defaultValue="live" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8">
              <TabsTrigger value="live" className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Live Now
              </TabsTrigger>
              <TabsTrigger value="upcoming" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Upcoming
              </TabsTrigger>
            </TabsList>

            <TabsContent value="live" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveSessions.map((session, index) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  >
                    <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between mb-2">
                          <Badge variant="destructive" className="bg-red-500 animate-pulse">
                            <div className="w-2 h-2 bg-white rounded-full mr-1" />
                            LIVE
                          </Badge>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            {session.duration}
                          </div>
                        </div>

                        <CardTitle className="text-lg mb-1">{session.title}</CardTitle>
                        <CardDescription>{session.description}</CardDescription>

                        <div className="flex flex-wrap gap-1 mt-2">
                          {session.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardHeader>

                      <CardContent className="pt-0">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span>
                              {session.participants}/{session.maxParticipants}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">by {session.host}</p>
                        </div>

                        <Link href={`/session/${session.id}`}>
                          <Button className="w-full group-hover:bg-primary/90">
                            Join Session
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="upcoming" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingSessions.map((session, index) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  >
                    <Card className="group hover:shadow-lg transition-all duration-300">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between mb-2">
                          <Badge variant="outline">
                            <Calendar className="h-3 w-3 mr-1" />
                            Scheduled
                          </Badge>
                          <div className="text-sm text-muted-foreground">{session.scheduledTime}</div>
                        </div>

                        <CardTitle className="text-lg mb-1">{session.title}</CardTitle>
                        <CardDescription>{session.description}</CardDescription>

                        <div className="flex flex-wrap gap-1 mt-2">
                          {session.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardHeader>

                      <CardContent className="pt-0">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span>
                              {session.participants}/{session.maxParticipants} registered
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">by {session.host}</p>
                        </div>

                        <Button variant="outline" className="w-full bg-transparent">
                          Register Interest
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Quick Start Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16"
        >
          <Card className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-primary/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Start Collaborating?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Create your own live session and invite your team to brainstorm together in real-time with video, chat,
                and shared whiteboards.
              </p>
              <Button size="lg" onClick={() => setCreateDialogOpen(true)}>
                <Video className="mr-2 h-5 w-5" />
                Start Your Session
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
