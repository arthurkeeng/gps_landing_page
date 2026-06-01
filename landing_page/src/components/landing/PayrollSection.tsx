import { motion } from "framer-motion";
import { Calculator, Receipt, MinusCircle, CheckCircle2, Send, ArrowRight } from "lucide-react";

const stages = [
  { icon: Calculator, title: "Salary calculation", meta: "Auto-computed" },
  { icon: Receipt, title: "Taxes", meta: "Regional rules" },
  { icon: MinusCircle, title: "Deductions", meta: "Benefits & loans" },
  { icon: CheckCircle2, title: "Approvals", meta: "Manager sign-off" },
  { icon: Send, title: "Payouts", meta: "Direct deposit" },
];

export function PayrollSection() {
  return (
    <section className="bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal">Payroll</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
              Payroll that runs <span className="text-gradient-teal">itself</span>
            </h2>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              From salary calculation to direct deposit — automate every step of payroll with full
              audit trails, tax compliance and manager approvals built in.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Automatic tax withholdings by region",
                "Approval workflows with role-based access",
                "Direct bank payouts and payslip delivery",
                "Full audit log of every change",
              ].map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span className="text-muted-foreground">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Workflow viz */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">Payroll · June 2026</p>
              <span className="rounded-full bg-teal/15 px-2 py-0.5 text-[11px] font-medium text-teal">Processing</span>
            </div>

            <div className="mt-6 space-y-3">
              {stages.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="relative"
                  >
                    <div className="flex items-center gap-4 rounded-2xl border border-border bg-background p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/15 text-teal">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold">{s.title}</p>
                        <p className="text-xs text-muted-foreground">{s.meta}</p>
                      </div>
                      <CheckCircle2 className="h-4 w-4 text-teal" />
                    </div>
                    {i < stages.length - 1 && (
                      <div className="ml-9 flex h-4 items-center text-muted-foreground/40">
                        <ArrowRight className="h-3 w-3 rotate-90" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
