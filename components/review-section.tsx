import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, Shield, Zap, Users } from "lucide-react"

export function ReviewSection() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Why Chicken Road 2 Stands Out"}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            {"Our comprehensive review covers everything you need to know about this exciting crash game"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">{"Exciting Gameplay"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {"Fast-paced crash game mechanics with multipliers up to 100x your bet"}
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="text-xl">{"Provably Fair"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {"Transparent and verifiable game outcomes ensure fair play for all"}
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-chart-1/10 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-chart-1" />
              </div>
              <CardTitle className="text-xl">{"Instant Cashout"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {"Cash out anytime before the crash to secure your winnings instantly"}
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-chart-2" />
              </div>
              <CardTitle className="text-xl">{"Popular in Pakistan"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {"Thousands of Pakistani players enjoy Chicken Road 2 daily"}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-card rounded-2xl p-8 md:p-12 border-2">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-balance">
                {"Our Expert Review of Chicken Road 2"}
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  {
                    "Chicken Road 2 is an enhanced version of the popular crash game, offering improved graphics and higher payout potential. Released in April 2024 by InOut Games, it has quickly become a favorite among Pakistani players."
                  }
                </p>
                <p>
                  {
                    "The game features a simple yet addictive mechanic: watch the chicken cross the road while the multiplier increases. Cash out before the chicken gets hit to win your bet multiplied by the current value. The longer you wait, the higher the risk and reward."
                  }
                </p>
                <p>
                  {
                    "With an RTP of 95.5% and maximum wins up to ₨3,608,855, Chicken Road 2 offers excellent value for both casual and serious players. The mobile-optimized interface ensures smooth gameplay on any device."
                  }
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-background rounded-xl p-6 border">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">{"Graphics & Design"}</span>
                  <span className="text-primary font-bold">{"9/10"}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: "90%" }} />
                </div>
              </div>

              <div className="bg-background rounded-xl p-6 border">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">{"Gameplay Experience"}</span>
                  <span className="text-primary font-bold">{"9.5/10"}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: "95%" }} />
                </div>
              </div>

              <div className="bg-background rounded-xl p-6 border">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">{"Mobile Optimization"}</span>
                  <span className="text-primary font-bold">{"10/10"}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: "100%" }} />
                </div>
              </div>

              <div className="bg-background rounded-xl p-6 border">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold">{"Value for Money"}</span>
                  <span className="text-primary font-bold">{"8.5/10"}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: "85%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
