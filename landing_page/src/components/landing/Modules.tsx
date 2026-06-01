import { motion } from "framer-motion";
import { MODULES } from "./modules-data";

export function Modules() {
  return (
    <section id="modules" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal">Platform</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            One platform. <span className="text-gradient-teal">Ten modules.</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Choose only the modules your team needs. Add more as you grow — never pay for what you don't use.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {MODULES.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: (i % 5) * 0.05, duration: 0.5 }}
                className="group relative rounded-2xl border border-border bg-card p-5 transition-all hover:border-teal/50 hover:shadow-glow"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal/20 to-teal-glow/10 text-teal transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{m.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{m.description}</p>
                <p className="mt-4 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">${m.price}</span> / employee / mo
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
