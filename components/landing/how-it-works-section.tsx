import Image from "next/image"
import { Coins } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Coins,
    title: "Earn Credits",
    description:
      "Create your profile, list your skills, and start earning credits by teaching others what you know best.",
    image: "/images/step-1.jpg",
  },
  {
    number: "02",
    title: "Connect & Learn",
    description:
      "Your profile is searchable by all members. Students browse your skills, apply, and schedule sessions at your convenience.",
    image: "/images/step-2.jpg",
  },
  {
    number: "03",
    title: "Grow Together",
    description:
      "Complete your sessions and build your reputation. Earn badges, gain trust, and level up your expertise.",
    image: "/images/step-3.jpg",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="stars-bg relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-foreground">
            How PeerSkillz Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Find and connect with peers offering skills you want to learn.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="space-y-5">
              {step.icon && (
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <step.icon className="h-5 w-5 text-primary" />
                </div>
              )}
              <div className="overflow-hidden rounded-xl border border-border">
                <Image
                  src={step.image}
                  alt={step.title}
                  width={400}
                  height={240}
                  className="h-48 w-full object-cover"
                />
              </div>
              <div>
                <h3 className="mb-2 text-lg font-bold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
