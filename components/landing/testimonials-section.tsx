import Image from "next/image"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sara R.",
    role: "Graphic Designer",
    avatar: "/images/avatar-sara.jpg",
    quote: "Amazing platform for skill exchange.",
    detail:
      "I have been using PeerSkillz for 6 months and it has transformed how I learn new skills. The credit system is fair and motivating.",
    rating: 5,
  },
  {
    name: "Alex T.",
    role: "Web Developer",
    avatar: "/images/avatar-alex.jpg",
    quote: "Great experience, learned so much!",
    detail:
      "I was skeptical at first but the quality of experts on PeerSkillz blew me away. I learned React and advanced JavaScript in weeks.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
          Trusted by Learners & Experts
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-xl border border-border bg-card p-8"
            >
              <div className="mb-4 flex items-center gap-4">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={56}
                  height={56}
                  className="rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-card-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#ffc107] text-[#ffc107]" />
                ))}
              </div>
              <p className="mb-2 text-lg font-semibold text-card-foreground">
                {`"${t.quote}"`}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">{t.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
