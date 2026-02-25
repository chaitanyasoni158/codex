import Image from "next/image"
import { Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="stars-bg relative overflow-hidden pb-20 pt-32">
      {/* Subtle gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0f1229]/80 via-transparent to-background" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 lg:flex-row lg:items-center lg:gap-16">
        {/* Left content */}
        <div className="flex-1 space-y-8">
          <h1 className="text-balance text-5xl font-bold leading-tight tracking-tight text-foreground lg:text-6xl">
            Learn Skills, Share Skills.{" "}
            <span className="text-primary">Earn Credits.</span>
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
            Exchange skills with peers and grow together. Teach what you know, learn what you need, and build your reputation in our credit-powered community.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/dashboard"
              className="rounded-lg bg-primary px-7 py-3 text-base font-semibold text-primary-foreground transition-all hover:brightness-110"
            >
              Get Started
            </a>
            <a
              href="#"
              className="flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-base font-medium text-foreground transition-all hover:bg-secondary"
            >
              <Play className="h-4 w-4" />
              Watch Demo
            </a>
          </div>
        </div>

        {/* Right illustration */}
        <div className="flex-1">
          <div className="relative mx-auto max-w-lg">
            <div className="absolute -inset-4 rounded-3xl bg-accent/10 blur-3xl" />
            <Image
              src="/images/hero-illustration.jpg"
              alt="People collaborating and exchanging skills"
              width={560}
              height={400}
              className="relative rounded-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
