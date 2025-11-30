import { TrendingUp, Users, Award, DollarSign } from "lucide-react"

export function StatisticsSection() {
  const stats = [
    {
      icon: Users,
      value: "50,000+",
      label: "Active Players in Pakistan",
      trend: "+25% this month",
    },
    {
      icon: DollarSign,
      value: "₨3.6M",
      label: "Largest Win Recorded",
      trend: "May 2025",
    },
    {
      icon: TrendingUp,
      value: "95.5%",
      label: "Return to Player (RTP)",
      trend: "Certified",
    },
    {
      icon: Award,
      value: "4.8/5",
      label: "Average Player Rating",
      trend: "Based on 12,000+ reviews",
    },
  ]

  return (
    <section className="py-12 md:py-20 bg-gradient-to-br from-primary to-purple-900 text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Chicken Road 2 by the Numbers"}</h2>
          <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto text-pretty">
            {"Real statistics from thousands of players across Pakistan"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 border-2 border-primary-foreground/20 hover:border-primary-foreground/40 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="h-12 w-12 rounded-lg bg-accent/20 flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-lg font-semibold mb-1">{stat.label}</div>
              <div className="text-sm text-primary-foreground/70">{stat.trend}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-primary-foreground/20">
          <h3 className="text-2xl font-bold mb-6 text-center">{"Win Distribution Statistics"}</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-primary-foreground/20">
                  <th className="px-4 py-3 text-left font-bold">{"Multiplier Range"}</th>
                  <th className="px-4 py-3 text-center font-bold">{"Probability"}</th>
                  <th className="px-4 py-3 text-center font-bold">{"Avg. Win Rate"}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-primary-foreground/10">
                  <td className="px-4 py-3">{"1.00x - 2.00x"}</td>
                  <td className="px-4 py-3 text-center font-semibold">{"45%"}</td>
                  <td className="px-4 py-3 text-center">{"High"}</td>
                </tr>
                <tr className="border-b border-primary-foreground/10">
                  <td className="px-4 py-3">{"2.01x - 5.00x"}</td>
                  <td className="px-4 py-3 text-center font-semibold">{"30%"}</td>
                  <td className="px-4 py-3 text-center">{"Medium"}</td>
                </tr>
                <tr className="border-b border-primary-foreground/10">
                  <td className="px-4 py-3">{"5.01x - 10.00x"}</td>
                  <td className="px-4 py-3 text-center font-semibold">{"15%"}</td>
                  <td className="px-4 py-3 text-center">{"Low"}</td>
                </tr>
                <tr className="border-b border-primary-foreground/10">
                  <td className="px-4 py-3">{"10.01x - 50.00x"}</td>
                  <td className="px-4 py-3 text-center font-semibold">{"8%"}</td>
                  <td className="px-4 py-3 text-center">{"Very Low"}</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">{"50.01x - 100.00x"}</td>
                  <td className="px-4 py-3 text-center font-semibold">{"2%"}</td>
                  <td className="px-4 py-3 text-center">{"Rare"}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
