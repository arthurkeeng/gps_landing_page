import React, { useEffect, useState } from "react";
import { ModuleDefinition } from "./modules-data";

interface CheckoutProps {
  employeeCount: number;
  selectedModules: ModuleDefinition[];
  duration: number;
  coreModule?: ModuleDefinition | null;
  monthlyPricing: number;
  onClose: () => void;
  setIsCheckout : (val : boolean) => void;
}

const urlPath = import.meta.env.VITE_API_URL;

const GPSCheckout = ({
  employeeCount,
  selectedModules,
  duration,
  monthlyPricing,
  onClose,
  setIsCheckout,
  coreModule,
}: CheckoutProps) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [total, setTotal] = useState<number>(0);

  const payload = {
        employee_count: employeeCount,
        subscription_months: duration,
        selected_modules: selectedModules.map((module) => module.id),
        payment_provider : "flutterwave", 
        purpose : "new_subscription"
      };

  const handleSubmit = async () =>{
    try {
      console.log("Payload is " , payload)
      setIsSubmitting(true)
      const response = await fetch(`${urlPath}/modules/checkout_subscription`, {
        method : "POST" ,
        headers : {
          "Content-Type": "application/json",
        },
         body: JSON.stringify({...payload,email}),
      })
      if (!response.ok){
        throw new Error("Failed to continue payment checkout")
      }
      const result = await response.json()
      setIsCheckout(false)
      window.location.href = result.payment_link

    } catch (error) {

      console.error("Failed to perform action" , error)
    }
    finally{
      setIsSubmitting(false)
    }
  }
  const calculateTotal = async () => {
    try {
      

      const response = await fetch(`${urlPath}/modules/calculate_total`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to calculate total");
      }

      const { total_amount } = await response.json();

      setTotal(total_amount);
      console.log("total ", total_amount);
    } catch (err) {
    } finally {
    }
  };
  useEffect(() => {
    calculateTotal();
  }, []);

  

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(amount);
  };



  // SVG Icons as components
  const ShieldIcon = () => (
    <svg className="w-4 h-4 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    </svg>
  );

  const LockIcon = () => (
    <svg className="w-4 h-4 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
      />
    </svg>
  );

  const CardIcon = () => (
    <svg className="w-4 h-4 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
      />
    </svg>
  );

  const ArrowLeftIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10 19l-7-7m0 0l7-7m-7 7h18"
      />
    </svg>
  );

  const CheckIcon = () => (
    <svg className="w-4 h-4 text-teal-500" fill="currentColor" viewBox="0 0 24 24">
      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
    </svg>
  );

  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen antialiased">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Header */}
        <div className="text-center mb-8 lg:mb-12">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            GPS <span className="text-teal-500">Workforce</span> Platform
          </h1>
          <p className="text-slate-500 text-sm mt-1">Enterprise Workforce Management Suite</p>

          {/* Steps */}
          <div className="flex items-center justify-center gap-2 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-teal-500 text-white flex items-center justify-center text-xs font-semibold">
                ✓
              </div>
              <span className="text-sm text-slate-500 hidden sm:inline">Plan</span>
            </div>
            <div className="w-8 h-0.5 bg-teal-500" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-teal-500 text-white flex items-center justify-center text-xs font-semibold">
                2
              </div>
              <span className="text-sm font-semibold text-slate-900 hidden sm:inline">
                Checkout
              </span>
            </div>
            <div className="w-8 h-0.5 bg-slate-200" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-xs font-semibold">
                3
              </div>
              <span className="text-sm text-slate-500 hidden sm:inline">Confirmation</span>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <button
          onClick={onClose}
          className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 text-sm font-medium mb-8 transition-colors"
        >
          <ArrowLeftIcon />
          Back to Plan Selection
        </button>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Left Column - Order Summary */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-6 tracking-tight">
              Subscription Summary
            </h2>

            {/* Core Platform */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Core Platform
              </p>
              <div className="flex justify-between items-center py-2.5 border-b border-slate-50">
                <span className="text-sm font-medium text-slate-700">{coreModule?.name}</span>
                <span className="text-sm font-semibold text-slate-900">
                  {formatCurrency(coreModule?.base_price!)}
                  <span className="text-slate-400 font-normal">/mo</span>
                </span>
              </div>
            </div>

            {/* Selected Modules */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Selected Modules
              </p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {selectedModules.map((module, index) => {
                  return (
                    <span
                      key={index}
                      className="inline-block bg-teal-50 text-teal-700 px-2.5 py-1 rounded-md text-xs font-medium"
                    >
                      {module.name}
                    </span>
                  );
                })}
              </div>
              <div className="bg-slate-50 rounded-xl p-4 border">
                <h3 className="font-semibold text-slate-900 mb-3">How Your Price Was Calculated</h3>

                <p className="text-sm text-slate-600">
                  Monthly Cost = Core Platform + Selected Modules
                </p>

                <p className="text-sm text-slate-600 mt-2">Each module consists of:</p>

                <ul className="mt-2 text-sm text-slate-600 space-y-1">
                  <li>• Fixed monthly base fee</li>
                  <li>• Employee charge × employee count</li>
                </ul>

                <p className="mt-3 text-sm font-medium text-slate-800">
                  Employee team Size: {employeeCount}
                </p>
              </div>
            </div>


            {/* Duration */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Billing Cycle
              </p>
              <div className="flex justify-between items-center py-2.5">
                <span className="text-sm font-medium text-slate-700">
                  {duration} months's Subscription
                </span>
                <span className="text-sm font-semibold text-teal-600 flex items-center gap-2">
                  {duration} months
                </span>
              </div>
            </div>

            {/* Pricing Highlight */}
            <div className="bg-gradient-to-br from-teal-50 to-emerald-50 border-2 border-teal-500/20 rounded-xl p-5 mt-6">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-medium text-teal-700">Monthly Cost</span>
                <span className="text-lg font-bold text-teal-700">
                  {formatCurrency(monthlyPricing)}
                </span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-teal-500/20">
                <span className="font-bold text-slate-900">Grand Total (Annual)</span>
                <div className="text-right">
                  <span className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {formatCurrency(total)}
                  </span>
                  <p className="text-xs text-slate-500 font-normal">Billed for {duration} months</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Payment */}
          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-100">
            <h2 className="text-lg font-semibold text-slate-900 mb-6 tracking-tight">
              Complete Subscription
            </h2>

            <form onSubmit={handleSubmit}>
              {/* Business Email */}
              <div className="mb-6">
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
                >
                  Business Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm bg-slate-50 focus:bg-white focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 outline-none transition-all text-slate-900 placeholder-slate-400"
                  required
                />
                <p className="text-xs text-slate-400 mt-2">
                  We'll send your invoice and subscription details here
                </p>
              </div>

              {/* Proceed Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-teal-500 hover:bg-teal-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl text-base transition-all hover:shadow-lg hover:shadow-teal-500/25 active:scale-[0.99] tracking-tight mt-2"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  "Proceed to Payment"
                )}
              </button>
            </form>

            {/* Trust Indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-6 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <LockIcon />
                SSL Encrypted
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <ShieldIcon />
                SOC 2 Compliant
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <CardIcon />
                Secure Payment
              </div>
            </div>

            {/* Powered by Flutterwave */}
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-2 bg-slate-50 px-4 py-2.5 rounded-lg">
                <span className="text-xs text-slate-500">Payment processing by</span>
                <span className="text-sm font-semibold text-slate-700">Flutterwave</span>
                <CheckIcon />
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-6 space-y-2">
              <p className="text-xs text-slate-400 text-center">
                By proceeding, you agree to our{" "}
                <a
                  href="/terms"
                  className="text-teal-600 hover:text-teal-700 underline underline-offset-2"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="/privacy"
                  className="text-teal-600 hover:text-teal-700 underline underline-offset-2"
                >
                  Privacy Policy
                </a>
              </p>
              <p className="text-xs text-slate-400 text-center">
                Cancel anytime • 30-day money-back guarantee
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GPSCheckout;
