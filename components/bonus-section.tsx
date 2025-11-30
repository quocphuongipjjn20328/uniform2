"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Gift, Percent, TrendingUp, Zap } from "lucide-react"

export function BonusSection() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Available Bonuses & Promotions"}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            {"Boost your gameplay with exclusive bonuses for Pakistani players"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
          <Card className="border-2 border-accent bg-gradient-to-br from-accent/5 to-accent/10">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
                <Gift className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="text-xl">{"Welcome Bonus"}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent mb-2">{"150%"}</div>
              <p className="text-muted-foreground leading-relaxed mb-4">{"Up to ₨50,000 on your first deposit"}</p>
              <Button size="sm" className="w-full" onClick={() => window.location.href = "/play"}>
                {"Claim Bonus"}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Percent className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">{"Cashback"}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary mb-2">{"10%"}</div>
              <p className="text-muted-foreground leading-relaxed mb-4">{"Weekly cashback on losses"}</p>
              <Button size="sm" variant="outline" className="w-full bg-transparent" onClick={() => window.location.href = "/play"}>
                {"Learn More"}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-chart-1/10 flex items-center justify-center mb-4">
                <TrendingUp className="h-6 w-6 text-chart-1" />
              </div>
              <CardTitle className="text-xl">{"Reload Bonus"}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-chart-1 mb-2">{"50%"}</div>
              <p className="text-muted-foreground leading-relaxed mb-4">{"Every Friday on deposits"}</p>
              <Button size="sm" variant="outline" className="w-full bg-transparent" onClick={() => window.location.href = "/play"}>
                {"Learn More"}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-chart-2" />
              </div>
              <CardTitle className="text-xl">{"VIP Program"}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-chart-2 mb-2">{"5x"}</div>
              <p className="text-muted-foreground leading-relaxed mb-4">{"Rewards and exclusive perks"}</p>
              <Button size="sm" variant="outline" className="w-full bg-transparent" onClick={() => window.location.href = "/play"}>
                {"Learn More"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="bg-card rounded-2xl p-8 border-2">
          <h3 className="text-2xl font-bold mb-6">{"Bonus Terms & Conditions"}</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="font-semibold mb-3 text-lg">{"Welcome Bonus Details"}</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">{"•"}</span>
                  <span>{"Minimum deposit: ₨500"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">{"•"}</span>
                  <span>{"Wagering requirement: 30x bonus amount"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">{"•"}</span>
                  <span>{"Maximum bonus: ₨50,000"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">{"•"}</span>
                  <span>{"Valid for 30 days after activation"}</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-lg">{"General Terms"}</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">{"•"}</span>
                  <span>{"Available to Pakistani residents only"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">{"•"}</span>
                  <span>{"One bonus per player/household"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">{"•"}</span>
                  <span>{"Players must be 18+ years old"}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">{"•"}</span>
                  <span>{"Full T&Cs apply, see website"}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
