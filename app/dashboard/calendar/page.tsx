"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, User } from "lucide-react"

const sessions = [
  {
    id: 1,
    title: "React Development Mastery",
    student: "Sara R.",
    date: "2026-02-25",
    time: "3:00 PM",
    duration: 1,
    status: "confirmed",
  },
  {
    id: 2,
    title: "TypeScript for Beginners",
    student: "Alex T.",
    date: "2026-02-26",
    time: "10:00 AM",
    duration: 1.5,
    status: "confirmed",
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    student: "Mei L.",
    date: "2026-02-27",
    time: "2:00 PM",
    duration: 1.5,
    status: "confirmed",
  },
  {
    id: 4,
    title: "Node.js Backend Development",
    student: "Jordan K.",
    date: "2026-02-28",
    time: "6:00 PM",
    duration: 1,
    status: "pending",
  },
]

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const currentYear = currentDate.getFullYear()
  const currentMonth = currentDate.getMonth()

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1)
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0)
  const startDate = new Date(firstDayOfMonth)
  startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay())

  const endDate = new Date(lastDayOfMonth)
  endDate.setDate(endDate.getDate() + (6 - lastDayOfMonth.getDay()))

  const calendarDays = []
  const day = new Date(startDate)

  while (day <= endDate) {
    calendarDays.push(new Date(day))
    day.setDate(day.getDate() + 1)
  }

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentYear, currentMonth + direction, 1))
  }

  const getSessionsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0]
    return sessions.filter(session => session.date === dateString)
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentMonth
  }

  const upcomingSessions = sessions
    .filter(session => new Date(session.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-card-foreground">Calendar</h1>
        <div className="text-sm text-muted-foreground">
          {sessions.filter(s => s.status === "confirmed").length} confirmed sessions
        </div>
      </div>

      {/* Calendar Header */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-card-foreground">
            {monthNames[currentMonth]} {currentYear}
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => navigateMonth(-1)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => navigateMonth(1)}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day) => (
            <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((date, index) => {
            const daySessions = getSessionsForDate(date)
            const isSelected = selectedDate === date.toISOString().split('T')[0]

            return (
              <div
                key={index}
                onClick={() => setSelectedDate(date.toISOString().split('T')[0])}
                className={`min-h-[80px] p-2 border border-border rounded-lg cursor-pointer transition-all hover:border-primary/30 ${
                  isToday(date) ? 'bg-primary/10 border-primary/30' : 'bg-card'
                } ${isSelected ? 'border-primary bg-primary/5' : ''} ${
                  !isCurrentMonth(date) ? 'text-muted-foreground' : ''
                }`}
              >
                <div className="text-sm font-medium mb-1">
                  {date.getDate()}
                </div>
                <div className="space-y-1">
                  {daySessions.slice(0, 2).map((session) => (
                    <div
                      key={session.id}
                      className={`text-xs p-1 rounded truncate ${
                        session.status === 'confirmed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {session.time} - {session.student}
                    </div>
                  ))}
                  {daySessions.length > 2 && (
                    <div className="text-xs text-muted-foreground">
                      +{daySessions.length - 2} more
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Upcoming Sessions */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h3 className="flex items-center gap-2 font-bold text-card-foreground">
            <CalendarIcon className="h-4 w-4 text-primary" />
            Upcoming Sessions
          </h3>
        </div>
        <div className="divide-y divide-border">
          {upcomingSessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  session.status === 'confirmed' ? 'bg-green-100' : 'bg-yellow-100'
                }`}>
                  <User className={`h-5 w-5 ${
                    session.status === 'confirmed' ? 'text-green-700' : 'text-yellow-700'
                  }`} />
                </div>
                <div>
                  <p className="font-medium text-card-foreground">{session.title}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-2">
                    <User className="h-3 w-3" />
                    {session.student}
                    <Clock className="h-3 w-3 ml-2" />
                    {new Date(session.date).toLocaleDateString()} at {session.time} ({session.duration}h)
                  </p>
                </div>
              </div>
              <span
                className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                  session.status === 'confirmed'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                {session.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}