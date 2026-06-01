import { motion } from "framer-motion";
import { ArrowRight, Play, Users, Wallet, Clock, BarChart3, CheckCircle2 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="absolute inset-0 -z-10 gradient-hero-bg" />
      <div className="absolute inset-0 -z-10 grid-bg" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={0}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            <span className="text-muted-foreground">All-in-one workforce operating system</span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={1}
            className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Everything you need to <br className="hidden sm:block" />
            <span className="text-gradient-teal">manage your workforce</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={2}
            className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg"
          >
            Onboard employees, run payroll, track attendance, manage leave, store employee records
            and automate HR processes — all from one modular platform.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={3}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#pricing"
              className="group inline-flex items-center gap-2 rounded-full gradient-teal px-6 py-3 text-sm font-semibold text-navy-deep shadow-glow transition-transform hover:scale-[1.03]"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:bg-accent/10"
            >
              <Play className="h-4 w-4 fill-current" />
              Book Demo
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            custom={4}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-teal" /> 14-day free trial</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-teal" /> No credit card required</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-teal" /> Cancel anytime</span>
          </motion.div>
        </div>

        {/* Dashboard composition */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          {/* Main dashboard mock */}
          <div className="relative rounded-3xl border border-border glass shadow-glow overflow-hidden">
            <div className="flex items-center gap-1.5 border-b border-border/60 px-4 py-3">
              <div className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
              <div className="h-2.5 w-2.5 rounded-full bg-chart-4/60" />
              <div className="h-2.5 w-2.5 rounded-full bg-teal/70" />
              <div className="ml-3 rounded-md bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">app.gpsworkforce.com/dashboard</div>
            </div>
            <div className="grid gap-3 p-4 sm:grid-cols-3 sm:p-6">
              <DashKpi icon={<Users className="h-4 w-4" />} label="Employees" value="1,248" trend="+4.2%" />
              <DashKpi icon={<Wallet className="h-4 w-4" />} label="Monthly Payroll" value="$1.42M" trend="+1.8%" />
              <DashKpi icon={<Clock className="h-4 w-4" />} label="Attendance" value="96.7%" trend="+0.6%" />

              <div className="sm:col-span-2 rounded-2xl border border-border bg-card/70 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-muted-foreground">Workforce growth</p>
                  <span className="text-[10px] text-teal">Last 12 mo</span>
                </div>
                <ChartArea />
              </div>

              <div className="rounded-2xl border border-border bg-card/70 p-4">
                <p className="text-xs font-medium text-muted-foreground">Departments</p>
                <div className="mt-3 space-y-2">
                  {[
                    { name: "Engineering", pct: 42 },
                    { name: "Sales", pct: 26 },
                    { name: "Operations", pct: 18 },
                    { name: "HR", pct: 14 },
                  ].map((d) => (
                    <div key={d.name}>
                      <div className="flex justify-between text-[11px]">
                        <span>{d.name}</span><span className="text-muted-foreground">{d.pct}%</span>
                      </div>
                      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                        <div className="h-full gradient-teal" style={{ width: `${d.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating glass cards */}
          <div className="pointer-events-none absolute -left-4 top-24 hidden w-56 rotate-[-6deg] md:block animate-float-slow">
            <div className="rounded-2xl glass p-4 shadow-card">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-teal text-navy-deep">
                  <Wallet className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Payroll run</p>
                  <p className="text-sm font-semibold">Jun 2026 · Approved</p>
                </div>
              </div>
              <div className="mt-3 flex items-end justify-between">
                <span className="text-2xl font-display font-semibold">$248K</span>
                <span className="rounded-full bg-teal/15 px-2 py-0.5 text-[10px] font-medium text-teal">on time</span>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-2 top-40 hidden w-56 rotate-[5deg] md:block animate-float-slower">
            <div className="rounded-2xl glass p-4 shadow-card">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-teal-glow">
                  <BarChart3 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Attendance</p>
                  <p className="text-sm font-semibold">This week</p>
                </div>
              </div>
              <div className="mt-3 flex h-12 items-end gap-1">
                {[40, 65, 50, 80, 72, 90, 60].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm gradient-teal opacity-80" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function DashKpi({ icon, label, value, trend }: { icon: React.ReactNode; label: string; value: string; trend: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card/70 p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal/15 text-teal">{icon}</div>
      </div>
      <p className="mt-3 font-display text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-[11px] text-teal">{trend} vs last month</p>
    </div>
  );
}

function ChartArea() {
  const points = [10, 18, 16, 26, 30, 28, 38, 44, 42, 52, 60, 68];
  const max = 70;
  const w = 100;
  const h = 40;
  const step = w / (points.length - 1);
  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${i * step} ${h - (p / max) * h}`)
    .join(" ");
  const area = `${path} L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="mt-3 h-24 w-full">
      <defs>
        <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.72 0.13 184)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="oklch(0.72 0.13 184)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#g)" />
      <path d={path} fill="none" stroke="oklch(0.72 0.13 184)" strokeWidth="1.2" />
    </svg>
  );
}
