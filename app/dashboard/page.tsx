import {
  TrendingUp,
  Users,
  BookOpen,
  Coins,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Star,
} from "lucide-react"
import Image from "next/image"

const stats = [
  {
    label: "Credits Earned",
    value: "890",
    change: "+12%",
    positive: true,
    icon: Coins,
  },
  {
    label: "Sessions Completed",
    value: "47",
    change: "+8%",
    positive: true,
    icon: BookOpen,
  },
  {
    label: "Active Students",
    value: "12",
    change: "+3",
    positive: true,
    icon: Users,
  },
  {
    label: "Average Rating",
    value: "4.9",
    change: "+0.1",
    positive: true,
    icon: Star,
  },
]

const upcomingSessions = [
  {
    title: "React Hooks Deep Dive",
    student: "Sara R.",
    avatar: "/images/avatar-sara.jpg",
    time: "Today, 3:00 PM",
    credits: 45,
  },
  {
    title: "TypeScript Generics",
    student: "Alex T.",
    avatar: "/images/avatar-alex.jpg",
    time: "Tomorrow, 10:00 AM",
    credits: 50,
  },
  {
    title: "Node.js REST API",
    student: "Mei L.",
    avatar: "/images/avatar-photoshop.jpg",
    time: "Feb 27, 2:00 PM",
    credits: 40,
  },
]

const achievements = [
  { title: "First Session", description: "Completed your first teaching session", unlocked: true },
  { title: "Top Rated", description: "Maintained 4.8+ rating for 30 days", unlocked: true },
  { title: "Centurion", description: "Complete 100 sessions", unlocked: false, progress: 47 },
  { title: "Credit Master", description: "Earn 2,000 credits", unlocked: false, progress: 62 },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-card p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <span
                className={`flex items-center gap-1 text-xs font-medium ${
                  stat.positive ? "text-primary" : "text-destructive"
                }`}
              >
                {stat.positive ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upcoming sessions */}
        <div className="rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h3 className="flex items-center gap-2 font-bold text-card-foreground">
              <Calendar className="h-4 w-4 text-primary" />
              Upcoming Sessions
            </h3>
            <button className="text-xs text-primary hover:underline">View All</button>
          </div>
          <div className="divide-y divide-border">
            {upcomingSessions.map((session) => (
              <div key={session.title} className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-3">
                  <Image
                    src={session.avatar}
                    alt={session.student}
                    width={40}
                    height={40}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <p className="font-medium text-card-foreground">{session.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {session.student} &middot; {session.time}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold text-primary">{session.credits} CR</span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h3 className="flex items-center gap-2 font-bold text-card-foreground">
              <TrendingUp className="h-4 w-4 text-primary" />
              Achievements
            </h3>
            <button className="text-xs text-primary hover:underline">View All</button>
          </div>
          <div className="divide-y divide-border">
            {achievements.map((a) => (
              <div key={a.title} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="font-medium text-card-foreground">{a.title}</p>
                  <p className="text-xs text-muted-foreground">{a.description}</p>
                </div>
                {a.unlocked ? (
                  <span className="rounded-md bg-primary/15 px-2.5 py-1 text-xs font-semibold text-primary">
                    Unlocked
                  </span>
                ) : (
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-20 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${a.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{a.progress}%</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <button className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 text-left transition-all hover:border-primary/30">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-semibold text-card-foreground">Create Listing</p>
            <p className="text-xs text-muted-foreground">Share a new skill</p>
          </div>
        </button>
        <button className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 text-left transition-all hover:border-primary/30">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <Users className="h-5 w-5 text-accent" />
          </div>
          <div>
            <p className="font-semibold text-card-foreground">Find Experts</p>
            <p className="text-xs text-muted-foreground">Browse the marketplace</p>
          </div>
        </button>
        <button className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 text-left transition-all hover:border-primary/30">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ffc107]/10">
            <Coins className="h-5 w-5 text-[#ffc107]" />
          </div>
          <div>
            <p className="font-semibold text-card-foreground">Buy Credits</p>
            <p className="text-xs text-muted-foreground">Top up your wallet</p>
          </div>
        </button>
      </div>
    </div>
  )
}
