import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Minus, Plus, Sparkles, ArrowRight } from "lucide-react";
import GPSCheckout from "./GetStarted";

export interface ModuleDefinition {
  id: string;
  code: string;
  name: string;
  description: string;

  base_price: number;
  per_employee_price: number;

  is_core: boolean;
  price?: number;
}

interface PricingBuilderProps {
  modules: ModuleDefinition[];
}

export function PricingBuilder({ modules }: PricingBuilderProps) {
  const [selectedModules, setSelectedModules] = useState<ModuleDefinition[]>([]);
  // const [selected, setSelected] = useState<Set<string>>(
  //   new Set()
  // );

  const [employees, setEmployees] = useState(100);
  const [months, setMonths] = useState<number>(3);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  /**
   * Auto-select non-core modules marked as defaults.
   * If you don't want auto-selection,
   * remove this effect completely.
   */

  const coreModule = useMemo(() => {
    return modules.find((m) => m.is_core) ?? null;
  }, [modules]);

  useEffect(() => {
    if (!modules.length) return;

    const defaults = modules.filter((m) => !m.is_core).slice(0, 4);

    setSelectedModules(defaults);
  }, [modules]);

  const toggleModule = (module: ModuleDefinition) => {
    setSelectedModules((prev) => {
      const exists = prev.some((m) => m.id === module.id);

      if (exists) {
        return prev.filter((m) => m.id !== module.id);
      }

      return [...prev, module];
    });
  };

 const pricing = useMemo(() => {
  // Core module cost (base price only, per-employee price calculated separately)
  const coreBasePrice = Number(coreModule?.base_price ?? 0);
  const corePerEmployeePrice = Number(coreModule?.per_employee_price ?? 0);
  
  const coreEmployeeTotal = corePerEmployeePrice * employees;
  // Calculate total core cost (base + per-employee)
  const coreTotal = coreBasePrice + (corePerEmployeePrice * employees);
  
  // Calculate optional modules total (base price only, no per-employee)
  const optionalModulesTotal = selectedModules.reduce((sum, module) => {
    return sum + Number(module.base_price ?? 0);
  }, 0);
  
  // Monthly total = core total (with per-employee) + optional modules base prices
  const monthly = coreTotal + optionalModulesTotal;
  
  // Total = monthly * number of months
  const total = monthly * months;
  
  // For display purposes, create a breakdown
  const moduleBreakdown = [
    {
      id: coreModule?.id,
      name: coreModule?.name || 'Core Platform',
      code: coreModule?.code || 'core',
      isCore: true,
      basePrice: coreBasePrice,
      perEmployeePrice: corePerEmployeePrice,
      employeeCost: corePerEmployeePrice * employees,
      total: coreTotal,
    },
    ...selectedModules.map((module) => ({
      ...module,
      isCore: false,
      employeeCost: 0, // Optional modules don't have per-employee pricing
      total: Number(module.base_price ?? 0)
    }))
  ];

  return {
    coreBasePrice,
    corePerEmployeePrice,
    coreTotal,
    optionalModulesTotal,
    monthly,
    total,
    moduleBreakdown,
    coreEmployeeTotal

  };
}, [selectedModules, employees, coreModule, months]);

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(amount);

  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 gradient-hero-bg opacity-60" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal">
            Pricing Builder
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            Build your <span className="text-gradient-teal">workforce platform</span>
          </h2>

          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Select the modules your organization needs, enter your employee count, and instantly
            estimate your monthly subscription.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_400px]">
          {/* MODULES */}
          <div className="grid gap-3 sm:grid-cols-2">
            {modules
              .filter((m) => !m.is_core)
              .map((module) => {
                const isSelected = selectedModules.some((m) => m.id === module.id);

                return (
                  <button
                    key={module.id}
                    onClick={() => toggleModule(module)}
                    className={`group relative flex items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-teal bg-teal/5 shadow-glow"
                        : "border-border bg-card hover:border-foreground/30"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{module.name}</p>

                          <p className="mt-1 text-xs text-muted-foreground">{module.description}</p>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-medium">base : {formatCurrency(module.base_price)}</p>

                          
                        </div>
                      </div>
                    </div>

                    <div
                      className={`absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full border ${
                        isSelected
                          ? "border-teal bg-teal text-navy-deep"
                          : "border-border bg-background opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                    </div>
                  </button>
                );
              })}
          </div>

          {/* SUMMARY */}
          <div className="lg:sticky lg:top-24 h-fit">
            <motion.div
              layout
              className="relative overflow-hidden rounded-3xl border border-border glass p-6 shadow-glow"
            >
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full gradient-teal opacity-20 blur-3xl" />

              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-teal" />
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Pricing Summary
                </p>
              </div>

              {/* EMPLOYEE COUNTER */}
              <div className="mt-5">
                <label className="text-xs font-medium text-muted-foreground">
                  Number of Employees
                </label>

                <div className="mt-2 flex items-center gap-2 rounded-xl border border-border bg-card p-1">
                  <button
                    onClick={() => setEmployees((e) => Math.max(1, e - 10))}
                    className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
                  >
                    <Minus className="h-4 w-4" />
                  </button>

                  <input
                    type="number"
                    value={employees}
                    min={1}
                    onChange={(e) => setEmployees(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full bg-transparent text-center font-display text-xl font-semibold focus:outline-none"
                  />

                  <button
                    onClick={() => setEmployees((e) => e + 10)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {/* Number of months COUNTER */}
              <div className="mt-5">
                <label className="text-xs font-medium text-muted-foreground">
                  Number of months
                </label>

                <div className="mt-2 flex items-center gap-2 rounded-xl border border-border bg-card p-1">
                  <button
                    onClick={() => setMonths((e) => Math.max(1, e - 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
                  >
                    <Minus className="h-4 w-4" />
                  </button>

                  <input
                    type="number"
                    value={months}
                    min={1}
                    onChange={(e) => setMonths(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full bg-transparent text-center font-display text-xl font-semibold focus:outline-none"
                  />

                  <button
                    onClick={() => setMonths((e) => e + 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="my-5 h-px bg-border" />

              {/* COST BREAKDOWN */}
              <div className="space-y-2 text-sm">
                <Row label="Core Platform" value={formatCurrency(pricing.coreBasePrice)} />
                <Row label="Per Employee Cost" value={formatCurrency(pricing.corePerEmployeePrice)} />
                <Row label="Total Employee Cost" value={formatCurrency(pricing.coreEmployeeTotal
)} />

                <Row label="Optional Modules" value={formatCurrency(pricing.optionalModulesTotal)} />

                <Row label="Monthly Total" value={formatCurrency(pricing.monthly)} />
              </div>

              <div className="my-5 h-px bg-border" />

              {/* MODULE BREAKDOWN */}
              <div className="space-y-2 rounded-2xl border border-border p-4">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Selected Modules
                </p>

                {selectedModules.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No modules selected</p>
                ) : (
                  selectedModules.map((module) => {
                    const total =
                      Number(module.base_price) ;

                    return (
                      <Row
                        key={module.id}
                        label={`${module.name} `}
                        value= {formatCurrency(total)}
                      />
                    );
                  })
                )}
              </div>

              <div className="my-5 h-px bg-border" />

              {/* TOTAL */}
              <div className="rounded-2xl gradient-navy p-5 text-white">
                <p className="text-xs uppercase tracking-wider text-white/60">Monthly Cost * No of months</p>

                <motion.p
                  key={pricing.monthly}
                  initial={{
                    opacity: 0,
                    y: 6,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  className="mt-1 font-display text-4xl font-semibold"
                >
                  {formatCurrency(pricing.monthly * months)}
                </motion.p>
              </div>

              <button
                onClick={() => setIsCheckoutOpen(true)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full gradient-teal px-6 py-3 text-sm font-semibold text-navy-deep transition-transform hover:scale-[1.02]"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-3 text-center text-[11px] text-muted-foreground">
                Pricing estimate only. Final pricing may vary based on implementation requirements.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {isCheckoutOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto">
            <GPSCheckout
              selectedModules={selectedModules}
              monthlyPricing = {pricing.monthly}
              coreModule={coreModule}
              employeeCount={employees}
              duration={months}
              setIsCheckout = {setIsCheckoutOpen}
              onClose={() => setIsCheckoutOpen(false)}
            />
          </div>
        </div>
      )}
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
