"use client"

import { useState } from "react"
import { Search, Settings, Star, Download, ExternalLink } from "lucide-react"

const applications = [
  {
    id: 1,
    name: "Code Editor Pro",
    description: "Advanced code editor with AI-powered suggestions and debugging tools.",
    rating: 4.8,
    downloads: "2.1M",
    category: "Development",
    icon: "💻",
  },
  {
    id: 2,
    name: "Design Studio",
    description: "Professional design tool for creating stunning visuals and prototypes.",
    rating: 4.6,
    downloads: "1.8M",
    category: "Design",
    icon: "🎨",
  },
  {
    id: 3,
    name: "Project Manager",
    description: "Comprehensive project management solution with team collaboration features.",
    rating: 4.7,
    downloads: "950K",
    category: "Productivity",
    icon: "📊",
  },
  {
    id: 4,
    name: "Learning Hub",
    description: "Interactive learning platform with courses and certifications.",
    rating: 4.9,
    downloads: "3.2M",
    category: "Education",
    icon: "📚",
  },
]

const settings = [
  { label: "Notifications", description: "Manage your notification preferences", enabled: true },
  { label: "Privacy", description: "Control your privacy settings", enabled: false },
  { label: "Appearance", description: "Customize the app appearance", enabled: true },
  { label: "Security", description: "Manage security and authentication", enabled: true },
]

export default function DiscoverPage() {
  const [activeTab, setActiveTab] = useState<"applications" | "settings">("applications")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredApplications = applications.filter(app =>
    app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    app.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-card-foreground">Discover</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("applications")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "applications"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            Applications
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "settings"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            Settings
          </button>
        </div>
      </div>

      {activeTab === "applications" && (
        <>
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search applications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-border bg-card px-10 py-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>

          {/* Applications Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredApplications.map((app) => (
              <div
                key={app.id}
                className="rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/30"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-2xl">
                    {app.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground">{app.name}</h3>
                    <p className="text-xs text-muted-foreground">{app.category}</p>
                  </div>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">{app.description}</p>
                <div className="mb-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    {app.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Download className="h-3 w-3" />
                    {app.downloads}
                  </span>
                </div>
                <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                  <ExternalLink className="h-4 w-4" />
                  Open App
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === "settings" && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-card-foreground">Settings</h2>
          <div className="space-y-3">
            {settings.map((setting) => (
              <div
                key={setting.label}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-4"
              >
                <div>
                  <p className="font-medium text-card-foreground">{setting.label}</p>
                  <p className="text-sm text-muted-foreground">{setting.description}</p>
                </div>
                <button
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    setting.enabled ? "bg-primary" : "bg-secondary"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      setting.enabled ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}