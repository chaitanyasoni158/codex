"use client"

import { useState } from "react"
import Image from "next/image"
import { Search, MessageSquare, Send, MoreVertical } from "lucide-react"

const conversations = [
  {
    id: 1,
    participant: {
      name: "Sara R.",
      avatar: "/images/avatar-sara.jpg",
      role: "Student",
    },
    lastMessage: "Thanks for the great React session! The hooks explanation really helped.",
    timestamp: "2026-02-25T14:30:00Z",
    unread: true,
    messages: 3,
  },
  {
    id: 2,
    participant: {
      name: "Alex T.",
      avatar: "/images/avatar-alex.jpg",
      role: "Student",
    },
    lastMessage: "When would be a good time for our next TypeScript session?",
    timestamp: "2026-02-24T16:45:00Z",
    unread: false,
    messages: 7,
  },
  {
    id: 3,
    participant: {
      name: "Mei L.",
      avatar: "/images/avatar-photoshop.jpg",
      role: "Student",
    },
    lastMessage: "I completed the design exercises you suggested. Ready for feedback!",
    timestamp: "2026-02-23T11:20:00Z",
    unread: true,
    messages: 12,
  },
  {
    id: 4,
    participant: {
      name: "Jordan K.",
      avatar: "/images/avatar-js-tutor.jpg",
      role: "Student",
    },
    lastMessage: "Looking forward to our Node.js session tomorrow. Any prep materials?",
    timestamp: "2026-02-22T09:15:00Z",
    unread: false,
    messages: 5,
  },
  {
    id: 5,
    participant: {
      name: "Elena G.",
      avatar: "/images/avatar-spanish.jpg",
      role: "Tutor",
    },
    lastMessage: "Hi! I saw your Spanish learning request. I can help with conversational practice.",
    timestamp: "2026-02-21T13:00:00Z",
    unread: true,
    messages: 2,
  },
]

export default function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null)

  const filteredConversations = conversations.filter(conversation => {
    return conversation.participant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
           conversation.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  })

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } else if (diffInHours < 48) {
      return 'Yesterday'
    } else {
      return date.toLocaleDateString()
    }
  }

  const unreadCount = conversations.filter(c => c.unread).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-card-foreground">Messages</h1>
        {unreadCount > 0 && (
          <span className="rounded-full bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
            {unreadCount} unread
          </span>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search conversations..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-border bg-card px-10 py-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
        />
      </div>

      {/* Conversations List */}
      <div className="space-y-2">
        {filteredConversations.map((conversation) => (
          <div
            key={conversation.id}
            onClick={() => setSelectedConversation(conversation.id)}
            className={`cursor-pointer rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/30 ${
              selectedConversation === conversation.id ? 'border-primary/50 bg-primary/5' : ''
            } ${conversation.unread ? 'bg-primary/5' : ''}`}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <Image
                  src={conversation.participant.avatar}
                  alt={conversation.participant.name}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                {conversation.unread && (
                  <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-primary"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className={`font-semibold truncate ${
                    conversation.unread ? 'text-card-foreground' : 'text-muted-foreground'
                  }`}>
                    {conversation.participant.name}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {formatTimestamp(conversation.timestamp)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-1">{conversation.participant.role}</p>
                <p className={`text-sm truncate ${
                  conversation.unread ? 'text-card-foreground font-medium' : 'text-muted-foreground'
                }`}>
                  {conversation.lastMessage}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {conversation.messages > 1 && (
                  <span className="text-xs text-muted-foreground">
                    {conversation.messages}
                  </span>
                )}
                <button className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredConversations.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground">No conversations found.</p>
        </div>
      )}

      {/* Quick Actions */}
      <div className="fixed bottom-6 right-6">
        <button className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all hover:shadow-xl hover:scale-105">
          <Send className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}