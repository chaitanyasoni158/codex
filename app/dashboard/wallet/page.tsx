"use client"

import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Lock,
  TrendingUp,
  CreditCard,
} from "lucide-react"

const transactions = [
  {
    id: 1,
    type: "earned" as const,
    title: "React Tutoring Session",
    counterparty: "Sara R.",
    amount: 45,
    date: "Feb 24, 2026",
    status: "completed" as const,
  },
  {
    id: 2,
    type: "spent" as const,
    title: "Spanish Lesson",
    counterparty: "Elena G.",
    amount: 30,
    date: "Feb 22, 2026",
    status: "completed" as const,
  },
  {
    id: 3,
    type: "escrow" as const,
    title: "UI/UX Design Session",
    counterparty: "Chloe D.",
    amount: 35,
    date: "Feb 20, 2026",
    status: "pending" as const,
  },
  {
    id: 4,
    type: "earned" as const,
    title: "TypeScript Workshop",
    counterparty: "Alex T.",
    amount: 50,
    date: "Feb 18, 2026",
    status: "completed" as const,
  },
  {
    id: 5,
    type: "escrow" as const,
    title: "Python Data Science",
    counterparty: "Priya K.",
    amount: 40,
    date: "Feb 15, 2026",
    status: "locked" as const,
  },
  {
    id: 6,
    type: "spent" as const,
    title: "Photoshop Lessons",
    counterparty: "Mei L.",
    amount: 25,
    date: "Feb 12, 2026",
    status: "completed" as const,
  },
]

export default function WalletPage() {
  const balance = 1240
  const earned = 890
  const spent = 320
  const escrow = 75

  return (
    <div className="space-y-6">
      {/* Balance card */}
      <div className="relative overflow-hidden rounded-xl border border-border bg-card p-8">
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-primary/5 blur-3xl" />
        <div className="relative">
          <div className="mb-1 flex items-center gap-2 text-sm text-muted-foreground">
            <Wallet className="h-4 w-4" />
            Total Balance
          </div>
          <p className="mb-6 text-5xl font-bold tracking-tight text-foreground">
            {balance.toLocaleString()}{" "}
            <span className="text-lg font-normal text-primary">CR</span>
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-secondary/50 p-4">
              <div className="mb-1 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/15">
                  <ArrowDownLeft className="h-3.5 w-3.5 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground">Earned</span>
              </div>
              <p className="text-xl font-bold text-foreground">{earned} CR</p>
            </div>

            <div className="rounded-lg border border-border bg-secondary/50 p-4">
              <div className="mb-1 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-destructive/15">
                  <ArrowUpRight className="h-3.5 w-3.5 text-destructive" />
                </div>
                <span className="text-xs text-muted-foreground">Spent</span>
              </div>
              <p className="text-xl font-bold text-foreground">{spent} CR</p>
            </div>

            <div className="rounded-lg border border-border bg-secondary/50 p-4">
              <div className="mb-1 flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#ffc107]/15">
                  <Lock className="h-3.5 w-3.5 text-[#ffc107]" />
                </div>
                <span className="text-xs text-muted-foreground">In Escrow</span>
              </div>
              <p className="text-xl font-bold text-foreground">{escrow} CR</p>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110">
              <CreditCard className="h-4 w-4" />
              Buy Credits
            </button>
            <button className="flex items-center gap-2 rounded-lg border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary">
              <TrendingUp className="h-4 w-4" />
              View Analytics
            </button>
          </div>
        </div>
      </div>

      {/* Transaction history */}
      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-bold text-card-foreground">Transaction History</h2>
          <button className="text-sm text-primary hover:underline">View All</button>
        </div>

        <div className="divide-y divide-border">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between px-6 py-4">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    tx.type === "earned"
                      ? "bg-primary/15"
                      : tx.type === "spent"
                        ? "bg-destructive/15"
                        : "bg-[#ffc107]/15"
                  }`}
                >
                  {tx.type === "earned" ? (
                    <ArrowDownLeft
                      className={`h-4 w-4 ${
                        tx.type === "earned" ? "text-primary" : ""
                      }`}
                    />
                  ) : tx.type === "spent" ? (
                    <ArrowUpRight className="h-4 w-4 text-destructive" />
                  ) : (
                    <Lock className="h-4 w-4 text-[#ffc107]" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-card-foreground">{tx.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {tx.counterparty} &middot; {tx.date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                    tx.status === "completed"
                      ? "bg-primary/15 text-primary"
                      : tx.status === "pending"
                        ? "bg-[#ffc107]/15 text-[#ffc107]"
                        : "bg-destructive/15 text-destructive"
                  }`}
                >
                  {tx.status === "completed"
                    ? "Completed"
                    : tx.status === "pending"
                      ? "Pending"
                      : "Locked"}
                </span>
                <span
                  className={`text-lg font-bold ${
                    tx.type === "earned"
                      ? "text-primary"
                      : tx.type === "spent"
                        ? "text-destructive"
                        : "text-[#ffc107]"
                  }`}
                >
                  {tx.type === "earned" ? "+" : tx.type === "spent" ? "-" : ""}
                  {tx.amount} CR
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
