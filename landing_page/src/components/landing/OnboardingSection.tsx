import { motion } from "framer-motion";
import { Mail, FileSignature, FolderUp, ShieldCheck, UserCheck, Sparkles } from "lucide-react";

const flow = [
  { icon: Mail, title: "Offer Letter", desc: "Send branded offers in one click." },
  { icon: FileSignature, title: "Employee Acceptance", desc: "E-signature collected and stored." },
  { icon: FolderUp, title: "Document Collection", desc: "Tax forms, IDs, contracts." },
  { icon: ShieldCheck, title: "Identity Verification", desc: "Background and KYC checks." },
  { icon: UserCheck, title: "Manager Approval", desc: "Final review before activation." },
  { icon: Sparkles, title: "Employee Activated", desc: "Welcome email and access granted." },
];

export function OnboardingSection() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal">Onboarding</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            New hire to <span className="text-gradient-teal">day one</span> — automated
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            A guided pipeline that turns paperwork into a click-through experience for both HR and the new hire.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {flow.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="relative rounded-2xl border border-border bg-card p-5 shadow-card"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-xs font-bold text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="h-px flex-1 bg-border" />
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal/15 text-teal">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="mt-4 text-base font-semibold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
