import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const steps = [
  {
    title: "60-Second Quiz",
    body: "Instantly get a proven, low-competition affiliate niche matched to your job and interests.",
  },
  {
    title: "Day 1 Profit Setup",
    body: "Pre-built landing pages, templates, email sequences, and direct links to the fastest-paying programs.",
  },
  {
    title: "Traffic That Actually Works",
    body: "Free + low-cost traffic checklist so most members see their first commission in 3–14 days.",
  },
  {
    title: "Deduct 100% of Everything",
    body: "Expense tracker + Schedule C cheat sheet so your employer and the IRS fund the whole thing.",
  },
];

const testimonials = [
  {
    quote:
      "“$1,649 in my first 26 days and deducted every penny. My paycheck didn’t change at all.”",
    name: "Alex T., Project Manager, Seattle",
  },
  {
    quote:
      "“One weekend setup → now $4,200/month part-time. My accountant actually high-fived me.”",
    name: "Jenna L., Nurse, Chicago",
  },
  {
    quote:
      "“From total skeptic to $937 in 19 days. Easiest raise I’ve ever given myself.”",
    name: "Marcus R., Engineer, Austin",
  },
];

const faqs = [
  {
    q: "Is this really zero out-of-pocket?",
    a: "Yes — every expense (including your IncomeRocket enrollment) is a legitimate Schedule C business deduction. Most members recover it instantly by adjusting their W-4 in under 10 minutes.",
  },
  {
    q: "How do I make it truly zero-cost from day 1?",
    a: "We give you an 8-minute video plus a fill-in-the-blank Form W-4 calculator. Submit the updated W-4 to HR and the extra take-home pay covers your investment on your very next paycheck.",
  },
  {
    q: "This feels like what real estate investors do…",
    a: "Exactly. Real estate pros have done this for 50+ years: start a real business, deduct expenses aggressively, lower W-4 withholding, keep the cash flow, compound wealth. IncomeRocket brings the playbook to everyday W-2 employees.",
  },
  {
    q: "Will my employer notice or care?",
    a: "Almost never. You’re simply claiming the withholding allowances you’re entitled to as a business owner. Thousands of members at Fortune 500s, hospitals, schools, and government jobs do it daily.",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <div className="hero-glow" />
      <main className="relative mx-auto flex max-w-5xl flex-col gap-20 px-6 pb-24 pt-16 sm:px-10 lg:px-0">
        <section className="relative rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-900/30 p-8 shadow-2xl lg:p-12">
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              <span className="block text-balance">
                Launch a Profitable Side Business&nbsp;from&nbsp;Day&nbsp;1 — Fully Funded by Tax Deductions
              </span>
            </h1>
            <p className="text-lg leading-relaxed text-slate-300 sm:text-xl">
              IncomeRocket is the complete done-with-you system that gets you to your first $500–$5,000/mo
              in affiliate commissions… and every dollar you invest is 100% tax-deductible.
            </p>
            <p className="text-sm uppercase tracking-[0.08em] text-slate-300">
              → Your W-2 take-home pay stays the same (or even increases) while the new income stacks on top.
            </p>
            <div className="flex flex-col gap-3 text-sm text-slate-200 sm:flex-row sm:items-center sm:gap-4">
              <Badge variant="muted" className="text-sm font-medium">
                No inventory
              </Badge>
              <Badge variant="muted" className="text-sm font-medium">
                No experience required
              </Badge>
              <Badge variant="muted" className="text-sm font-medium">
                Zero out-of-pocket feel
              </Badge>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto text-base shadow-[0_10px_40px_rgba(52,211,153,0.35)]"
              >
                <a href="#cta">Get Instant Access + Free Unlimited Coaching →</a>
              </Button>
              <p className="text-sm text-emerald-200">9,400+ employees launched in 2025</p>
            </div>
            <p className="text-sm font-medium text-amber-200">
              Sign up right now as a founding member and lock in FREE 1-on-1 coaching until you hit your first
              $1,000 in commissions (this bonus disappears soon).
            </p>
          </div>
        </section>

        <section className="space-y-8">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-emerald-300">
              How it works
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">4 steps to first commissions</h2>
            <p className="text-base text-slate-300">
              Each step is pre-built so you stay out of tech setup and focus on revenue.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="glass-card flex flex-col gap-3 rounded-2xl p-6 transition duration-200 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-lg font-semibold text-emerald-200 ring-1 ring-white/10">
                    {index + 1}
                  </span>
                  <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                </div>
                <p className="text-slate-300">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-emerald-300">
              Real results
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Members who already launched</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="glass-card rounded-2xl p-6">
                <p className="text-lg font-semibold text-white leading-snug">{item.quote}</p>
                <p className="mt-4 text-sm text-emerald-200">{item.name}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-emerald-300">FAQ</p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Clear and confidence-building</h2>
          </div>
          <div className="grid gap-4">
            {faqs.map((item) => (
              <div key={item.q} className="glass-card rounded-2xl p-5">
                <h3 className="text-lg font-semibold text-white">{item.q}</h3>
                <p className="mt-2 text-slate-300">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="cta"
          className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-r from-emerald-500/15 via-cyan-500/15 to-transparent p-8 shadow-2xl lg:p-12"
        >
          <div className="absolute -left-20 -top-24 h-48 w-48 rounded-full bg-emerald-500/25 blur-3xl" />
          <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-cyan-400/25 blur-3xl" />
          <div className="relative space-y-6">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Sign Up Now & Get FREE Unlimited 1-on-1 Coaching
            </h2>
            <p className="text-lg text-slate-200">
              We’ll personally work with you until you earn your first $1,000 in affiliate commissions — only
              available for founding members who join today.
            </p>
            <p className="text-base text-emerald-200">
              30-Day “First $1,000” Guarantee: follow the system. If you don’t hit at least $1,000 in commissions in
              your first 30 days, we’ll keep coaching you for free until you do.
            </p>
            <Button asChild size="lg" className="w-full sm:w-auto text-base shadow-[0_10px_40px_rgba(52,211,153,0.35)]">
              <a href="#">Yes — Give Me Access + Free Unlimited Coaching Right Now</a>
            </Button>
            <p className="text-xs text-slate-400">
              IncomeRocket provides education and tools only — not tax or legal advice. Changing your W-4 is your
              responsibility. Always consult a qualified tax professional. Results not typical.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
