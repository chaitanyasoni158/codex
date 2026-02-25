"use client"

import { useState } from "react"
import { Edit, Trash2, Eye, Plus, Search } from "lucide-react"

const listings = [
  {
    id: 1,
    title: "React Development Mastery",
    description: "Learn modern React development with hooks, context, and best practices.",
    rate: 45,
    level: "Advanced",
    status: "active",
    sessions: 12,
    rating: 4.9,
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    description: "Master the basics of user interface and user experience design.",
    rate: 35,
    level: "Intermediate",
    status: "active",
    sessions: 8,
    rating: 4.7,
  },
  {
    id: 3,
    title: "TypeScript for Beginners",
    description: "Get started with TypeScript and improve your JavaScript skills.",
    rate: 50,
    level: "Beginner",
    status: "draft",
    sessions: 0,
    rating: null,
  },
  {
    id: 4,
    title: "Node.js Backend Development",
    description: "Build scalable backend applications with Node.js and Express.",
    rate: 40,
    level: "Intermediate",
    status: "inactive",
    sessions: 5,
    rating: 4.6,
  },
]

export default function ListingsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "draft" | "inactive">("all")

  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         listing.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || listing.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-card-foreground">My Listings</h1>
        <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          <Plus className="h-4 w-4" />
          Create Listing
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search listings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-border bg-card px-10 py-2 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "active", "draft", "inactive"] as const).map((status) => (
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

      {/* Listings Grid */}
      <div className="grid gap-4">
        {filteredListings.map((listing) => (
          <div
            key={listing.id}
            className="rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="mb-2 flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-card-foreground">{listing.title}</h3>
                  <span
                    className={`rounded-md px-2 py-1 text-xs font-medium capitalize ${getStatusColor(listing.status)}`}
                  >
                    {listing.status}
                  </span>
                </div>
                <p className="mb-3 text-sm text-muted-foreground">{listing.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="font-medium text-primary">{listing.rate}</span> CR/hour
                  </span>
                  <span>•</span>
                  <span>{listing.level}</span>
                  {listing.sessions > 0 && (
                    <>
                      <span>•</span>
                      <span>{listing.sessions} sessions</span>
                    </>
                  )}
                  {listing.rating && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        ⭐ {listing.rating}
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredListings.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No listings found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}