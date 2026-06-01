const logos = [
  "Lumenix", "Northwind", "Helio", "Aperture", "Quantia", "Vertex",
  "Cobalt", "Meridian", "Stellaris", "Forgewright", "Brightline", "Cascade",
];

export function TrustLogos() {
  return (
    <section className="border-y border-border/60 bg-muted/30 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Trusted by growing teams
        </p>
        <div className="mt-8 grid grid-cols-3 items-center gap-x-6 gap-y-6 sm:grid-cols-4 lg:grid-cols-6">
          {logos.map((l) => (
            <div
              key={l}
              className="font-display text-center text-base font-semibold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground sm:text-lg"
            >
              {l}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
