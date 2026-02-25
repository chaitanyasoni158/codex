"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Star,
  MapPin,
  Calendar,
  Award,
  CheckCircle2,
  Clock,
  MessageSquare,
} from "lucide-react"

const skills = [
  { name: "React Development", level: "Advanced", rate: 45 },
  { name: "UI/UX Design", level: "Intermediate", rate: 35 },
  { name: "TypeScript", level: "Advanced", rate: 50 },
  { name: "Node.js", level: "Intermediate", rate: 40 },
]

const requestedSkills = [
  { name: "Mobile Development (Flutter)", priority: "High" },
  { name: "Machine Learning Basics", priority: "Medium" },
]

const reviews = [
  {
    name: "Sara R.",
    avatar: "/images/avatar-sara.jpg",
    rating: 5,
    date: "2 weeks ago",
    text: "Fantastic React tutor! Explained complex hooks in a way that finally clicked. Highly recommend.",
  },
  {
    name: "Alex T.",
    avatar: "/images/avatar-alex.jpg",
    rating: 5,
    date: "1 month ago",
    text: "Great at breaking down TypeScript concepts. Patient and thorough. Will book again!",
  },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"offered" | "requested" | "reviews">("offered")

  return (
    <div className="space-y-6">
      {/* Profile header */}
      <div className="rounded-xl border border-border bg-card p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start">
          <div className="relative">
            <Image
              src="/images/avatar-js-tutor.jpg"
              alt="Raj M."
              width={96}
              height={96}
              className="rounded-2xl object-cover"
            />
            <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-card bg-primary">
              <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
            </div>
          </div>

          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold text-card-foreground">Raj M.</h1>
              <span className="rounded-md bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
                Verified Expert
              </span>
            </div>
            <p className="mb-3 text-muted-foreground">
              Senior Full-Stack Developer with 8+ years of experience. Passionate about teaching and sharing knowledge.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" /> San Francisco, CA
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> Joined Jan 2024
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> 120+ sessions
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110">
              Book Session
            </button>
            <button className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary">
              <MessageSquare className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6 md:grid-cols-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">4.9</p>
            <p className="text-xs text-muted-foreground">Rating</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">98%</p>
            <p className="text-xs text-muted-foreground">Completion</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">1,240</p>
            <p className="text-xs text-muted-foreground">Credits Earned</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">47</p>
            <p className="text-xs text-muted-foreground">Students</p>
          </div>
        </div>
      </div>

      {/* Trust badges */}
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2">
          <Award className="h-4 w-4 text-[#ffc107]" />
          <span className="text-sm font-medium text-card-foreground">Top Rated</span>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-card-foreground">Identity Verified</span>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2">
          <Star className="h-4 w-4 text-accent" />
          <span className="text-sm font-medium text-card-foreground">150+ Reviews</span>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex gap-1 rounded-xl border border-border bg-card p-1">
        {(["offered", "requested", "reviews"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
              activeTab === tab
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab === "offered" ? "Skills Offered" : tab === "requested" ? "Skills Requested" : "Reviews"}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "offered" && (
        <div className="space-y-3">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-5"
            >
              <div>
                <h3 className="font-semibold text-card-foreground">{skill.name}</h3>
                <span
                  className={`mt-1 inline-block rounded-md px-2 py-0.5 text-xs font-medium ${
                    skill.level === "Advanced"
                      ? "bg-primary/15 text-primary"
                      : "bg-accent/15 text-accent"
                  }`}
                >
                  {skill.level}
                </span>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-primary">{skill.rate}</p>
                <p className="text-xs text-muted-foreground">CR / hour</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "requested" && (
        <div className="space-y-3">
          {requestedSkills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-5"
            >
              <h3 className="font-semibold text-card-foreground">{skill.name}</h3>
              <span
                className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                  skill.priority === "High"
                    ? "bg-destructive/15 text-destructive"
                    : "bg-[#ffc107]/15 text-[#ffc107]"
                }`}
              >
                {skill.priority}
              </span>
            </div>
          ))}
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.name} className="rounded-xl border border-border bg-card p-6">
              <div className="mb-3 flex items-center gap-3">
                <Image
                  src={review.avatar}
                  alt={review.name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-card-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.date}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#ffc107] text-[#ffc107]" />
                  ))}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{review.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
