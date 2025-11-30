"use client"
import { Button } from "@/components/ui/button"
import { Check, X } from "lucide-react"

export function ComparisonTable() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Chicken Road 2 vs Competitors"}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            {"See how Chicken Road 2 compares to other popular crash games"}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full bg-card rounded-xl border-2 overflow-hidden">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="px-4 md:px-6 py-4 text-left font-bold">{"Feature"}</th>
                <th className="px-4 md:px-6 py-4 text-center font-bold">{"Chicken Road 2"}</th>
                <th className="px-4 md:px-6 py-4 text-center font-bold">{"Aviator"}</th>
                <th className="px-4 md:px-6 py-4 text-center font-bold">{"JetX"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="px-4 md:px-6 py-4 font-semibold">{"RTP"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-primary font-bold">{"95.5%"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-muted-foreground">{"97%"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-muted-foreground">{"96%"}</td>
              </tr>
              <tr className="border-b bg-muted/20">
                <td className="px-4 md:px-6 py-4 font-semibold">{"Max Multiplier"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-primary font-bold">{"100x"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-muted-foreground">{"200x"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-muted-foreground">{"50x"}</td>
              </tr>
              <tr className="border-b">
                <td className="px-4 md:px-6 py-4 font-semibold">{"Min Bet (PKR)"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-primary font-bold">{"₨10"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-muted-foreground">{"₨50"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-muted-foreground">{"₨20"}</td>
              </tr>
              <tr className="border-b bg-muted/20">
                <td className="px-4 md:px-6 py-4 font-semibold">{"Mobile Optimized"}</td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
              </tr>
              <tr className="border-b">
                <td className="px-4 md:px-6 py-4 font-semibold">{"Auto Cashout"}</td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <X className="h-5 w-5 text-red-600 mx-auto" />
                </td>
              </tr>
              <tr className="border-b bg-muted/20">
                <td className="px-4 md:px-6 py-4 font-semibold">{"Live Chat"}</td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <X className="h-5 w-5 text-red-600 mx-auto" />
                </td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
              </tr>
              <tr className="border-b">
                <td className="px-4 md:px-6 py-4 font-semibold">{"Provably Fair"}</td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
                <td className="px-4 md:px-6 py-4 text-center">
                  <Check className="h-5 w-5 text-green-600 mx-auto" />
                </td>
              </tr>
              <tr className="bg-muted/20">
                <td className="px-4 md:px-6 py-4 font-semibold">{"Game Speed"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-primary font-bold">{"Fast"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-muted-foreground">{"Medium"}</td>
                <td className="px-4 md:px-6 py-4 text-center text-muted-foreground">{"Fast"}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="text-center mt-8">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
          onClick={() => window.location.href = "/play"}>
            {"Try Chicken Road 2 Now"}
          </Button>
        </div>
      </div>
    </section>
  )
}
