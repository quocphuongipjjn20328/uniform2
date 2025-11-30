import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{"Frequently Asked Questions"}</h2>
            <p className="text-muted-foreground text-lg text-pretty">
              {"Find answers to common questions about Chicken Road 2"}
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-card border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {"Is Chicken Road 2 legal to play in Pakistan?"}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {
                  "Chicken Road 2 is available through international online casinos. Players should check local regulations and play responsibly. Always choose licensed and reputable platforms."
                }
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-card border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {"What is the RTP of Chicken Road 2?"}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {
                  "Chicken Road 2 has a Return to Player (RTP) rate of 95.5%, which is competitive for crash games. This means that, theoretically, for every ₨100 wagered, ₨95.50 is returned to players over time."
                }
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-card border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {"Can I play Chicken Road 2 on my mobile phone?"}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {
                  "Yes! Chicken Road 2 is fully optimized for mobile devices, including Android and iOS smartphones and tablets. You can play directly in your mobile browser without downloading an app."
                }
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-card border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {"What is the maximum win in Chicken Road 2?"}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {
                  "The maximum potential win in Chicken Road 2 is ₨3,608,855. This can be achieved by placing the maximum bet of ₨18,500 and cashing out at the highest possible multiplier, though such high multipliers are extremely rare."
                }
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-card border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {"How does the auto-cashout feature work?"}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {
                  "The auto-cashout feature allows you to set a predetermined multiplier at which your bet will automatically be cashed out. For example, if you set auto-cashout at 2x, the game will automatically cash out your bet when the multiplier reaches 2.00x, securing your winnings without manual intervention."
                }
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-card border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {"Is Chicken Road 2 provably fair?"}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {
                  "Yes, Chicken Road 2 uses provably fair technology, which means the outcome of each round is determined by a cryptographic algorithm that can be independently verified. This ensures that neither the casino nor the player can manipulate the results."
                }
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7" className="bg-card border rounded-lg px-6">
              <AccordionTrigger className="text-left font-semibold hover:no-underline">
                {"What payment methods can I use in Pakistan?"}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {
                  "Most online casinos offering Chicken Road 2 accept various payment methods popular in Pakistan, including bank transfers, e-wallets like Skrill and Neteller, and cryptocurrencies like Bitcoin. Check with your chosen casino for specific options."
                }
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  )
}
