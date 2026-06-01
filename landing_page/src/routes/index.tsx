import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { TrustLogos } from "@/components/landing/TrustLogos";
import { Modules } from "@/components/landing/Modules";
import { PricingBuilder } from "@/components/landing/PricingBuilder";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PayrollSection } from "@/components/landing/PayrollSection";
import { OnboardingSection } from "@/components/landing/OnboardingSection";
import { AnalyticsSection } from "@/components/landing/AnalyticsSection";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

const title = "GPS Workforce — All-in-One Workforce Operating System";
const description =
  "Onboard employees, run payroll, track attendance, manage leave and automate HR — from one modular platform. Choose only the modules you need.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <TrustLogos />
        <Modules />
        <PricingBuilder />
        <HowItWorks />
        <PayrollSection />
        <OnboardingSection />
        <AnalyticsSection />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
