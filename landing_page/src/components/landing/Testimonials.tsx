import { Star } from "lucide-react";

const items = [
  {
    quote: "We replaced four tools with GPS Workforce and cut HR ops time in half. The modular pricing meant we only paid for what we actually use.",
    name: "Amara Okafor", role: "Head of People", company: "Lumenix",
  },
  {
    quote: "Payroll used to take three days. With GPS Workforce it runs in under an hour, with full audit trails our finance team loves.",
    name: "Daniel Park", role: "CFO", company: "Northwind Labs",
  },
  {
    quote: "Onboarding 40 engineers in a quarter would have been impossible without this. The workflows just work out of the box.",
    name: "Priya Shah", role: "VP Operations", company: "Helio Robotics",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal">Customers</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            Loved by modern HR teams
          </h2>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {items.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-card"
            >
              <div className="flex gap-0.5 text-teal">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-teal font-display text-sm font-bold text-navy-deep">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role} · {t.company}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
