export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">{"About This Review"}</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              {
                "Comprehensive and unbiased review of Chicken Road 2 crash game, providing Pakistani players with accurate information and strategies."
              }
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">{"Quick Links"}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#review"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  {"Game Review"}
                </a>
              </li>
              <li>
                <a href="#specs" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {"Game Specifications"}
                </a>
              </li>
              <li>
                <a
                  href="#how-to-play"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  {"How to Play"}
                </a>
              </li>
              <li>
                <a href="#faq" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {"FAQ"}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">{"Responsible Gaming"}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {"Play Responsibly"}
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {"Age Verification"}
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {"Support Resources"}
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  {"Terms & Conditions"}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">{"Disclaimer"}</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              {"18+ only. Gambling can be addictive. Play responsibly. This is an informational review site."}
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/80">
            <p>{"© 2025 Chicken Road 2 Review. All rights reserved."}</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary-foreground transition-colors">
                {"Privacy Policy"}
              </a>
              <a href="#" className="hover:text-primary-foreground transition-colors">
                {"Cookie Policy"}
              </a>
              <a href="#" className="hover:text-primary-foreground transition-colors">
                {"Contact"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
