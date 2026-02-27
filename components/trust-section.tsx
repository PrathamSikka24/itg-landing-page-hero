import { ArrowRight, Zap, Shield } from "lucide-react"

export function TrustSection() {
  return (
    <section className="bg-background py-20 lg:py-28" id="pricing">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 font-mono text-sm font-medium text-primary">
            Deploy anywhere
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Enterprise-Ready from Day 1
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Deploy where your code lives. Choose the plan that fits your
            team.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {/* Card 1 - Stripe / Individual */}
          <div className="flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm">
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </div>

            <p className="font-mono text-xs font-medium text-muted-foreground">
              For individual devs & small teams
            </p>
            <h3 className="mt-2 text-xl font-bold text-foreground">
              Pro via Stripe
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              Instant Pro-tier access. Get started with unlimited test
              captures, cloud storage for your Digital Twins, and priority
              support. No credit card required to start.
            </p>

            <ul className="mt-6 flex flex-col gap-2.5">
              {[
                "Unlimited test captures",
                "Cloud Digital Twin registry",
                "CI/CD integrations",
                "Community support",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#"
              className="mt-8 flex items-center justify-center gap-2 rounded-lg bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Start for Free
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Card 2 - AWS Marketplace / Enterprise */}
          <div className="relative flex flex-col rounded-xl border-2 border-primary bg-card p-8 shadow-sm">
            {/* Premium badge */}
            <div className="absolute -top-3 right-6">
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                Recommended
              </span>
            </div>

            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-primary">
              <Shield className="h-5 w-5" aria-hidden="true" />
            </div>

            <p className="font-mono text-xs font-medium text-primary">
              For enterprise teams
            </p>
            <h3 className="mt-2 text-xl font-bold text-foreground">
              AWS Marketplace
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
              One-click procurement. Deploy Keploy&apos;s Private Registry
              within your own VPC to ensure PII never leaves your perimeter.
              SOC 2 compliant with dedicated support.
            </p>

            <ul className="mt-6 flex flex-col gap-2.5">
              {[
                "Everything in Pro",
                "Private VPC deployment",
                "SSO & SAML support",
                "Dedicated support & SLA",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-50 text-primary">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#"
              className="mt-8 flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              View on AWS Marketplace
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
