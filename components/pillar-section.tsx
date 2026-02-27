import { ShieldCheck, CloudUpload, Sparkles } from "lucide-react"

const pillars = [
  {
    icon: ShieldCheck,
    title: "The Death of Shared Staging",
    problem:
      '"I deleted a user for my test, and now Jane\'s test is failing."',
    solution:
      "Keploy functions as a State Broker. When you record a session, we capture the exact response of your Postgres, Mongo, or Redis instance at that microsecond. When you replay, we intercept the network layer via eBPF and serve that exact state back.",
    result:
      "Your tests pass even if the actual database is empty, down, or altered.",
  },
  {
    icon: CloudUpload,
    title: 'Digital Twin Registry',
    subtitle: 'The "Docker Hub" for Tests',
    features: [
      {
        label: "Keploy Push",
        text: "Ship your captured dependency states to the cloud.",
      },
      {
        label: "Keploy Pull",
        text: 'Your CI/CD or teammates can pull the "Digital Twin" to run local integration tests without setting up a single container.',
      },
      {
        label: "Zero-Config",
        text: "No SDKs, no sidecars, no code changes. It's network-level magic.",
      },
    ],
  },
  {
    icon: Sparkles,
    title: "AI-Enhanced Signal",
    features: [
      {
        label: "Smart Deduplication",
        text: "Our AI agent analyzes thousands of captured traces to surface the 10 most critical paths.",
      },
      {
        label: "Self-Healing Assertions",
        text: "If your API schema changes, Keploy's AI proposes the fix instead of just throwing a \"Fail.\"",
      },
      {
        label: "Verified Signal",
        text: "We validate tests against your actual recorded traffic\u2014not just another ChatGPT wrapper.",
      },
    ],
  },
]

export function PillarSection() {
  return (
    <section className="bg-muted py-20 lg:py-28" id="features">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 font-mono text-sm font-medium text-primary">
            How it works
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            The State Broker for Modern Testing
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Replace flaky shared environments with deterministic, sandboxed
            replays of your production state.
          </p>
        </div>

        {/* 3-column grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md lg:p-8"
            >
              {/* Icon */}
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-orange-50 text-primary transition-colors group-hover:bg-orange-100">
                <pillar.icon className="h-5 w-5" aria-hidden="true" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-foreground">
                {pillar.title}
              </h3>

              {/* Subtitle if exists */}
              {"subtitle" in pillar && pillar.subtitle && (
                <p className="mt-1 font-mono text-xs text-primary">
                  {pillar.subtitle}
                </p>
              )}

              {/* Problem / Solution / Result style (Column 1) */}
              {"problem" in pillar && (
                <div className="mt-4 flex flex-1 flex-col gap-4">
                  <div>
                    <span className="mb-1 inline-block rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-600">
                      The Problem
                    </span>
                    <p className="mt-1.5 text-sm italic leading-relaxed text-muted-foreground">
                      {pillar.problem}
                    </p>
                  </div>
                  <div>
                    <span className="mb-1 inline-block rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-orange-600">
                      The Keploy Solution
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {pillar.solution}
                    </p>
                  </div>
                  <div className="mt-auto rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                    <p className="text-sm font-medium text-emerald-700">
                      {pillar.result}
                    </p>
                  </div>
                </div>
              )}

              {/* Feature list style (Column 2 & 3) */}
              {"features" in pillar && (
                <div className="mt-4 flex flex-1 flex-col gap-4">
                  {pillar.features.map((feature) => (
                    <div key={feature.label}>
                      <p className="text-sm font-semibold text-foreground">
                        {feature.label}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {feature.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
