import type { Metadata } from "next"
import { HeroSection } from "@/components/hero-section"
import { ReviewSection } from "@/components/review-section"
import { ComparisonTable } from "@/components/comparison-table"
import { StatisticsSection } from "@/components/statistics-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { BonusSection } from "@/components/bonus-section"
import { PaymentMethodsSection } from "@/components/payment-methods-section"
import { GameInfo } from "@/components/game-info"
import { HowToPlay } from "@/components/how-to-play"
import { CtaSection } from "@/components/cta-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

// export const metadata: Metadata = {
//   title: "Chicken Road 2 Review - Complete Guide & Tips for Pakistan Players",
//   description:
//     "Comprehensive review of Chicken Road 2 crash game. Learn how to play, winning strategies, and where to play safely in Pakistan. Updated 2025 guide.",
//   keywords: "Chicken Road 2, crash game, online casino Pakistan, game review, how to play",
//   openGraph: {
//     title: "Chicken Road 2 Review - Complete Guide for Pakistan Players",
//     description: "Comprehensive review and guide for Chicken Road 2 crash game",
//     type: "website",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Chicken Road 2 Review - Complete Guide",
//     description: "Learn everything about Chicken Road 2 crash game",
//   },
// }

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ReviewSection />
      <ComparisonTable />
      <StatisticsSection />
      <GameInfo />
      <HowToPlay />
      <CtaSection />
      <BonusSection />
      <PaymentMethodsSection />
      <TestimonialsSection />
      <FAQSection />
      {/* <CtaSection variant="final" /> */}
      <Footer />
    </main>
  )
}
