import { Check } from "lucide-react"

const plans = [
  {
    name: "Free",
    price: "Free forever",
    cta: "Get Started",
    ctaStyle: "bg-primary text-primary-foreground hover:brightness-110",
    features: [
      "5 teacher profiles",
      "1 lesson credit",
      "Basic scheduling features",
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "+15 reward",
    cta: "Upgrade",
    ctaStyle: "bg-accent text-accent-foreground hover:brightness-110",
    features: [
      "View all teacher profiles",
      "Earn bonus credits",
      "Priority matchmaking",
      "Exclusive expert network",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "$2.9/month",
    cta: "Get Pro",
    ctaStyle: "bg-primary text-primary-foreground hover:brightness-110",
    features: [
      "Unlimited skill access",
      "Smart matching algorithms",
      "Private session channels",
      "Priority support and more",
    ],
    highlighted: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="stars-bg relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-foreground">
            Ready to Level Up Your Skills?
          </h2>
          <p className="text-lg text-muted-foreground">
            Join PeerSkillz today!
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-xl border p-8 transition-all ${
                plan.highlighted
                  ? "border-accent bg-accent/5 shadow-[0_0_40px_-12px] shadow-accent/20"
                  : "border-border bg-card"
              }`}
            >
              <h3 className="mb-2 text-2xl font-bold text-foreground">{plan.name}</h3>
              <p className="mb-6 text-lg text-muted-foreground">{plan.price}</p>
              <ul className="mb-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-secondary-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`rounded-lg px-6 py-3 text-center text-sm font-semibold transition-all ${plan.ctaStyle}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
