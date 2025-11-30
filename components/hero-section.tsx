"use client"
import { Button } from "@/components/ui/button"
import { Sparkles, TrendingUp, Play } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-purple-900 to-indigo-950 text-primary-foreground">
      <div className="absolute inset-0 bg-[url('/abstract-gaming-pattern.png')] opacity-10 bg-cover bg-center" />

      <div className="container relative mx-auto px-4 py-12 md:py-20 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="space-y-6 text-balance">

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              {"Chicken Road 2: Best Crash Game in Pakistan"}
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed">
              {
                "Discover everything about Chicken Road 2, the thrilling crash game taking Pakistan by storm. Learn strategies, gameplay mechanics, and where to play safely."
              }
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
              onClick={() => window.location.href = "/play"}>
                <TrendingUp className="mr-2 h-5 w-5" />
                {"Play Now"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 hover:bg-primary-foreground/10 text-primary-foreground bg-transparent"
                onClick={() => window.location.href = "/play"}
              >
                <Play className="mr-2 h-5 w-5" />
                {"Watch Demo"}
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 pt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-400" />
                <span>{"RTP: 95.5%"}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-yellow-400" />
                <span>{"High Volatility"}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-400" />
                <span>{"Max Win: ₨3,608,855"}</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-4 border-primary-foreground/20">
              <Image
                src="/baner.webp"
                alt="Chicken Road 2 Game Screenshot"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-accent text-accent-foreground px-6 py-4 rounded-xl shadow-lg font-bold text-lg">
              {"⭐ 4.8/5 Rating"}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
