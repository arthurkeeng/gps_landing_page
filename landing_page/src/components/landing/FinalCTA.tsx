import { ArrowRight, Calendar } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="px-4 py-24 sm:px-6 sm:py-32">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] gradient-navy p-10 text-white shadow-glow sm:p-16">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full gradient-teal opacity-30 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-teal-glow opacity-20 blur-3xl" />

        <div className="relative max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal-glow">Get started</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            Build your workforce <br className="hidden sm:block" />platform today
          </h2>
          <p className="mt-4 max-w-xl text-base text-white/70 sm:text-lg">
            Choose the modules you need and scale as your company grows. Setup in minutes — no
            implementation fees.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full gradient-teal px-6 py-3 text-sm font-semibold text-navy-deep transition-transform hover:scale-[1.03]"
            >
              Start Free Trial
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/10"
            >
              <Calendar className="h-4 w-4" />
              Schedule Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
