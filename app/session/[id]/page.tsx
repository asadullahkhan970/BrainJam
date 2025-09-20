"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Phone,
  Users,
  MessageSquare,
  Palette,
  Share2,
  Send,
  ArrowLeft,
  Maximize,
  Minimize,
} from "lucide-react"
import Link from "next/link"

// Mock data for session
const sessionData = {
  id: 1,
  title: "Product Strategy Brainstorm",
  description: "Defining our Q1 product roadmap",
  host: "Sarah Chen",
  duration: "45 min",
}

const participants = [
  { id: 1, name: "Sarah Chen", avatar: "/placeholder.svg", isHost: true, isMuted: false, hasVideo: true },
  { id: 2, name: "John Doe", avatar: "/placeholder.svg", isHost: false, isMuted: false, hasVideo: true },
  { id: 3, name: "Jane Smith", avatar: "/placeholder.svg", isHost: false, isMuted: true, hasVideo: false },
  { id: 4, name: "Mike Johnson", avatar: "/placeholder.svg", isHost: false, isMuted: false, hasVideo: true },
]

const chatMessages = [
  {
    id: 1,
    user: "Sarah Chen",
    message: "Welcome everyone! Let's start brainstorming our Q1 roadmap",
    timestamp: "2:30 PM",
  },
  { id: 2, user: "John Doe", message: "Great! I have some ideas about the mobile app features", timestamp: "2:31 PM" },
  {
    id: 3,
    user: "Jane Smith",
    message: "Should we focus on user acquisition or retention first?",
    timestamp: "2:32 PM",
  },
  {
    id: 4,
    user: "Mike Johnson",
    message: "I think retention is more important for sustainable growth",
    timestamp: "2:33 PM",
  },
]

export default function SessionPage({ params }: { params: { id: string } }) {
  const [isMuted, setIsMuted] = useState(false)
  const [hasVideo, setHasVideo] = useState(true)
  const [chatMessage, setChatMessage] = useState("")
  const [isFullscreen, setIsFullscreen] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)

  // Canvas drawing functionality
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.strokeStyle = "#059669"
    ctx.lineWidth = 2
    ctx.lineCap = "round"
  }, [])

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const sendMessage = () => {
    if (!chatMessage.trim()) return
    // TODO: Implement real chat functionality
    setChatMessage("")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/sessions">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              </Link>

              <div>
                <h1 className="text-lg font-bold">{sessionData.title}</h1>
                <p className="text-sm text-muted-foreground">Hosted by {sessionData.host}</p>
              </div>

              <Badge variant="destructive" className="bg-red-500 animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full mr-1" />
                LIVE • {sessionData.duration}
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={isMuted ? "destructive" : "outline"}
                size="sm"
                onClick={() => setIsMuted(!isMuted)}
                className="bg-transparent"
              >
                {isMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
              </Button>

              <Button
                variant={!hasVideo ? "destructive" : "outline"}
                size="sm"
                onClick={() => setHasVideo(!hasVideo)}
                className="bg-transparent"
              >
                {hasVideo ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
              </Button>

              <Button variant="outline" size="sm" className="bg-transparent">
                <Share2 className="h-4 w-4" />
              </Button>

              <Button variant="destructive" size="sm">
                <Phone className="h-4 w-4 mr-2" />
                Leave
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 h-[calc(100vh-80px)]">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-full">
          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-4">
            {/* Video Grid */}
            <Card className="flex-1">
              <CardContent className="p-4 h-full">
                <div className="grid grid-cols-2 gap-4 h-full min-h-[400px]">
                  {participants.slice(0, 4).map((participant) => (
                    <motion.div
                      key={participant.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="relative bg-muted rounded-lg overflow-hidden group"
                    >
                      {participant.hasVideo ? (
                        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                          <Avatar className="h-16 w-16">
                            <AvatarImage src={participant.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {participant.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <div className="text-center">
                            <VideoOff className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Camera off</p>
                          </div>
                        </div>
                      )}

                      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant={participant.isHost ? "default" : "secondary"} className="text-xs">
                            {participant.name}
                            {participant.isHost && " (Host)"}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1">
                          {participant.isMuted && <MicOff className="h-4 w-4 text-red-500" />}
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => setIsFullscreen(!isFullscreen)}
                      >
                        {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Whiteboard */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Shared Whiteboard</CardTitle>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Palette className="h-4 w-4 mr-2" />
                      Tools
                    </Button>
                    <Button variant="outline" size="sm">
                      Clear
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <canvas
                  ref={canvasRef}
                  width={800}
                  height={400}
                  className="w-full border rounded-lg cursor-crosshair bg-white"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Participants */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Participants ({participants.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-32">
                  <div className="space-y-2">
                    {participants.map((participant) => (
                      <div key={participant.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={participant.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-xs">
                              {participant.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{participant.name}</span>
                          {participant.isHost && (
                            <Badge variant="outline" className="text-xs">
                              Host
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          {participant.isMuted && <MicOff className="h-3 w-3 text-muted-foreground" />}
                          {!participant.hasVideo && <VideoOff className="h-3 w-3 text-muted-foreground" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Chat */}
            <Card className="flex-1">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Chat
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-64 px-4">
                  <div className="space-y-3">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{msg.user}</span>
                          <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <Separator className="my-4" />
                <div className="px-4 pb-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type a message..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                    />
                    <Button size="sm" onClick={sendMessage}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
