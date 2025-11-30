"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function HowToPlay() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"How to Play Chicken Road 2"}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            {"Follow these simple steps to start playing and winning"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
          <Card className="relative overflow-hidden">
            <div className="absolute top-4 left-4 h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
              {"1"}
            </div>
            <CardContent className="pt-20 pb-6">
              <h3 className="text-xl font-bold mb-3">{"Place Your Bet"}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {"Choose your bet amount from ₨10 to ₨18,500 before the round starts"}
              </p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute top-4 left-4 h-12 w-12 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xl font-bold">
              {"2"}
            </div>
            <CardContent className="pt-20 pb-6">
              <h3 className="text-xl font-bold mb-3">{"Watch the Multiplier"}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {"The chicken starts crossing and the multiplier increases from 1x upward"}
              </p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute top-4 left-4 h-12 w-12 rounded-full bg-chart-1 text-white flex items-center justify-center text-xl font-bold">
              {"3"}
            </div>
            <CardContent className="pt-20 pb-6">
              <h3 className="text-xl font-bold mb-3">{"Cash Out in Time"}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {"Click cashout before the crash to win your bet × current multiplier"}
              </p>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden">
            <div className="absolute top-4 left-4 h-12 w-12 rounded-full bg-chart-2 text-white flex items-center justify-center text-xl font-bold">
              {"4"}
            </div>
            <CardContent className="pt-20 pb-6">
              <h3 className="text-xl font-bold mb-3">{"Collect Winnings"}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {"Your winnings are instantly added to your account balance"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12 border-2">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center text-balance">
              {"Pro Tips for Winning at Chicken Road 2"}
            </h3>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold">
                  {"💡"}
                </div>
                <div>
                  <p className="font-semibold mb-1">{"Start with Small Bets"}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {"Learn the game mechanics with smaller amounts before increasing your stakes"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold">
                  {"📊"}
                </div>
                <div>
                  <p className="font-semibold mb-1">{"Use Auto-Cashout"}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {"Set automatic cashout at 2x-3x for consistent, safer wins"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold">
                  {"⚖️"}
                </div>
                <div>
                  <p className="font-semibold mb-1">{"Manage Your Bankroll"}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {"Never bet more than 5% of your total balance on a single round"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 font-bold">
                  {"🎯"}
                </div>
                <div>
                  <p className="font-semibold mb-1">{"Know When to Stop"}</p>
                  <p className="text-muted-foreground leading-relaxed">
                    {"Set win and loss limits before you start playing and stick to them"}
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button size="lg" className="font-semibold"
              onClick={() => window.location.href = "/play"}>
                <Play className="mr-2 h-5 w-5" />
                {"Start Playing Now"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
