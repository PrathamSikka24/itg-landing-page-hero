import { ArrowRight } from "lucide-react"

export function FooterCTA() {
  return (
    <section className="bg-muted py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-6 text-center">
        {/* Quote */}
        <blockquote className="text-balance text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          &ldquo;It works on my machine&rdquo; is now a guarantee, not a meme.
        </blockquote>

        {/* Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start Testing for Free
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            View on AWS Marketplace
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Footer bottom */}
        <div className="mt-16 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
                <span className="text-xs font-bold text-primary-foreground">K</span>
              </div>
              <span className="text-sm font-semibold text-foreground">keploy</span>
            </div>
            <div className="flex items-center gap-6">
              {["Docs", "GitHub", "Blog", "Privacy"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link}
                </a>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              &copy; 2026 Keploy Inc. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
