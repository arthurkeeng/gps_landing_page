import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Minus, Plus, Sparkles, ArrowRight } from "lucide-react";
import { MODULES } from "./modules-data";

const DEFAULT_SELECTED = new Set(["hris", "payroll", "attendance", "leave"]);

export function PricingBuilder() {
  const [selected, setSelected] = useState<Set<string>>(new Set(DEFAULT_SELECTED));
  const [employees, setEmployees] = useState(150);

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const { perEmp, monthly, annual } = useMemo(() => {
    const perEmp = MODULES.filter((m) => selected.has(m.id)).reduce((s, m) => s + m.price, 0);
    const monthly = perEmp * employees;
    return { perEmp, monthly, annual: monthly * 12 };
  }, [selected, employees]);

  const fmt = (n: number) => "$" + n.toLocaleString("en-US");

  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 gradient-hero-bg opacity-60" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal">Pricing builder</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            Build your <span className="text-gradient-teal">workforce platform</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Toggle the modules you need. Set your team size. See your price instantly — no hidden fees.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* Module grid */}
          <div className="grid gap-3 sm:grid-cols-2">
            {MODULES.map((m) => {
              const Icon = m.icon;
              const isOn = selected.has(m.id);
              return (
                <button
                  key={m.id}
                  onClick={() => toggle(m.id)}
                  className={`group relative flex items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                    isOn
                      ? "border-teal bg-teal/5 shadow-glow"
                      : "border-border bg-card hover:border-foreground/30"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isOn ? "gradient-teal text-navy-deep" : "bg-muted text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold">{m.name}</p>
                      <p className="text-sm font-medium text-muted-foreground">
                        <span className="text-foreground">${m.price}</span>/emp
                      </p>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{m.description}</p>
                  </div>
                  <div
                    className={`absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                      isOn ? "border-teal bg-teal text-navy-deep" : "border-border bg-background opacity-0 group-hover:opacity-100"
                    }`}
                    aria-hidden
                  >
                    {isOn && <Check className="h-3 w-3" strokeWidth={3} />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Summary card */}
          <div className="lg:sticky lg:top-24 h-fit">
            <motion.div
              layout
              className="relative overflow-hidden rounded-3xl border border-border glass p-6 shadow-glow"
            >
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full gradient-teal opacity-20 blur-3xl" />

              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-teal" />
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Your plan</p>
              </div>

              {/* Employees stepper */}
              <div className="mt-5">
                <label className="text-xs font-medium text-muted-foreground">Number of employees</label>
                <div className="mt-2 flex items-center gap-2 rounded-xl border border-border bg-card p-1">
                  <button
                    onClick={() => setEmployees((e) => Math.max(1, e - 10))}
                    className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
                    aria-label="Decrease"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    type="number"
                    value={employees}
                    min={1}
                    onChange={(e) => setEmployees(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-transparent text-center font-display text-xl font-semibold focus:outline-none"
                  />
                  <button
                    onClick={() => setEmployees((e) => e + 10)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
                    aria-label="Increase"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <input
                  type="range"
                  min={10}
                  max={1000}
                  step={10}
                  value={Math.min(employees, 1000)}
                  onChange={(e) => setEmployees(parseInt(e.target.value))}
                  className="mt-3 w-full accent-teal"
                />
              </div>

              <div className="my-5 h-px bg-border" />

              <div className="space-y-2 text-sm">
                <Row label="Selected modules" value={`${selected.size} of ${MODULES.length}`} />
                <Row label="Per employee" value={`$${perEmp}/mo`} />
                <Row label="Employees" value={employees.toLocaleString()} />
              </div>

              <div className="my-5 h-px bg-border" />

              <div className="rounded-2xl gradient-navy p-5 text-white">
                <p className="text-xs uppercase tracking-wider text-white/60">Monthly cost</p>
                <motion.p
                  key={monthly}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-1 font-display text-4xl font-semibold"
                >
                  {fmt(monthly)}
                </motion.p>
                <p className="mt-2 text-xs text-white/70">
                  Annually <span className="font-semibold text-teal-glow">{fmt(annual)}</span>
                </p>
              </div>

              <button className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full gradient-teal px-6 py-3 text-sm font-semibold text-navy-deep transition-transform hover:scale-[1.02]">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center text-[11px] text-muted-foreground">
                14-day free trial · No credit card required
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
