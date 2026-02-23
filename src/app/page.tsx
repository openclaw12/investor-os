"use client";

import {
  Building2,
  Brain,
  Map,
  TrendingUp,
  Shield,
  BarChart3,
  Filter,
  Layers,
  Zap,
  ArrowRight,
  Check,
  Star,
  ChevronRight,
  Building,
  Factory,
  Hotel,
  Trees,
  Home,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

const stats = [
  { label: "Markets", value: "200+", icon: Map },
  { label: "Properties", value: "50K+", icon: Building2 },
  { label: "Deal Scoring", value: "AI", icon: Brain },
  { label: "Real-Time Data", value: "Live", icon: Zap },
];

const features = [
  {
    icon: Brain,
    title: "AI Deal Analysis",
    description:
      "Deep learning models score every deal across 40+ financial and market variables in seconds.",
  },
  {
    icon: Filter,
    title: "Advanced Filters",
    description:
      "Drill into any market with hyper-specific filters for cap rate, NOI, price per unit, and more.",
  },
  {
    icon: Map,
    title: "Interactive Maps",
    description:
      "Explore heatmaps of rent growth, vacancy, appreciation, and demographic trends at the zip level.",
  },
  {
    icon: Layers,
    title: "Portfolio Tracking",
    description:
      "Track your entire portfolio in one dashboard with real-time valuations and performance metrics.",
  },
  {
    icon: BarChart3,
    title: "Market Intelligence",
    description:
      "Stay ahead with macro and micro market data, supply pipeline analysis, and trend forecasting.",
  },
  {
    icon: Shield,
    title: "Risk Assessment",
    description:
      "Quantified risk scores factor in market volatility, tenant concentration, and regulatory exposure.",
  },
];

const propertyTypes = [
  {
    icon: Home,
    label: "Residential",
    desc: "SFR, townhomes, condos",
    color: "from-emerald-500 to-emerald-700",
  },
  {
    icon: Users,
    label: "Multifamily",
    desc: "Duplexes to 500+ unit complexes",
    color: "from-cyan-500 to-cyan-700",
  },
  {
    icon: Building,
    label: "Commercial",
    desc: "Office, retail, mixed-use",
    color: "from-violet-500 to-violet-700",
  },
  {
    icon: Factory,
    label: "Industrial",
    desc: "Warehouse, logistics, flex",
    color: "from-amber-500 to-amber-700",
  },
  {
    icon: Hotel,
    label: "Specialty",
    desc: "Hospitality, self-storage, medical",
    color: "from-rose-500 to-rose-700",
  },
];

const aiModes = [
  {
    icon: BarChart3,
    title: "Underwriter",
    description:
      "Auto-generate full pro formas with projected NOI, cash-on-cash return, IRR, and sensitivity tables.",
  },
  {
    icon: TrendingUp,
    title: "Market Analyst",
    description:
      "Macro and submarket trend reports with population growth, job data, and supply pipeline analysis.",
  },
  {
    icon: Building2,
    title: "Developer",
    description:
      "Highest-and-best-use analysis, zoning feasibility, and construction cost modeling for any parcel.",
  },
  {
    icon: Shield,
    title: "Risk Advisor",
    description:
      "Scenario analysis across rate changes, vacancy spikes, and cap rate expansion to stress-test deals.",
  },
  {
    icon: Trees,
    title: "Legal Summary",
    description:
      "Parse lease abstracts, loan docs, and municipal codes into plain-language summaries with key flags.",
  },
];

const pricingTiers = [
  {
    name: "Starter",
    price: 49,
    description:
      "For individual investors getting started with data-driven deal analysis.",
    features: [
      "Up to 25 saved searches",
      "AI deal scoring",
      "5 markets",
      "Basic filters",
      "Email support",
      "Weekly market digests",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Pro",
    price: 149,
    description:
      "For active investors and small teams scaling their portfolio with AI.",
    features: [
      "Unlimited saved searches",
      "All AI modes",
      "50 markets",
      "Advanced filters & alerts",
      "Portfolio tracking",
      "Priority support",
      "API access",
      "Custom reports",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Institutional",
    price: 499,
    description:
      "For funds, brokerages, and teams that need full platform power.",
    features: [
      "Everything in Pro",
      "200+ markets",
      "Unlimited users",
      "Custom AI models",
      "Dedicated account manager",
      "SSO & compliance",
      "Bulk data export",
      "White-label options",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "API Docs", "Changelog"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Resources: ["Help Center", "Guides", "Webinars", "Community", "Status"],
  Legal: ["Privacy", "Terms", "Security", "GDPR"],
};

/* -------------------------------------------------------------------------- */
/*  Animation helpers                                                         */
/* -------------------------------------------------------------------------- */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: "easeOut" as const },
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true, margin: "-60px" },
};

const staggerChild = {
  initial: { opacity: 0, y: 24 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
  viewport: { once: true },
};

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white overflow-x-hidden">
      {/* ------------------------------------------------------------------ */}
      {/*  Nav                                                               */}
      {/* ------------------------------------------------------------------ */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/60 bg-[#09090b]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500">
              <Building2 className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Investor<span className="text-emerald-400">OS</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {["Features", "Property Types", "AI Modes", "Pricing"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-sm text-zinc-400 transition-colors hover:text-white"
                >
                  {item}
                </a>
              )
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              Log In
            </Link>
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ size: "sm" }))}
            >
              Get Started <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* ------------------------------------------------------------------ */}
      {/*  Hero                                                              */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative grid-pattern pt-32 pb-20 md:pt-44 md:pb-32">
        {/* Glow effects */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-emerald-500/[0.07] blur-[120px]" />
          <div className="absolute right-0 top-40 h-[400px] w-[400px] rounded-full bg-cyan-500/[0.05] blur-[100px]" />
          <div className="absolute left-0 top-60 h-[300px] w-[300px] rounded-full bg-violet-500/[0.04] blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <motion.div {...fadeUp}>
            <Badge className="mb-6 border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
              <Zap className="mr-1.5 h-3 w-3" /> Now in Public Beta
            </Badge>
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
            className="mx-auto max-w-4xl text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
          >
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent glow-text">
              InvestorOS
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-xl font-semibold text-zinc-200 sm:text-2xl md:text-3xl"
          >
            The Ultimate Real Estate Intelligence Platform
          </motion.p>

          <motion.p
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.3 }}
            className="mx-auto mt-5 max-w-xl text-base text-zinc-400 sm:text-lg"
          >
            AI-powered deal analysis, underwriting, and market intelligence
            across every property type — so you never miss a winning deal again.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.4 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ size: "xl" }))}
            >
              Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="#features"
              className={cn(buttonVariants({ size: "xl", variant: "outline" }))}
            >
              Watch Demo <ChevronRight className="ml-1 h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  Stats Bar                                                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="border-y border-zinc-800/60 bg-zinc-900/50">
        <motion.div
          {...fadeUp}
          className="mx-auto grid max-w-5xl grid-cols-2 divide-x divide-zinc-800/60 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-2 py-8 px-4 text-center"
            >
              <s.icon className="h-5 w-5 text-emerald-400" />
              <span className="text-2xl font-bold text-white sm:text-3xl">
                {s.value}
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  Features                                                          */}
      {/* ------------------------------------------------------------------ */}
      <section id="features" className="relative py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4">Platform Features</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                win more deals
              </span>
            </h2>
            <p className="mt-4 text-zinc-400">
              A vertically-integrated toolkit built for modern real estate
              investors, from sourcing to close.
            </p>
          </motion.div>

          <motion.div
            {...staggerContainer}
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((f) => (
              <motion.div key={f.title} {...staggerChild}>
                <Card className="group h-full transition-colors hover:border-emerald-500/30">
                  <CardHeader>
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <CardTitle>{f.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {f.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  Property Types                                                    */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="property-types"
        className="relative border-y border-zinc-800/60 bg-zinc-900/30 py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4">Coverage</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Every property type.{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                One platform.
              </span>
            </h2>
            <p className="mt-4 text-zinc-400">
              InvestorOS covers the full spectrum of commercial and residential
              real estate so you can analyze any deal, anywhere.
            </p>
          </motion.div>

          <motion.div
            {...staggerContainer}
            className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5"
          >
            {propertyTypes.map((pt) => (
              <motion.div key={pt.label} {...staggerChild}>
                <div className="group flex flex-col items-center gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 text-center transition-all hover:border-zinc-700 hover:bg-zinc-800/50">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${pt.color} shadow-lg`}
                  >
                    <pt.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">{pt.label}</p>
                    <p className="mt-1 text-xs text-zinc-500">{pt.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  AI Modes                                                          */}
      {/* ------------------------------------------------------------------ */}
      <section id="ai-modes" className="relative py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-emerald-500/[0.05] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4">
              <Brain className="mr-1.5 h-3 w-3" /> AI Engine
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Five AI modes.{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Infinite edge.
              </span>
            </h2>
            <p className="mt-4 text-zinc-400">
              Switch between purpose-built AI personas to get exactly the
              analysis you need, from quick underwriting to full legal review.
            </p>
          </motion.div>

          <motion.div
            {...staggerContainer}
            className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {aiModes.map((mode, i) => (
              <motion.div
                key={mode.title}
                {...staggerChild}
                className={
                  i === aiModes.length - 1
                    ? "sm:col-span-2 lg:col-span-1"
                    : ""
                }
              >
                <Card className="group h-full transition-colors hover:border-cyan-500/30">
                  <CardHeader>
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 text-cyan-400 transition-colors group-hover:from-emerald-500/30 group-hover:to-cyan-500/30">
                        <mode.icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-base">
                        {mode.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {mode.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  Pricing                                                           */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="pricing"
        className="relative border-y border-zinc-800/60 bg-zinc-900/30 py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-6">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <Badge className="mb-4">Pricing</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Simple, transparent{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                pricing
              </span>
            </h2>
            <p className="mt-4 text-zinc-400">
              Start free for 14 days. No credit card required. Scale up as your
              portfolio grows.
            </p>
          </motion.div>

          <motion.div
            {...staggerContainer}
            className="mt-16 grid gap-8 lg:grid-cols-3"
          >
            {pricingTiers.map((tier) => (
              <motion.div key={tier.name} {...staggerChild}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-8 transition-all ${
                    tier.popular
                      ? "gradient-border border-transparent bg-zinc-900 shadow-2xl shadow-emerald-500/10"
                      : "border-zinc-800 bg-zinc-900/60 hover:border-zinc-700"
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <Badge className="border-emerald-500/30 bg-emerald-500/20 text-emerald-300 shadow-lg shadow-emerald-500/20">
                        <Star className="mr-1 h-3 w-3" /> Most Popular
                      </Badge>
                    </div>
                  )}

                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {tier.name}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-500">
                      {tier.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-white">
                      ${tier.price}
                    </span>
                    <span className="text-sm text-zinc-500">/mo</span>
                  </div>

                  <ul className="mt-8 flex flex-col gap-3">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    <Link
                      href="/dashboard"
                      className={cn(
                        buttonVariants({
                          size: "lg",
                          variant: tier.popular ? "default" : "outline",
                        }),
                        "w-full"
                      )}
                    >
                      {tier.cta} <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  Bottom CTA                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full bg-emerald-500/[0.06] blur-[120px]" />
        </div>

        <motion.div
          {...fadeUp}
          className="relative mx-auto max-w-3xl px-6 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Ready to invest{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              smarter?
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-400">
            Join thousands of investors already using InvestorOS to find,
            analyze, and close better deals faster. Start your free trial today.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ size: "xl" }))}
            >
              Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="#pricing"
              className={cn(
                buttonVariants({ size: "xl", variant: "outline" })
              )}
            >
              View Pricing
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  Footer                                                            */}
      {/* ------------------------------------------------------------------ */}
      <footer className="border-t border-zinc-800/60 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500">
                  <Building2 className="h-4 w-4 text-white" />
                </div>
                <span className="text-lg font-bold tracking-tight">
                  Investor<span className="text-emerald-400">OS</span>
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">
                The ultimate real estate intelligence platform. AI-powered deal
                analysis for every investor.
              </p>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <h4 className="text-sm font-semibold text-white">{heading}</h4>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-zinc-500 transition-colors hover:text-zinc-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/60 pt-8 sm:flex-row">
            <p className="text-xs text-zinc-600">
              &copy; {new Date().getFullYear()} InvestorOS. All rights reserved.
            </p>
            <div className="flex gap-6">
              {["Twitter", "LinkedIn", "GitHub"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs text-zinc-600 transition-colors hover:text-zinc-400"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
