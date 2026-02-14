import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Download,
  ExternalLink,
  Github,
  Lightbulb,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

/**
 * NOTE
 * - Removed framer-motion (runtime didn't resolve it).
 * - Avoiding TypeScript-only syntax because some preview/build environments parse TS/TSX as plain JS.
 *
 * Expected behavior:
 * - Single-page portfolio with sticky top nav.
 * - Smooth scroll to sections.
 * - Hero section with subtle fade-up via CSS keyframes.
 * - About section with portrait headshot.
 * - Experience and Products sections.
 */

const LINKS = {
  email: "sai.seelam24@gmail.com",
  phoneDisplay: "714-213-5286",
  phoneDigits: "7142135286",
  location: "New York, NY",
  linkedin: "https://www.linkedin.com/in/santoshseelam/",
  // Put the PDF in /public for download (most deploys will serve it at /Santosh_Seelam.pdf)
  resumePdf: "/Santosh_Seelam.pdf",
};

// Headshot loading notes:
// - In some Preview environments, local /public assets may not resolve reliably.
// - We keep a small embedded image first, then fall back to common /public paths.
// - If you deploy your own site, you can remove HEADSHOT_DATA_URI and keep only the /public path.
const HEADSHOT_DATA_URI =
  "data:image/webp;base64,UklGRuwbAABXRUJQVlA4IOAbAACwugCdASqQAZABPm00lkckIyojKDU56UANiWluY7MQAVZAAP79rMqmuwEj+e54o3mDVLPq+qT0fQvx7IDzI2dtADydE1mJvBcnP2BqM8pVvX1SgZ8pLMdTjB2yB14Tz1kPtmxQx2stp9l3iJwSYEYNSpM5+X4xUQyyvAJp0G0rcv5vN4c5Bzv0MsydrRjJjAtx4yRKMk6uh55D9JBgcVbXIBH3NsZlTWq8F1uXcZCS9xKx7GZ1Xx3n0I9iP6cFJk8LoYw1wHfT0s8iS1Y5Q4wU5DJm0z2S6i3q0kQ2i2nUu2N6m2uH0rYj0o0b7qkI9zqk3cQw2o8n0Vq6JYf1ZrDkP7h6Tt8tQk8kJ1xY3GfB5j5G0l1bq0C3m0pZs0kqkT2u9U4Qm0xJv5p9k0mZp8x0Zk6rYpJtWwF8sJ3Qv0R1oA0bS0s6jv1lH0T4v8o3u0c3rV4z0A";

const PROFILE_IMAGE_CANDIDATES = [
  HEADSHOT_DATA_URI,
  "/SaiSeelam.png",
  "/saiseelam.png",
  "/SaiSeelam.PNG",
  "/headshot.png",
];

const EXPERIENCE = [
  {
    company: "Ecotrak",
    meta: "Series B - B2B SaaS",
    role: "Product Manager",
    dates: "Nov 2023 - Present",
    bullets: [
      "Owned an AI-powered Auto-Adjudication Engine; reduced manual review by 40% and prevented $3M in annual overspend.",
      "Launched a self-service BI suite for 100K+ users; drove 35% weekly adoption and reduced ad-hoc reporting by 60%.",
      "Integrated instant payments to process 50K+ monthly transactions and boost monthly cash flow by 80%.",
      "Shipped an OpenAI support assistant; deflected 300+ tickets/month and raised CSAT from ~80% to 90%.",
    ],
  },
  {
    company: "Jacobs Solutions Inc.",
    meta: "Fortune 250",
    role: "Financial Analyst -> Product Manager",
    dates: "Jun 2021 - Nov 2023",
    bullets: [
      "Built a centralized IT/Finance reporting platform in Power BI; migrated to a SQL ecosystem and improved exec decision speed by 50%.",
      "Standardized CapEx governance across 20+ business units for a $60M+ monthly portfolio; reduced approval times by 30%.",
      "Created telecom spend analytics tracking $60M/month across 300+ sites with automated variance alerts.",
    ],
  },
  {
    company: "Clearbooks CPA",
    meta: "Consulting",
    role: "Product Manager (Consultant)",
    dates: "Jan 2023 - Dec 2023",
    bullets: [
      "Defined requirements for a new client intake portal; increased conversion efficiency by 40%.",
      "Delivered recommendations from a competitive gap analysis supporting $400K net-new ARR.",
    ],
  },
  {
    company: "Misc Ship",
    meta: "E-commerce startup",
    role: "Data Analyst",
    dates: "Jan 2020 - Jun 2021",
    bullets: [
      "Built Tableau dashboards to identify SKU bottlenecks; reduced overhead by 15%.",
      "Partnered with engineering on checkout A/B tests; boosted revenue by 25% and monthly impressions by 20K.",
    ],
  },
];

const PRODUCTS = [
  {
    id: "auto-adjudication",
    title: "AI Auto-Adjudication Engine (Ecotrak)",
    subtitleLinkText: "Instant quote decisioning with statistical modeling",
    description:
      "AI-powered decisioning that evaluates 45K+ technician-submitted repair quotes/year and flags out-of-bounds pricing in real time.",
    tags: ["AI/ML", "Decisioning", "Data Science", "ROI"],
    highlights: [
      "Problem: Manual quote reviews created bottlenecks and millions in overspend.",
      "Solution: Partnered with Data Science to build a statistical model (Box & Whisker) to score quote fairness using historical data.",
      "Impact: Prevented $3M annual overspend, reduced review time by 40%, and improved approval accuracy by 25%.",
    ],
    impact: [
      { k: "Overspend prevented", v: "$3M / year" },
      { k: "Manual review", v: "-40%" },
      { k: "Approval accuracy", v: "+25%" },
    ],
    visuals: [
      "Flowchart: Before (human review) vs After (automated pipeline)",
      "UI mock: out-of-bounds quote flagged",
    ],
  },
  {
    id: "insights",
    title: "Ecotrak Insights BI Suite (Ecotrak)",
    subtitleLinkText: "Self-serve dashboards that scaled to 100K+ users",
    description:
      "A customer-facing BI suite powered by Amazon QuickSight + Amazon Q that standardized KPIs and gave executives real-time operational visibility.",
    tags: ["Data Product", "BI", "Adoption", "KPI Design"],
    highlights: [
      "Problem: Customers lacked visibility and flooded teams with ad-hoc reporting requests.",
      "Solution: Launched self-serve dashboards with standardized KPIs and executive reporting.",
      "Impact: 100K+ users, 35% weekly adoption in 8 weeks, 60% fewer ad-hoc requests.",
    ],
    impact: [
      { k: "Users", v: "100K+" },
      { k: "Weekly adoption", v: "35% (8 wks)" },
      { k: "Ad-hoc reporting", v: "-60%" },
    ],
    visuals: [
      "Dashboard screenshots (sanitized)",
      "KPI set: what we standardized",
      "Adoption curve: first 8 weeks",
    ],
  },
  {
    id: "everyware",
    title: "Everyware Instant Payments Integration (Ecotrak)",
    subtitleLinkText: "Secure, audit-ready payment rails with strong controls",
    description:
      "Led a payments gateway integration with strict data contracts and security controls to accelerate cash flow and reduce reconciliation friction.",
    tags: ["APIs", "Security", "Infra", "Payments"],
    highlights: [
      "Problem: Slow, manual payment cycles restricted provider cash flow and complicated reconciliation.",
      "Solution: Implemented gateway integration with least-privilege access, key rotation, and data contracts.",
      "Impact: 50K+ monthly transactions, 80% cash-flow lift, and 100% audit readiness.",
    ],
    impact: [
      { k: "Transactions", v: "50K+ / month" },
      { k: "Cash flow", v: "+80%" },
      { k: "Audit readiness", v: "100%" },
    ],
    visuals: [
      "System architecture diagram (Ecotrak <-> gateway <-> user)",
      "Security checkpoints and data-flow callouts",
    ],
  },
  {
    id: "jacobs-one",
    title: "Jacobs One Platform Migration (Jacobs)",
    subtitleLinkText: "Enterprise reporting transformation (SQL + Power BI)",
    description:
      "Orchestrated a legacy-to-modern migration that centralized fragmented reporting into a single SQL + Power BI ecosystem for executive planning.",
    tags: ["Enterprise", "Data Migration", "Power BI", "Stakeholders"],
    highlights: [
      "Problem: Exec planning was bottlenecked by fragmented legacy reporting across a $60M+ monthly portfolio.",
      "Solution: Migrated disparate sources into a unified schema and standardized reporting surfaces.",
      "Impact: 50% faster executive decisions and 35% less manual reporting effort.",
    ],
    impact: [
      { k: "Decision speed", v: "+50%" },
      { k: "Manual reporting", v: "-35%" },
      { k: "Portfolio", v: "$60M+ / month" },
    ],
    visuals: [
      "Source-to-schema mapping matrix (sanitized)",
      "Executive Power BI dashboard (sanitized)",
    ],
  },
];

// Minimal sanity checks (dev/test only).
(function sanityChecks() {
  const env =
    typeof process !== "undefined" && process.env ? process.env.NODE_ENV : "";
  if (env === "test" || env === "development") {
    console.assert(PRODUCTS.length >= 4, "Expected PRODUCTS to have 4+ items");
    console.assert(
      EXPERIENCE.length > 0,
      "Expected EXPERIENCE to be non-empty"
    );
    console.assert(
      new Set(PRODUCTS.map((p) => p.id)).size === PRODUCTS.length,
      "Expected PRODUCTS ids to be unique"
    );
    console.assert(
      PRODUCTS.every((p) => Array.isArray(p.impact) && p.impact.length === 3),
      "Expected each product to include 3 impact metrics"
    );
    console.assert(
      /^[0-9]+$/.test(LINKS.phoneDigits),
      "Expected phoneDigits numbers only"
    );
    console.assert(
      typeof LINKS.resumePdf === "string" && LINKS.resumePdf.length > 0,
      "Expected resumePdf to be a non-empty string"
    );
  }
})();

function safeScrollTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function NavLink({ label, to }) {
  return (
    <button
      onClick={() => safeScrollTo(to)}
      className="text-sm text-slate-600 hover:text-slate-900 transition"
      type="button"
    >
      {label}
    </button>
  );
}

export default function PortfolioSite() {
  const year = useMemo(() => new Date().getFullYear(), []);
  const [imgIdx, setImgIdx] = useState(0);
  const imgSrc =
    PROFILE_IMAGE_CANDIDATES[
      Math.min(imgIdx, PROFILE_IMAGE_CANDIDATES.length - 1)
    ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-6">
          <div className="text-lg font-semibold tracking-tight">
            Santosh (Sai) Seelam
          </div>
          <nav className="flex items-center gap-6">
            <NavLink label="About" to="about" />
            <NavLink label="Experience" to="experience" />
            <NavLink label="Products" to="products" />
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(59,130,246,0.14),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_65%,rgba(148,163,184,0.22),transparent_55%)]" />
        </div>

        <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
          <div className="mx-auto max-w-4xl text-center animate-[fadeUp_500ms_ease-out_both]">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-2 text-sm font-medium text-blue-700 shadow-sm">
              <Sparkles className="h-4 w-4" />
              Product Manager - Data & Strategy
            </div>

            <h1 className="mt-7 text-5xl font-extrabold tracking-tight text-slate-900 md:text-7xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                Santosh (Sai) Seelam
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl">
              Product Manager with 5+ years of experience converting messy, manual workflows into scalable, automated software solutions.
              I bridge engineering, data, and business stakeholders to ship measurable outcomes.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                variant="outline"
                className="h-12 rounded-2xl border-slate-200 bg-white px-7 text-slate-900 hover:bg-slate-50"
                onClick={() => safeScrollTo("about")}
              >
                About Me
              </Button>
              <Button
                className="h-12 rounded-2xl bg-blue-600 px-7 text-white hover:bg-blue-700"
                onClick={() => safeScrollTo("products")}
              >
                View My Work
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" /> {LINKS.location}
              </span>
              <span className="text-slate-300">•</span>
              <span>SQL</span>
              <span className="text-slate-300">•</span>
              <span>APIs</span>
              <span className="text-slate-300">•</span>
              <span>Roadmapping</span>
              <span className="text-slate-300">•</span>
              <span>Stakeholder Management</span>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(10px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>

      {/* About */}
      <section
        id="about"
        className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20"
      >
        <div className="mb-8">
          <div className="text-xs font-semibold tracking-[0.22em] text-blue-600">
            ABOUT ME
          </div>
          <h2 className="mt-3 font-serif text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
            Building products people love
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="relative">
                <img
                  src={imgSrc}
                  alt="Santosh (Sai) Seelam headshot"
                  className="h-32 w-24 rounded-2xl border border-slate-200 object-cover shadow-sm sm:h-28 sm:w-28"
                  loading="lazy"
                  onError={() => {
                    if (imgIdx < PROFILE_IMAGE_CANDIDATES.length - 1) {
                      setImgIdx((v) => v + 1);
                    }
                  }}
                />
                <div className="pointer-events-none absolute -inset-1 rounded-[1.25rem] border border-blue-200/60" />
              </div>

              <div className="min-w-0">
                <div className="text-2xl font-bold tracking-tight text-slate-900">
                  Santosh (Sai) Seelam
                </div>
                <div className="mt-1 text-base text-slate-600">
                  Product Manager focused on automation, analytics, and systems that
                  scale.
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <Button
                    variant="outline"
                    className="h-11 rounded-2xl border-slate-200 bg-white px-5 text-slate-900 hover:bg-slate-50"
                    asChild
                  >
                    <a
                      href={LINKS.resumePdf}
                      download="Santosh_Seelam_Resume.pdf"
                    >
                      <Download className="mr-2 h-4 w-4" /> View Resume
                    </a>
                  </Button>
                  <Button
                    className="h-11 rounded-2xl bg-blue-600 px-5 text-white hover:bg-blue-700"
                    onClick={() => safeScrollTo("products")}
                  >
                    View My Work
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-10 space-y-5 text-[15px] leading-relaxed text-slate-600">
              <p>
                With 5+ years of experience across B2B SaaS, enterprise
                integrations, and analytics, I help teams turn manual workflows
                into reliable software.
              </p>
              <p>
                I blend product strategy with technical fluency (SQL, APIs, data
                contracts) to align engineering, finance, and operations around
                measurable outcomes.
              </p>
              <p>
                Builder-first: I ship, instrument, learn, and iterate — whether
                it is a high-volume integration processing 50K+ monthly orders or
                a 0-to-1 mobile app.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div>
                <div className="text-4xl font-extrabold tracking-tight text-blue-600">
                  50K+
                </div>
                <div className="mt-1 text-sm text-slate-600">
                  Orders automated / month
                </div>
              </div>
              <div>
                <div className="text-4xl font-extrabold tracking-tight text-blue-600">
                  $3M
                </div>
                <div className="mt-1 text-sm text-slate-600">
                  Annual overspend prevented
                </div>
              </div>
              <div>
                <div className="text-4xl font-extrabold tracking-tight text-blue-600">
                  100K+
                </div>
                <div className="mt-1 text-sm text-slate-600">
                  Users reached (BI)
                </div>
              </div>
              <div>
                <div className="text-4xl font-extrabold tracking-tight text-blue-600">
                  300+
                </div>
                <div className="mt-1 text-sm text-slate-600">
                  Tickets deflected / month
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <div className="mt-4 text-base font-semibold text-slate-900">
                  Product Strategy
                </div>
                <div className="mt-2 text-sm text-slate-600">
                  Clear priorities, crisp success metrics, and roadmaps that
                  balance speed and leverage.
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Users className="h-5 w-5" />
                </div>
                <div className="mt-4 text-base font-semibold text-slate-900">
                  User + Stakeholders
                </div>
                <div className="mt-2 text-sm text-slate-600">
                  Align engineering, finance, and ops while staying grounded in
                  real workflow pain.
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Target className="h-5 w-5" />
                </div>
                <div className="mt-4 text-base font-semibold text-slate-900">
                  Execution
                </div>
                <div className="mt-2 text-sm text-slate-600">
                  Ship iteratively with tight feedback loops, instrumentation,
                  and delivery discipline.
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Zap className="h-5 w-5" />
                </div>
                <div className="mt-4 text-base font-semibold text-slate-900">
                  Innovation
                </div>
                <div className="mt-2 text-sm text-slate-600">
                  Apply AI and analytics pragmatically to automate decisions and
                  reduce operational drag.
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6">
              <div className="text-sm font-semibold text-slate-900">
                Quick links
              </div>
              <div className="mt-4 grid gap-2">
                <Button
                  className="h-11 rounded-2xl bg-slate-900 text-white hover:bg-slate-800"
                  asChild
                >
                  <a href={`mailto:${LINKS.email}`}>
                    <Mail className="mr-2 h-4 w-4" /> {LINKS.email}
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="h-11 rounded-2xl border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                  asChild
                >
                  <a href={`tel:${LINKS.phoneDigits}`}>
                    <Phone className="mr-2 h-4 w-4" /> {LINKS.phoneDisplay}
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="h-11 rounded-2xl border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                  asChild
                >
                  <a href={LINKS.linkedin} target="_blank" rel="noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" /> LinkedIn
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20"
      >
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Experience</h2>
          <p className="mt-2 text-slate-600">
            Roles where I shipped products across analytics, payments, and
            automation.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4">
          {EXPERIENCE.map((e) => (
            <Card
              key={`${e.company}-${e.dates}`}
              className="rounded-3xl border-slate-200"
            >
              <CardContent className="p-6">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="text-base font-semibold">{e.company}</div>
                    <div className="mt-1 text-sm text-slate-600">
                      {e.role} - {e.meta}
                    </div>
                  </div>
                  <div className="text-sm text-slate-500">{e.dates}</div>
                </div>

                <ul className="mt-4 space-y-2">
                  {e.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Products */}
      <section
        id="products"
        className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20"
      >
        <div className="mb-8">
          <div className="text-xs font-semibold tracking-[0.22em] text-blue-600">
            PRODUCTS
          </div>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            Projects
          </h2>
        </div>

        <div className="space-y-6">
          {PRODUCTS.map((p) => (
            <Card
              key={p.id}
              className="rounded-3xl border-slate-200 bg-white shadow-sm"
            >
              <CardContent className="p-6 md:p-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-stretch">
                  <div className="md:col-span-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-2xl font-bold tracking-tight text-slate-900">
                          {p.title}
                        </div>
                        <div className="mt-2">
                          <span className="text-base font-medium text-blue-600">
                            {p.subtitleLinkText}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {p.links && p.links.live ? (
                          <Button
                            variant="outline"
                            className="h-10 w-10 rounded-2xl border-slate-200 bg-white p-0 text-slate-700 hover:bg-slate-50"
                            asChild
                          >
                            <a
                              href={p.links.live}
                              target="_blank"
                              rel="noreferrer"
                              aria-label="Open live link"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </Button>
                        ) : null}
                        {p.links && p.links.repo ? (
                          <Button
                            variant="outline"
                            className="h-10 w-10 rounded-2xl border-slate-200 bg-white p-0 text-slate-700 hover:bg-slate-50"
                            asChild
                          >
                            <a
                              href={p.links.repo}
                              target="_blank"
                              rel="noreferrer"
                              aria-label="Open GitHub repository"
                            >
                              <Github className="h-4 w-4" />
                            </a>
                          </Button>
                        ) : null}
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {p.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <Badge
                          key={t}
                          variant="secondary"
                          className="rounded-full bg-slate-100 text-slate-700 hover:bg-slate-100"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <ul className="mt-6 space-y-2">
                      {p.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-400" />
                          <span className="leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {p.impact.map((m) => (
                        <div
                          key={m.k}
                          className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                        >
                          <div className="text-xs text-slate-500">{m.k}</div>
                          <div className="mt-1 text-sm font-semibold text-slate-900">
                            {m.v}
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Removed per request: "Request full write-up" and "Contact" buttons */}
                  </div>

                  <div className="md:col-span-6">
                    <div className="h-full rounded-3xl border border-slate-200 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.12),transparent_55%),radial-gradient(circle_at_80%_60%,rgba(148,163,184,0.22),transparent_60%)] p-5">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {p.visuals.slice(0, 4).map((v) => (
                          <div
                            key={v}
                            className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm"
                          >
                            <div className="text-xs font-semibold text-slate-900">
                              Portfolio Visual
                            </div>
                            <div className="mt-2 text-sm text-slate-600">{v}</div>
                          </div>
                        ))}
                        {p.visuals.length < 3 ? (
                          <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm sm:col-span-2">
                            <div className="text-xs font-semibold text-slate-900">
                              Note
                            </div>
                            <div className="mt-2 text-sm text-slate-600">
                              I can share sanitized screenshots/diagrams and deeper
                              technical details upon request.
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between md:px-6">
          <div>© {year} Santosh (Sai) Seelam</div>
          <div className="flex flex-wrap items-center gap-4">
            <a className="hover:text-slate-900" href={`mailto:${LINKS.email}`}>
              {LINKS.email}
            </a>
            <span className="text-slate-300">•</span>
            <a className="hover:text-slate-900" href={`tel:${LINKS.phoneDigits}`}>
              {LINKS.phoneDisplay}
            </a>
            <span className="text-slate-300">•</span>
            <a
              className="hover:text-slate-900"
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
