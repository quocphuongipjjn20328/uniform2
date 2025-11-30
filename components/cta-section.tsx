"use client"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

interface CtaSectionProps {
  variant?: "default" | "final"
}

export function CtaSection({ variant = "default" }: CtaSectionProps) {
  if (variant === "final") {
    return (
      <section className="py-12 md:py-20 bg-gradient-to-br from-primary via-purple-900 to-indigo-950 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              <span>{"Limited Time Offer"}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-balance mb-6">{"Start Playing Chicken Road 2 Today"}</h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed mb-8 text-pretty">
              {"Join thousands of Pakistani players and claim your 150% welcome bonus up to ₨50,000"}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8"
                onClick={() => window.location.href = "/play"}
              >
                {"Play Now"}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 hover:bg-primary-foreground/10 text-primary-foreground bg-transparent text-lg px-8"
                onClick={() => window.location.href = "/play"}
              >
                {"View Demo"}
              </Button>
            </div>
            <p className="text-sm text-primary-foreground/70 mt-6">{"18+ only. Gamble responsibly. T&Cs apply."}</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 md:py-16 bg-accent text-accent-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Ready to Experience Chicken Road 2?"}</h2>
          <p className="text-lg md:text-xl leading-relaxed mb-8 text-pretty opacity-90">
            {"Claim your welcome bonus and start playing in minutes"}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            onClick={() => window.location.href = "/play"}>
              {"Get Started Now"}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-accent-foreground/30 hover:bg-accent-foreground/10 bg-transparent"
              onClick={() => window.location.href = "/play"}
            >
              {"Try Free Demo"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
