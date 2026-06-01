import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "How does pricing work?",
    a: "Pricing is per employee, per month, per module. Use our pricing builder to select the modules you need — your monthly bill is the sum of those modules multiplied by your active employee count.",
  },
  {
    q: "Can we buy only one module?",
    a: "Absolutely. GPS Workforce is fully modular. Start with just one module (for example Payroll) and add others later. There is no minimum bundle.",
  },
  {
    q: "Can payroll work without attendance?",
    a: "Yes. Each module is independent. Payroll runs on salary structures you define; attendance is optional and only adds hourly/timesheet logic when enabled.",
  },
  {
    q: "How secure is employee data?",
    a: "Data is encrypted in transit and at rest using AES-256. We are SOC 2 Type II compliant, support SSO and role-based access, and host data in your region of choice.",
  },
  {
    q: "Can we upgrade later?",
    a: "Yes — modules and seats can be added or removed any time. Changes are pro-rated on your next invoice, with no migration or re-implementation needed.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            Questions, answered
          </h2>
        </div>
        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-2xl border border-border bg-card px-5"
            >
              <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
