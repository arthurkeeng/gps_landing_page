import { motion } from "framer-motion";
import { MousePointerClick, UsersRound, Workflow, Rocket } from "lucide-react";

const steps = [
  { icon: MousePointerClick, title: "Choose your modules", desc: "Pick exactly the modules you need from the pricing builder." },
  { icon: UsersRound, title: "Invite your employees", desc: "Bulk import your team or invite via email in minutes." },
  { icon: Workflow, title: "Automate operations", desc: "Replace spreadsheets and manual HR work with smart workflows." },
  { icon: Rocket, title: "Scale with confidence", desc: "Add modules and seats as your company grows — no migration." },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            Live in four steps
          </h2>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-teal/40 to-transparent lg:block" />
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-24">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const right = i % 2 === 1;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`relative ${right ? "lg:mt-24 lg:pl-6" : "lg:pr-6"}`}
                >
                  <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-teal text-navy-deep">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-display text-sm font-semibold text-muted-foreground">
                        Step {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
