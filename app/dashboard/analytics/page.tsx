"use client"

import {
  TrendingUp,
  Users,
  DollarSign,
  Star,
  Calendar,
  BookOpen,
  Target,
  Award,
} from "lucide-react"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts"

const monthlyData = [
  { month: "Aug", earnings: 320, sessions: 8, students: 5 },
  { month: "Sep", earnings: 450, sessions: 12, students: 7 },
  { month: "Oct", earnings: 380, sessions: 10, students: 6 },
  { month: "Nov", earnings: 520, sessions: 15, students: 9 },
  { month: "Dec", earnings: 480, sessions: 13, students: 8 },
  { month: "Jan", earnings: 610, sessions: 18, students: 11 },
  { month: "Feb", earnings: 550, sessions: 16, students: 10 },
]

const weeklyData = [
  { day: "Mon", sessions: 2, hours: 3 },
  { day: "Tue", sessions: 3, hours: 4.5 },
  { day: "Wed", sessions: 1, hours: 1.5 },
  { day: "Thu", sessions: 4, hours: 6 },
  { day: "Fri", sessions: 2, hours: 3 },
  { day: "Sat", sessions: 3, hours: 4.5 },
  { day: "Sun", sessions: 1, hours: 1.5 },
]

const subjectData = [
  { subject: "React", sessions: 12, earnings: 540 },
  { subject: "TypeScript", sessions: 8, earnings: 400 },
  { subject: "UI/UX", sessions: 6, earnings: 210 },
  { subject: "Node.js", sessions: 5, earnings: 200 },
  { subject: "Python", sessions: 3, earnings: 120 },
]

const chartConfig = {
  earnings: {
    label: "Earnings",
    color: "hsl(var(--primary))",
  },
  sessions: {
    label: "Sessions",
    color: "hsl(var(--accent))",
  },
  students: {
    label: "Students",
    color: "hsl(var(--muted-foreground))",
  },
  hours: {
    label: "Hours",
    color: "hsl(var(--destructive))",
  },
}

export default function AnalyticsPage() {
  const totalEarnings = 3310
  const totalSessions = 92
  const totalStudents = 23
  const averageRating = 4.9
  const completionRate = 98

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-card-foreground">Analytics</h1>
        <div className="text-sm text-muted-foreground">
          Last 7 months overview
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
            <span className="flex items-center gap-1 text-xs font-medium text-primary">
              <TrendingUp className="h-3 w-3" />
              +12%
            </span>
          </div>
          <p className="text-2xl font-bold text-card-foreground">{totalEarnings.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground">Total Earnings (CR)</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
              <BookOpen className="h-5 w-5 text-accent" />
            </div>
            <span className="flex items-center gap-1 text-xs font-medium text-primary">
              <TrendingUp className="h-3 w-3" />
              +8%
            </span>
          </div>
          <p className="text-2xl font-bold text-card-foreground">{totalSessions}</p>
          <p className="text-xs text-muted-foreground">Total Sessions</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ffc107]/10">
              <Users className="h-5 w-5 text-[#ffc107]" />
            </div>
            <span className="flex items-center gap-1 text-xs font-medium text-primary">
              <TrendingUp className="h-3 w-3" />
              +15%
            </span>
          </div>
          <p className="text-2xl font-bold text-card-foreground">{totalStudents}</p>
          <p className="text-xs text-muted-foreground">Unique Students</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
              <Star className="h-5 w-5 text-green-700" />
            </div>
            <span className="flex items-center gap-1 text-xs font-medium text-primary">
              <TrendingUp className="h-3 w-3" />
              +0.1
            </span>
          </div>
          <p className="text-2xl font-bold text-card-foreground">{averageRating}</p>
          <p className="text-xs text-muted-foreground">Average Rating</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Trends */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-card-foreground">Monthly Trends</h3>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Area
                type="monotone"
                dataKey="earnings"
                stackId="1"
                stroke="var(--color-earnings)"
                fill="var(--color-earnings)"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="sessions"
                stackId="2"
                stroke="var(--color-sessions)"
                fill="var(--color-sessions)"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ChartContainer>
        </div>

        {/* Weekly Activity */}
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-card-foreground">Weekly Activity</h3>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="sessions" fill="var(--color-sessions)" />
              <Bar dataKey="hours" fill="var(--color-hours)" />
            </BarChart>
          </ChartContainer>
        </div>
      </div>

      {/* Subject Performance */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-card-foreground">Subject Performance</h3>
        <div className="space-y-4">
          {subjectData.map((subject) => (
            <div key={subject.subject} className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-card-foreground">{subject.subject}</span>
                  <span className="text-sm text-muted-foreground">
                    {subject.sessions} sessions • {subject.earnings} CR
                  </span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${(subject.sessions / Math.max(...subjectData.map(s => s.sessions))) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-5 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mx-auto mb-3">
            <Target className="h-6 w-6 text-primary" />
          </div>
          <p className="text-2xl font-bold text-card-foreground">{completionRate}%</p>
          <p className="text-xs text-muted-foreground">Completion Rate</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 mx-auto mb-3">
            <Calendar className="h-6 w-6 text-accent" />
          </div>
          <p className="text-2xl font-bold text-card-foreground">4.2</p>
          <p className="text-xs text-muted-foreground">Avg Sessions/Month</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 mx-auto mb-3">
            <Award className="h-6 w-6 text-green-700" />
          </div>
          <p className="text-2xl font-bold text-card-foreground">15</p>
          <p className="text-xs text-muted-foreground">5-Star Reviews</p>
        </div>
      </div>
    </div>
  )
}