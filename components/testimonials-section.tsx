import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Ahmed K.",
      location: "Karachi",
      rating: 5,
      text: "I've been playing Chicken Road 2 for 3 months now. The game is fair, payouts are instant, and the mobile app works perfectly. Already won ₨125,000!",
      date: "2 weeks ago",
    },
    {
      name: "Fatima R.",
      location: "Lahore",
      rating: 5,
      text: "Best crash game I've tried! The auto-cashout feature is a lifesaver. I set it to 2.5x and consistently make small profits. Highly recommend!",
      date: "1 month ago",
    },
    {
      name: "Hassan M.",
      location: "Islamabad",
      rating: 4,
      text: "Great game with good RTP. I like that you can see other players' bets and cashouts in real-time. Only wish the max multiplier was higher.",
      date: "3 weeks ago",
    },
    {
      name: "Ayesha S.",
      location: "Faisalabad",
      rating: 5,
      text: "Simple to understand but exciting to play. Customer support is very helpful when I had questions. Payments via EasyPaisa work smoothly!",
      date: "1 week ago",
    },
    {
      name: "Bilal A.",
      location: "Multan",
      rating: 5,
      text: "I've tried Aviator and JetX, but Chicken Road 2 is my favorite. Lower minimum bets mean I can play longer. Won ₨45,000 last week!",
      date: "5 days ago",
    },
    {
      name: "Zara N.",
      location: "Peshawar",
      rating: 4,
      text: "Fun and addictive! The game is provably fair which gives me confidence. Just remember to set limits and play responsibly.",
      date: "2 weeks ago",
    },
  ]

  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"What Pakistani Players Are Saying"}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            {"Real reviews from verified players across Pakistan"}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2 hover:border-primary transition-colors">
              <CardContent className="pt-6">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < testimonial.rating ? "fill-accent text-accent" : "text-muted"}`}
                    />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed mb-4">{testimonial.text}</p>
                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                  <div className="text-xs text-muted-foreground">{testimonial.date}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
