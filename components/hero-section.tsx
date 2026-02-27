import { ArrowRight } from "lucide-react"
import { TerminalCTA } from "@/components/terminal-cta"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background pt-32 pb-20 lg:pt-40 lg:pb-28">
      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #94a3b8 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      {/* Subtle orange ambient glow at top */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-orange-500/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="font-mono text-xs font-medium text-orange-600">
            Open Source &middot; Trusted by 10k+ devs
          </span>
        </div>

        {/* H1 */}
        <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Stop Wrangling Databases.{" "}
          <br className="hidden sm:block" />
          Start{" "}
          <span className="text-primary">
            Testing Code
          </span>
          .
        </h1>

        {/* Sub-headline */}
        <p className="mt-6 max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Keploy captures the &lsquo;Digital Twin&rsquo; of your production
          state&mdash;DB queries, API calls, and dependencies&mdash;making
          them deterministically replayable anywhere. Achieve{" "}
          <span className="font-semibold text-foreground">90% coverage</span>{" "}
          in{" "}
          <span className="font-semibold text-foreground">2 minutes</span>{" "}
          without writing a single manual mock or resetting a staging DB.
        </p>

        {/* Terminal CTA */}
        <div className="mt-10 flex w-full justify-center">
          <TerminalCTA />
        </div>

        {/* Secondary CTA */}
        <a
          href="#"
          className="group mt-5 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          Get your API Key &mdash; Sign up in 30s
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>

        {/* Social proof row */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[
                "bg-orange-500",
                "bg-sky-500",
                "bg-emerald-500",
                "bg-slate-700",
              ].map((color, i) => (
                <div
                  key={i}
                  className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-background ${color} text-[10px] font-bold text-white`}
                  aria-hidden="true"
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              10,000+ developers
            </span>
          </div>

          <div className="h-4 w-px bg-border" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                className="h-4 w-4 text-orange-400"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-1 text-xs text-muted-foreground">
              4.9/5 rating
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
