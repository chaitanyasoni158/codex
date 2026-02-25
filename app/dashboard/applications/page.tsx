"use client"

import { useState } from "react"
import Image from "next/image"
import { Check, X, MessageSquare, Calendar, Clock, Search } from "lucide-react"

const applications = [
  {
    id: 1,
    student: {
      name: "Sara R.",
      avatar: "/images/avatar-sara.jpg",
      rating: 4.8,
    },
    listing: "React Development Mastery",
    message: "Hi! I'm a junior developer looking to improve my React skills. I have some experience with basic components but want to learn advanced patterns.",
    requestedDate: "2026-02-20",
    preferredTime: "3:00 PM - 4:00 PM",
    duration: 1,
    status: "pending",
  },
  {
    id: 2,
    student: {
      name: "Alex T.",
      avatar: "/images/avatar-alex.jpg",
      rating: 4.9,
    },
    listing: "TypeScript for Beginners",
    message: "Hello! I'm transitioning from JavaScript to TypeScript and need guidance on best practices and common pitfalls.",
    requestedDate: "2026-02-22",
    preferredTime: "10:00 AM - 11:30 AM",
    duration: 1.5,
    status: "pending",
  },
  {
    id: 3,
    student: {
      name: "Mei L.",
      avatar: "/images/avatar-photoshop.jpg",
      rating: 4.7,
    },
    listing: "UI/UX Design Fundamentals",
    message: "I'm interested in learning UI/UX design principles. I have some design experience but want to formalize my knowledge.",
    requestedDate: "2026-02-18",
    preferredTime: "2:00 PM - 3:30 PM",
    duration: 1.5,
    status: "accepted",
  },
  {
    id: 4,
    student: {
      name: "Jordan K.",
      avatar: "/images/avatar-js-tutor.jpg",
      rating: 4.6,
    },
    listing: "Node.js Backend Development",
    message: "Looking to build a solid foundation in backend development with Node.js. Open to your recommendations on the learning path.",
    requestedDate: "2026-02-19",
    preferredTime: "6:00 PM - 7:00 PM",
    duration: 1,
    status: "rejected",
  },
]

export default function ApplicationsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "accepted" | "rejected">("all")

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         app.listing.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         app.message.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || app.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleAccept = (id: number) => {
    // In a real app, this would update the application status
    console.log("Accepting application", id)
  }

  const handleReject = (id: number) => {
    // In a real app, this would update the application status
    console.log("Rejecting application", id)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "accepted":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-card-foreground">Applications</h1>
        <div className="text-sm text-muted-foreground">
          {applications.filter(a => a.status === "pending").length} pending
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search applications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-border bg-card px-10 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "pending", "accepted", "rejected"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition-colors ${
                statusFilter === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.map((application) => (
          <div
            key={application.id}
            className="rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30"
          >
            <div className="flex items-start gap-4">
              <Image
                src={application.student.avatar}
                alt={application.student.name}
                width={48}
                height={48}
                className="rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-3">
                  <h3 className="font-semibold text-card-foreground">{application.student.name}</h3>
                  <span
                    className={`rounded-md px-2 py-1 text-xs font-medium capitalize ${getStatusColor(application.status)}`}
                  >
                    {application.status}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    ⭐ {application.student.rating}
                  </span>
                </div>
                <p className="mb-3 text-sm font-medium text-primary">{application.listing}</p>
                <p className="mb-4 text-sm text-muted-foreground">{application.message}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(application.requestedDate).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {application.preferredTime} ({application.duration}h)
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                {application.status === "pending" && (
                  <>
                    <button
                      onClick={() => handleAccept(application.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100 text-green-700 transition-colors hover:bg-green-200"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleReject(application.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100 text-red-700 transition-colors hover:bg-red-200"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                  <MessageSquare className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredApplications.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No applications found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}