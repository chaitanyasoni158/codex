import { Coins, Users, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Coins,
    title: "Earn Credits",
    description:
      "Earn credits by sharing your expertise. Teach coding, design, languages, or any skill — and get rewarded for every session.",
  },
  {
    icon: Users,
    title: "Find Experts",
    description:
      "Browse a diverse pool of talented and vetted peers. Find the perfect match for any skill you want to learn.",
  },
  {
    icon: TrendingUp,
    title: "Grow Your Skills",
    description:
      "Choose from trusted experts in any discipline. Track your progress and build a portfolio of learned skills over time.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:bg-card/80"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-card-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
