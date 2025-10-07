import React from "react";

// Simple, production-ready landing page preview for JobUny Phase model.
// - TailwindCSS classes assumed.
// - No external UI libs required.
// - Replace links in CTAs with actual routes (/apply/agency, /apply/employer).
// - Counters are props-like placeholders; in real app, render server-side.

export default function LandingPage() {
  // Demo counters — replace with server-rendered values
  const agencyCapPerCountry = 25;
  const employerCap = 10;
  const agencyJoinedPH = 18; // example
  const agencyJoinedNG = 12; // example
  const agencyJoinedKE = 9;  // example
  const employerJoined = 7;  // example

  const spotsLeftPH = agencyCapPerCountry - agencyJoinedPH;
  const spotsLeftNG = agencyCapPerCountry - agencyJoinedNG;
  const spotsLeftKE = agencyCapPerCountry - agencyJoinedKE;
  const employerLeft = employerCap - employerJoined;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* NAV */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-gray-900 text-white grid place-items-center font-bold">J</div>
            <span className="font-semibold tracking-tight">JobUny</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#phases" className="hover:text-gray-700">Phases</a>
            <a href="#how" className="hover:text-gray-700">How it works</a>
            <a href="#trust" className="hover:text-gray-700">Trust & Compliance</a>
            <a href="#pricing" className="hover:text-gray-700">Pricing</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#apply-agency" className="px-3 py-2 text-sm rounded-xl border border-gray-300 hover:bg-gray-50">For Agencies</a>
            <a href="#apply-employer" className="px-3 py-2 text-sm rounded-xl bg-gray-900 text-white hover:bg-black">For EU Employers</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-700 mb-4">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Phase 1 — Founding Verification is live
              </div>
              <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight">
                The verified bridge between <span className="underline decoration-emerald-400 decoration-4 underline-offset-4">licensed agencies</span> and <span className="underline decoration-indigo-400 decoration-4 underline-offset-4">EU employers</span>.
              </h1>
              <p className="mt-5 text-gray-600 text-lg">
                Join a compliance-first network. Zero fees to workers. Documented, auditable, and EU-standards aligned.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#apply-agency" className="px-5 py-3 rounded-2xl bg-gray-900 text-white hover:bg-black">Apply as Agency (€99)</a>
                <a href="#apply-employer" className="px-5 py-3 rounded-2xl border border-gray-300 hover:bg-gray-50">Join as EU Employer (€799)</a>
              </div>
              <div className="mt-6 text-sm text-gray-500">
                Limited founding slots — lifetime listing (agencies) & lifetime Pro (employers).
              </div>
            </div>

            {/* Counters card */}
            <div className="rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm bg-white">
              <h3 className="font-medium mb-4">Phase 1 — Live Counters</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <CounterCard label="PH Agencies" joined={agencyJoinedPH} cap={agencyCapPerCountry} />
                <CounterCard label="NG Agencies" joined={agencyJoinedNG} cap={agencyCapPerCountry} />
                <CounterCard label="KE Agencies" joined={agencyJoinedKE} cap={agencyCapPerCountry} />
                <CounterCard label="EU Employers" joined={employerJoined} cap={employerCap} />
              </div>
              <div className="mt-6 text-xs text-gray-500">* Updated server‑side. Availability changes as payments are confirmed.</div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section id="trust" className="border-t border-gray-100 bg-gray-50/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid md:grid-cols-3 gap-6">
            <TrustItem title="EU-Registered Company" desc="Operated by an EU entity (Croatia, d.o.o.). Invoices and compliance handled within EU legal framework." />
            <TrustItem title="Licensed-Only Onboarding" desc="We verify DMW (PH), NELEX (NG), and NEA (KE) licences. No licence, no access." />
            <TrustItem title="Zero Fees to Workers" desc="Contractual pledge. Violations mean immediate suspension and regulator notification." />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-8">How it works</h2>
          <div className="grid lg:grid-cols-4 gap-6">
            <Step n={1} title="Apply & Verify" desc="Agencies upload licence docs; employers share VAT/company details. Stripe-secured payments." />
            <Step n={2} title="Review & Approve" desc="We validate licences and set account status. Counters update on approval." />
            <Step n={3} title="Connect" desc="Employers post RFPs; verified agencies respond with capacity & compliance docs." />
            <Step n={4} title="Audit Trail" desc="All actions logged. Optional escrow and document checklists for later phases." />
          </div>
        </div>
      </section>

      {/* PHASES */}
      <section id="phases" className="bg-white border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6">Three-phase rollout</h2>
          <div className="grid lg:grid-cols-3 gap-6">
            <PhaseCard
              badge="Now"
              title="Phase 1 — Founding Verification"
              points={[
                "25 slots per country (PH, NG, KE)",
                "€99 one-time for agencies (lifetime listing)",
                "10 EU Founding Employers (€799 lifetime Pro)",
                "Counters update on approval"
              ]}
            />
            <PhaseCard
              badge="Soon"
              title="Phase 2 — Employer Integration"
              points={[
                "RFP dashboard opens",
                "Standard agency tier €149/year",
                "Employer SaaS seats €199–€499/year",
                "Priority intros for founding members"
              ]}
            />
            <PhaseCard
              badge="Later"
              title="Phase 3 — Global Compliance Network"
              points={[
                "Escrow + document workflows",
                "Featured badges & boosts",
                "API access for large employers",
                "Regulator-facing transparency"
              ]}
            />
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="bg-gray-50/60 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-8">Phase 1 Pricing</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <PricingCard
              id="apply-agency"
              title="Agency — Founding Verification"
              price="€99"
              pill={`${spotsLeftPH}/25 PH • ${spotsLeftNG}/25 NG • ${spotsLeftKE}/25 KE left`}
              features={["Licence verification & badge","Lifetime listing on JobUny","Early intros to EU employers","Public founding partner placement"]}
              ctaLabel="Apply as Agency"
              ctaHref="/apply/agency"
            />
            <PricingCard
              id="apply-employer"
              title="EU Employer — Founding Access"
              price="€799"
              pill={`${employerLeft}/10 spots left`}
              features={["Lifetime Pro access","Featured employer badge","Early access to verified agencies","Onboarding concierge call"]}
              ctaLabel="Join as Employer"
              ctaHref="/apply/employer"
            />
          </div>
          <p className="text-xs text-gray-500 mt-4">Payments processed by Stripe. VAT handling per jurisdiction. You’ll receive an EU invoice.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6">FAQ</h2>
          <div className="divide-y divide-gray-200 border border-gray-200 rounded-2xl overflow-hidden">
            {[
              {q: "Do you charge workers?", a: "Never. JobUny is B2B only. Agencies and employers pay for software access and verification. Zero fees to workers is contractually enforced."},
              {q: "What licences are accepted?", a: "Philippines DMW accreditation, Nigeria NELEX registration, Kenya NEA licence. We record issuer and expiry and re-verify periodically."},
              {q: "When do Phase 2 features go live?", a: "Once the first employer cohort is complete, we open the RFP dashboard. Founding members get priority visibility."},
              {q: "How are documents stored?", a: "Files are kept in private object storage with pre-signed access and AV scanning. Nothing is publicly listable."},
            ].map((item, i) => (
              <details key={i} className="group">
                <summary className="cursor-pointer list-none p-5 font-medium flex items-center justify-between bg-white">
                  {item.q}
                  <span className="ml-4 text-gray-400 group-open:rotate-180 transition-transform">▾</span>
                </summary>
                <div className="p-5 bg-gray-50 text-gray-700 text-sm">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gray-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-semibold">Secure your founding spot</h2>
          <p className="mt-3 text-gray-300">Limited seats. Lifetime benefits. EU-compliant. Zero worker fees.</p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <a href="/apply/agency" className="px-5 py-3 rounded-2xl bg-white text-gray-900 hover:bg-gray-100">Apply as Agency (€99)</a>
            <a href="/apply/employer" className="px-5 py-3 rounded-2xl border border-white/30 hover:bg-white/10">Join as EU Employer (€799)</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} JobUny — EU Registered (Croatia, d.o.o.)</div>
          <div className="flex items-center gap-4">
            <a className="hover:text-gray-900" href="/legal/terms">Terms</a>
            <a className="hover:text-gray-900" href="/legal/privacy">Privacy</a>
            <a className="hover:text-gray-900" href="#pledge">Zero-Fees-to-Workers Pledge</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function CounterCard({ label, joined, cap }: { label: string; joined: number; cap: number }) {
  const pct = Math.min(100, Math.round((joined / cap) * 100));
  return (
    <div className="p-4 rounded-2xl border border-gray-200">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">{label}</span>
        <span className="text-sm font-medium">{cap - joined} left</span>
      </div>
      <div className="mt-2 text-2xl font-semibold">{joined}/{cap}</div>
      <div className="mt-3 h-2 rounded-full bg-gray-100">
        <div className="h-2 rounded-full bg-gray-900" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function TrustItem({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="p-6 rounded-3xl bg-white border border-gray-200">
      <div className="text-base font-medium">{title}</div>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}

function Step({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <div className="p-6 rounded-3xl border border-gray-200 bg-white">
      <div className="h-9 w-9 rounded-2xl bg-gray-900 text-white grid place-items-center font-semibold">{n}</div>
      <div className="mt-4 font-medium">{title}</div>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
    </div>
  );
}

function PhaseCard({ badge, title, points }: { badge: string; title: string; points: string[] }) {
  return (
    <div className="p-6 rounded-3xl border border-gray-200 bg-white">
      <div className="inline-flex items-center gap-2 text-xs text-gray-700 border border-gray-200 rounded-full px-2.5 py-1">
        <span className="h-2 w-2 rounded-full bg-emerald-500" /> {badge}
      </div>
      <div className="mt-3 font-medium text-lg">{title}</div>
      <ul className="mt-3 space-y-2 text-sm text-gray-600 list-disc pl-5">
        {points.map((p, i) => <li key={i}>{p}</li>)}
      </ul>
    </div>
  );
}

function PricingCard({ id, title, price, pill, features, ctaLabel, ctaHref }:{ id?: string; title: string; price: string; pill?: string; features: string[]; ctaLabel: string; ctaHref: string; }){
  return (
    <div id={id} className="p-6 rounded-3xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between">
        <div className="text-lg font-medium">{title}</div>
        {pill && <div className="text-xs px-2.5 py-1 rounded-full border border-gray-200 text-gray-700">{pill}</div>}
      </div>
      <div className="mt-3 text-4xl font-semibold">{price}</div>
      <ul className="mt-4 space-y-2 text-sm text-gray-600 list-disc pl-5">
        {features.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
      <a href={ctaHref} className="mt-6 inline-flex px-4 py-2 rounded-2xl bg-gray-900 text-white hover:bg-black">{ctaLabel}</a>
    </div>
  );
}
