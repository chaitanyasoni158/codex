"use client"

import { useState } from "react"
import Image from "next/image"
import { Search, Star, SlidersHorizontal, ChevronDown } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/landing/footer"

const skillListings = [
  {
    id: 1,
    title: "Learn JavaScript Development",
    description:
      "Full-stack web development covering React, Node.js, and modern JavaScript from an experienced senior developer.",
    avatar: "/images/avatar-js-tutor.jpg",
    instructor: "Raj M.",
    rating: 4.9,
    reviews: 1023,
    credits: 250,
    level: "Intermediate",
    status: "featured" as const,
  },
  {
    id: 2,
    title: "Get Advanced Photoshop Lessons",
    description:
      "Professional photo editing and digital art creation using the latest Photoshop tools and techniques.",
    avatar: "/images/avatar-photoshop.jpg",
    instructor: "Mei L.",
    rating: 4.8,
    reviews: 602,
    credits: 255,
    level: "Advanced",
    status: "new" as const,
  },
  {
    id: 3,
    title: "Improve Your Spoken Spanish",
    description:
      "Conversational Spanish lessons tailored to your level. Build confidence and fluency with a native speaker.",
    avatar: "/images/avatar-spanish.jpg",
    instructor: "Elena G.",
    rating: 4.8,
    reviews: 854,
    credits: 300,
    level: "Beginner",
    status: null,
  },
  {
    id: 4,
    title: "Master Data Science with Python",
    description:
      "Learn data analysis, visualization, and machine learning with hands-on Python projects and real-world datasets.",
    avatar: "/images/avatar-js-tutor.jpg",
    instructor: "Priya K.",
    rating: 4.7,
    reviews: 412,
    credits: 280,
    level: "Advanced",
    status: null,
  },
  {
    id: 5,
    title: "UI/UX Design Fundamentals",
    description:
      "Design intuitive user interfaces and craft seamless user experiences using Figma and modern design principles.",
    avatar: "/images/avatar-photoshop.jpg",
    instructor: "Chloe D.",
    rating: 4.9,
    reviews: 738,
    credits: 220,
    level: "Beginner",
    status: "featured" as const,
  },
]

const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"]

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLevel, setSelectedLevel] = useState("All Levels")
  const [priceRange, setPriceRange] = useState([50, 500])
  const [showFilters, setShowFilters] = useState(false)

  const filtered = skillListings.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLevel = selectedLevel === "All Levels" || s.level === selectedLevel
    const matchesPrice = s.credits >= priceRange[0] && s.credits <= priceRange[1]
    return matchesSearch && matchesLevel && matchesPrice
  })

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="stars-bg relative pb-8 pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="mb-2 text-4xl font-bold text-foreground lg:text-5xl">
            Discover & Apply to Skill Ads
          </h1>
          <p className="text-lg text-muted-foreground">
            Find and connect with peers offering skills you want to learn.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6">
          {/* Search bar */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search skills, peers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-border bg-card py-3 pl-12 pr-4 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </button>
              <span className="text-sm text-muted-foreground">
                {filtered.length} {"result" + (filtered.length !== 1 ? "s" : "")}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Filters sidebar */}
            <aside
              className={`w-full shrink-0 lg:w-64 ${showFilters ? "block" : "hidden lg:block"}`}
            >
              <div className="space-y-6 rounded-xl border border-border bg-card p-6">
                {/* Level filter */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                    Level
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </h3>
                  <div className="space-y-2">
                    {levels.map((level) => (
                      <label key={level} className="flex cursor-pointer items-center gap-3">
                        <input
                          type="radio"
                          name="level"
                          checked={selectedLevel === level}
                          onChange={() => setSelectedLevel(level)}
                          className="h-4 w-4 accent-primary"
                        />
                        <span className="text-sm text-secondary-foreground">{level}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                    Availability
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </h3>
                  <input
                    type="range"
                    min="1"
                    max="7"
                    defaultValue="4"
                    className="w-full accent-primary"
                  />
                  <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                    <span>1 day</span>
                    <span>7 days</span>
                  </div>
                </div>

                {/* Price range */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                    Price Range
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </h3>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                      placeholder="Min"
                    />
                    <span className="text-muted-foreground">-</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
                      placeholder="Max"
                    />
                  </div>
                </div>

                <button className="w-full rounded-lg border border-primary/30 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10">
                  Reset Filters
                </button>
              </div>
            </aside>

            {/* Listing cards */}
            <div className="flex-1 space-y-4">
              {filtered.map((listing) => (
                <SkillCard key={listing.id} listing={listing} />
              ))}

              {filtered.length === 0 && (
                <div className="rounded-xl border border-border bg-card p-12 text-center">
                  <p className="text-lg text-muted-foreground">No skills found matching your filters.</p>
                  <button
                    onClick={() => {
                      setSearchQuery("")
                      setSelectedLevel("All Levels")
                      setPriceRange([50, 500])
                    }}
                    className="mt-4 text-sm text-primary hover:underline"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

function SkillCard({
  listing,
}: {
  listing: (typeof skillListings)[number]
}) {
  return (
    <div className="group flex flex-col gap-5 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/20 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-1 items-start gap-4">
        <Image
          src={listing.avatar}
          alt={listing.instructor}
          width={48}
          height={48}
          className="shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-card-foreground">{listing.title}</h3>
            {listing.status === "featured" && (
              <span className="rounded-md bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary">
                Featured
              </span>
            )}
            {listing.status === "new" && (
              <span className="rounded-md bg-accent/15 px-2 py-0.5 text-xs font-semibold text-accent">
                New
              </span>
            )}
          </div>
          <p className="mb-2 line-clamp-2 text-sm text-muted-foreground">{listing.description}</p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-[#ffc107] text-[#ffc107]" />
              <span className="text-sm font-medium text-foreground">{listing.rating}</span>
              <span className="text-xs text-muted-foreground">({listing.reviews} reviews)</span>
            </div>
            <span className="text-xs text-muted-foreground">by {listing.instructor}</span>
            <span className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
              {listing.level}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-2">
        <span className="text-2xl font-bold text-primary">
          {listing.credits} <span className="text-sm font-normal text-muted-foreground">CR</span>
        </span>
        <button className="rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110">
          Apply
        </button>
      </div>
    </div>
  )
}
