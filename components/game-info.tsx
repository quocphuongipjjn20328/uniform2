import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export function GameInfo() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Game Specifications & Details"}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            {"Everything you need to know about Chicken Road 2 technical details"}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{"Technical Information"}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{"Provider"}</p>
                  <p className="font-semibold">{"InOut Games"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{"Release Date"}</p>
                  <p className="font-semibold">{"April 2025"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{"Game Type"}</p>
                  <p className="font-semibold">{"Crash Game"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{"RTP"}</p>
                  <p className="font-semibold">{"95.5%"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{"Volatility"}</p>
                  <p className="font-semibold">{"High"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{"Max Win"}</p>
                  <p className="font-semibold">{"₨3,608,855"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{"Min Bet"}</p>
                  <p className="font-semibold">{"₨10"}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{"Max Bet"}</p>
                  <p className="font-semibold">{"₨18,500"}</p>
                </div>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground mb-3">{"Supported Devices"}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">{"Desktop"}</Badge>
                  <Badge variant="secondary">{"Mobile"}</Badge>
                  <Badge variant="secondary">{"Tablet"}</Badge>
                  <Badge variant="secondary">{"iOS"}</Badge>
                  <Badge variant="secondary">{"Android"}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{"Key Features"}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-bold">{"✓"}</span>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">{"Auto-Cashout Feature"}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {"Set automatic cashout multipliers to secure winnings without manual intervention"}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-bold">{"✓"}</span>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">{"Live Statistics"}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {"View real-time game history and player statistics to inform your strategy"}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-bold">{"✓"}</span>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">{"Social Features"}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {"Chat with other players and see their bets in real-time"}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary text-sm font-bold">{"✓"}</span>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">{"Enhanced Graphics"}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {"Improved 3D graphics and smooth animations compared to version 1"}
                    </p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="relative rounded-2xl overflow-hidden">
          <Image
            src="/baner2.png"
            alt="Chicken Road 2 Gameplay Interface"
            width={1200}
            height={400}
            className="w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
