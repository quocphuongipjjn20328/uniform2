import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CreditCard, Smartphone, Building2, Wallet } from "lucide-react"

export function PaymentMethodsSection() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Secure Payment Methods for Pakistan"}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            {"Fast deposits and withdrawals using your preferred payment method"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Smartphone className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">{"Mobile Wallets"}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li>{"• EasyPaisa"}</li>
                <li>{"• JazzCash"}</li>
                <li>{"• UBL Omni"}</li>
                <li>{"• HBL Pay"}</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Building2 className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="text-lg">{"Bank Transfer"}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li>{"• HBL Bank"}</li>
                <li>{"• UBL Bank"}</li>
                <li>{"• Allied Bank"}</li>
                <li>{"• Meezan Bank"}</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-chart-1/10 flex items-center justify-center mb-4">
                <CreditCard className="h-6 w-6 text-chart-1" />
              </div>
              <CardTitle className="text-lg">{"Cards"}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li>{"• Visa"}</li>
                <li>{"• Mastercard"}</li>
                <li>{"• Debit Cards"}</li>
                <li>{"• Credit Cards"}</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
                <Wallet className="h-6 w-6 text-chart-2" />
              </div>
              <CardTitle className="text-lg">{"Crypto"}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li>{"• Bitcoin (BTC)"}</li>
                <li>{"• Ethereum (ETH)"}</li>
                <li>{"• USDT (TRC20)"}</li>
                <li>{"• Binance Pay"}</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="bg-card rounded-2xl p-8 border-2">
          <h3 className="text-2xl font-bold mb-6 text-center">{"Transaction Processing Times"}</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2">
                  <th className="px-4 py-3 text-left font-bold">{"Payment Method"}</th>
                  <th className="px-4 py-3 text-center font-bold">{"Deposit Time"}</th>
                  <th className="px-4 py-3 text-center font-bold">{"Withdrawal Time"}</th>
                  <th className="px-4 py-3 text-center font-bold">{"Fees"}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="px-4 py-3 font-semibold">{"EasyPaisa/JazzCash"}</td>
                  <td className="px-4 py-3 text-center text-green-600 font-semibold">{"Instant"}</td>
                  <td className="px-4 py-3 text-center">{"1-24 hours"}</td>
                  <td className="px-4 py-3 text-center">{"Free"}</td>
                </tr>
                <tr className="border-b bg-muted/20">
                  <td className="px-4 py-3 font-semibold">{"Bank Transfer"}</td>
                  <td className="px-4 py-3 text-center">{"1-3 hours"}</td>
                  <td className="px-4 py-3 text-center">{"1-3 days"}</td>
                  <td className="px-4 py-3 text-center">{"Free"}</td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-3 font-semibold">{"Credit/Debit Cards"}</td>
                  <td className="px-4 py-3 text-center text-green-600 font-semibold">{"Instant"}</td>
                  <td className="px-4 py-3 text-center">{"3-5 days"}</td>
                  <td className="px-4 py-3 text-center">{"2.5%"}</td>
                </tr>
                <tr className="bg-muted/20">
                  <td className="px-4 py-3 font-semibold">{"Cryptocurrency"}</td>
                  <td className="px-4 py-3 text-center">{"15-30 min"}</td>
                  <td className="px-4 py-3 text-center text-green-600 font-semibold">{"15-30 min"}</td>
                  <td className="px-4 py-3 text-center">{"Network fees"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
