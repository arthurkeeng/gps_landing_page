import { Github, Linkedin, Twitter, Youtube } from "lucide-react";

const columns = [
  { title: "Product", links: ["HRIS", "Payroll", "Attendance", "Onboarding", "Analytics"] },
  { title: "Solutions", links: ["Startups", "Mid-market", "Enterprise", "Remote teams", "Global"] },
  { title: "Resources", links: ["Docs", "Guides", "Webinars", "Changelog", "Status"] },
  { title: "Company", links: ["About", "Customers", "Careers", "Press", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "DPA", "Cookies"] },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_3fr]">
          <div>
            <div className="flex items-center gap-2">
              <div className="relative h-8 w-8 overflow-hidden rounded-lg gradient-teal">
                <div className="absolute inset-[3px] rounded-md bg-navy-deep flex items-center justify-center">
                  <span className="font-display text-[11px] font-bold text-teal-glow">GW</span>
                </div>
              </div>
              <span className="font-display text-base font-semibold tracking-tight">GPS Workforce</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              The modular workforce operating system. Onboard, pay, manage and grow your team — from one platform.
            </p>
            <div className="mt-6 flex gap-2">
              {[Twitter, Linkedin, Github, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-accent/10 hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="text-xs font-semibold uppercase tracking-wider text-foreground">{c.title}</p>
                <ul className="mt-3 space-y-2">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">© 2026 GPS Workforce, Inc. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Made for modern HR teams.</p>
        </div>
      </div>
    </footer>
  );
}
