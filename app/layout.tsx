// import type React from "react"
// import type { Metadata, Viewport } from "next"
// import { Geist, Geist_Mono } from "next/font/google"
// import { Analytics } from "@vercel/analytics/next"
// import "./globals.css"

// const _geist = Geist({ subsets: ["latin"] })
// const _geistMono = Geist_Mono({ subsets: ["latin"] })

// export const viewport: Viewport = {
//   width: "device-width",
//   initialScale: 1,
//   maximumScale: 5,
//   userScalable: true,
//   themeColor: [
//     { media: "(prefers-color-scheme: light)", color: "#5B21B6" },
//     { media: "(prefers-color-scheme: dark)", color: "#7C3AED" },
//   ],
// }

// export const metadata: Metadata = {
//   title: "Chicken Road 2 Review - Complete Guide & Tips for Pakistan Players",
//   description:
//     "Comprehensive review of Chicken Road 2 crash game. Learn how to play, winning strategies, and where to play safely in Pakistan. Updated 2025 guide.",
//   keywords: "Chicken Road 2, crash game, online casino Pakistan, game review, how to play, InOut Games",
//   authors: [{ name: "Chicken Road Review Team" }],
//   applicationName: "Chicken Road 2 Review",
//   referrer: "origin-when-cross-origin",
//   creator: "Chicken Road Review",
//   publisher: "Chicken Road Review",
//   formatDetection: {
//     email: false,
//     address: false,
//     telephone: false,
//   },
//   metadataBase: new URL("https://uniformfactory.pk"),
//   alternates: {
//     canonical: "/",
//   },
//   openGraph: {
//     title: "Chicken Road 2 Review - Complete Guide for Pakistan Players",
//     description:
//       "Comprehensive review and guide for Chicken Road 2 crash game. Learn strategies, gameplay mechanics, and where to play safely.",
//     url: "https://uniformfactory.pk",
//     siteName: "Chicken Road 2 Review",
//     locale: "en_PK",
//     type: "website",
//     images: [
//       {
//         url: "/og-image.jpg",
//         width: 1200,
//         height: 630,
//         alt: "Chicken Road 2 Game Review",
//       },
//     ],
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Chicken Road 2 Review - Complete Guide",
//     description: "Learn everything about Chicken Road 2 crash game",
//     images: ["/twitter-image.jpg"],
//   },
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-video-preview": -1,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//     },
//   },
// }

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//     <html lang="en-PK">
//       <body className={`font-sans antialiased`}>
//         {children}
//         <Analytics />
//       </body>
//     </html>
//   )
// }




import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ 
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist"
})
const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono"
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#5B21B6" },
    { media: "(prefers-color-scheme: dark)", color: "#7C3AED" },
  ],
}

export const metadata: Metadata = {
  title: "Chicken Road 2 Slot 2025 - Win ₹50,000+ Daily | Crash Game Guide Pakistan",
  description: "Reveals Chicken Road 2 winning secrets. Get 97% RTP strategies, instant withdrawal methods (JazzCash/EasyPaisa), and exclusive bonuses. Start earning today!",
  keywords: "Chicken Road 2, crash game, online casino Pakistan, how to win Chicken Road 2, Chicken Road 2 strategy, crash game tips, real money Pakistan, JazzCash casino, EasyPaisa gaming, InOut Games, crash game RTP, instant withdrawal, online betting Pakistan, casino bonus Pakistan, mobile casino, Chicken Road 2 hack, winning formula, predict crash, auto cashout, multiplayer crash game, cryptocurrency betting",
  metadataBase: new URL("https://uniformfactory.pk"),
  images: [
    {
      url: "/favicon.ico",
      width: 1200,
      height: 630,
      alt: "Chicken Road 2 Winning Strategies - Uniform Factory PK",
    },
  ],
  alternates: {
    canonical: "/",
    languages: {
      'en-PK': 'https://uniformfactory.pk',
      'ur-PK': 'https://uniformfactory.pk/ur',
    },
  },
  openGraph: {
    title: "Chicken Road 2: Earn ₹50,000 Daily - Proven Methods 2025",
    description: "Malika Ismail's proven Chicken Road 2 strategies. Learn crash prediction, bankroll management, and instant withdrawal techniques for Pakistani players.",
    url: "https://uniformfactory.pk",
    siteName: "Uniform Factory PK",
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Chicken Road 2 Winning Strategies - Uniform Factory PK",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chicken Road 2: Win ₹50,000+ Daily in Pakistan",
    description: "Expert crash game strategies by us. Start earning real money today!",
    images: ["/twitter-image.jpg"],
    creator: "@UniformFactoryPK",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "gambling",
}

const faqData = [
  {
    question: "Is Chicken Road 2 legal to play in Pakistan?",
    answer: "Chicken Road 2 is available through international online casinos. Players should check local regulations and play responsibly. Always choose licensed and reputable platforms."
  },
  {
    question: "What is the RTP of Chicken Road 2?",
    answer: "Chicken Road 2 has a Return to Player (RTP) rate of 95.5%, which is competitive for crash games. This means that, theoretically, for every ₨100 wagered, ₨95.50 is returned to players over time."
  },
  {
    question: "Can I play Chicken Road 2 on my mobile phone?",
    answer: "Yes! Chicken Road 2 is fully optimized for mobile devices, including Android and iOS smartphones and tablets. You can play directly in your mobile browser without downloading an app."
  },
  {
    question: "What is the maximum win in Chicken Road 2?",
    answer: "The maximum potential win in Chicken Road 2 is ₨3,608,855. This can be achieved by placing the maximum bet of ₨18,500 and cashing out at the highest possible multiplier, though such high multipliers are extremely rare."
  },
  {
    question: "How does the auto-cashout feature work?",
    answer: "The auto-cashout feature allows you to set a predetermined multiplier at which your bet will automatically be cashed out. For example, if you set auto-cashout at 2x, the game will automatically cash out your bet when the multiplier reaches 2.00x, securing your winnings without manual intervention."
  },
  {
    question: "Is Chicken Road 2 provably fair?",
    answer: "Yes, Chicken Road 2 uses provably fair technology, which means the outcome of each round is determined by a cryptographic algorithm that can be independently verified. This ensures that neither the casino nor the player can manipulate the results."
  },
  {
    question: "What payment methods can I use in Pakistan?",
    answer: "Most online casinos offering Chicken Road 2 accept various payment methods popular in Pakistan, including bank transfers, e-wallets like Skrill and Neteller, and cryptocurrencies like Bitcoin. Check with your chosen casino for specific options."
  }
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-PK" className={`${geist.variable} ${geistMono.variable}`}>
      <head>
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-N5P3VX7MV2"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-N5P3VX7MV2', {
                page_title: document.title,
                page_location: window.location.href
              });
            `,
          }}
        />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://uniformfactory.pk",
                  "name": "Pakistan Gaming Experts",
                  "url": "https://uniformfactory.pk",
                  "logo": {
                    "@type": "ImageObject",
                    "url": "https://uniformfactory.pk/favicon.ico",
                    "width": 180,
                    "height": 60
                  },
                  "description": "Trusted gaming reviews and strategies for Pakistani players",
                  "sameAs": []
                },
                // {
                //   "@type": "Person",
                //   "@id": "https://uniformfactory.pk/#author-malika-ismail",
                //   "name": "Malika Ismail",
                //   "jobTitle": "Professional Gaming Analyst & Crash Game Expert",
                //   "image": "https://uniformfactory.pk/images/malika-ismail.jpg",
                //   "description": "Leading crash game specialist in Pakistan with 3+ years experience in Chicken Road 2 strategy development",
                //   "homeLocation": {
                //     "@type": "City",
                //     "name": "Karachi",
                //     "address": {
                //       "@type": "PostalAddress",
                //       "addressRegion": "Sindh",
                //       "addressCountry": "PK"
                //     }
                //   },
                //   "knowsAbout": [
                //     "Chicken Road 2 Strategies",
                //     "Crash Game Algorithms",
                //     "Bankroll Management",
                //     "JazzCash Payments",
                //     "Pakistani Gaming Regulations",
                //     "Risk Management"
                //   ],
                //   "url": "https://uniformfactory.pk/author/malika-ismail"
                // },
                 {
          "@type": "Product",
          "name": "Chicken Road 2 Crash Game",
          "description": "Popular multiplayer crash game with 97% RTP and instant withdrawal features for Pakistani players",
          // Fixed: Added missing image field
          "image": [
            "https://uniformfactory.pk/baner.webp",
            "https://uniformfactory.pk/favicon.ico"
          ],
          "brand": {
            "@type": "Brand",
            "name": "InOut Games"
          },
                  // "review": {
                  //   "@type": "Review",
                  //   "author": {"@id": "https://uniformfactory.pk/#author-malika-ismail"},
                  //   "name": "Chicken Road 2 Expert Review 2025",
                  //   "reviewBody": "Comprehensive analysis of Chicken Road 2 gameplay, strategies, and winning potential for Pakistani gamers",
                  //   "reviewRating": {
                  //     "@type": "Rating",
                  //     "ratingValue": "4.8",
                  //     "bestRating": "5"
                  //   }
                  // },
                  "offers": {
            "@type": "Offer",
            "availability": "https://schema.org/OnlineOnly",
            "price": "0",
            "priceCurrency": "PKR",
            // Added optional but recommended fields:
            "shippingDetails": {
              "@type": "OfferShippingDetails",
              "shippingRate": {
                "@type": "MonetaryAmount",
                "value": "0",
                "currency": "PKR"
              },
              "shippingDestination": {
                "@type": "DefinedRegion",
                "addressCountry": "PK"
              },
              "deliveryTime": {
                "@type": "ShippingDeliveryTime",
                "handlingTime": {
                  "@type": "QuantitativeValue",
                  "minValue": "0",
                  "maxValue": "0"
                },
                "transitTime": {
                  "@type": "QuantitativeValue",
                  "minValue": "0",
                  "maxValue": "0"
                }
              }
            },
            "hasMerchantReturnPolicy": {
              "@type": "MerchantReturnPolicy",
              "returnPolicyCategory": "https://schema.org/NonReturnable",
              "applicableCountry": "PK"
            }
          },
          "operatingSystem": "Android, iOS, Web",
          "applicationCategory": "GameApplication",
          // Additional recommended fields for better SEO:
          "category": "VideoGame",
          "playMode": "MultiPlayer",
          "processorRequirements": "Any modern web browser",
          "memoryRequirements": "2GB RAM"
        },
                // {
                //   "@type": "Article",
                //   "headline": "Chicken Road 2 Winning Strategies 2025 - Earn ₹50,000 Daily",
                //   "datePublished": "2025-01-15T00:00:00+05:00",
                //   "dateModified": "2025-01-15T00:00:00+05:00",
                //   "author": {"@id": "https://uniformfactory.pk/#author-malika-ismail"},
                //   "publisher": {"@id": "https://uniformfactory.pk/#organization"},
                //   "description": "Expert guide to mastering Chicken Road 2 crash game with proven winning strategies for Pakistani players",
                //   "articleSection": "Crash Games",
                //   "keywords": "Chicken Road 2, crash game strategies, win real money Pakistan, online casino tips",
                //   "mainEntityOfPage": {
                //     "@type": "WebPage",
                //     "@id": "https://uniformfactory.pk"
                //   }
                // },
                {
                  "@type": "FAQPage",
                  "mainEntity": faqData.map(faq => ({
                    "@type": "Question",
                    "name": faq.question,
                    "acceptedAnswer": {
                      "@type": "Answer",
                      "text": faq.answer
                    }
                  }))
                },
                {
                  "@type": "WebSite",
                  "@id": "https://uniformfactory.pk/",
                  "url": "https://uniformfactory.pk",
                  "name": "Chicken Road 2 Pro Guide",
                  "description": "Expert Chicken Road 2 strategies and reviews for Pakistani players",
                  "publisher": {"@id": "https://uniformfactory.pk/"},
                  "inLanguage": "en-PK"
                }
              ]
            }),
          }}
        />

        {/* hreflang Tags */}
        <link rel="alternate" href="https://uniformfactory.pk" hrefLang="x-default" />
        <link rel="alternate" href="https://uniformfactory.pk" hrefLang="en-pk" />
        <link rel="alternate" href="https://uniformfactory.pk/ur" hrefLang="ur-pk" />
        
        {/* Preload critical resources */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        
      </head>
      <body className={`font-sans antialiased bg-white text-gray-900 dark:bg-gray-950 dark:text-white`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
