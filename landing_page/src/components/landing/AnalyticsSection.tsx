import { motion } from "framer-motion";
import {
  ResponsiveContainer, AreaChart, Area, LineChart, Line, BarChart, Bar,
  PieChart, Pie, Cell, XAxis, Tooltip,
} from "recharts";

const growth = [
  { m: "Jan", v: 820 }, { m: "Feb", v: 880 }, { m: "Mar", v: 940 },
  { m: "Apr", v: 1010 }, { m: "May", v: 1090 }, { m: "Jun", v: 1180 },
  { m: "Jul", v: 1248 },
];
const leave = [
  { m: "Jan", v: 22 }, { m: "Feb", v: 18 }, { m: "Mar", v: 28 },
  { m: "Apr", v: 35 }, { m: "May", v: 30 }, { m: "Jun", v: 42 },
];
const dept = [
  { name: "Engineering", v: 42 },
  { name: "Sales", v: 26 },
  { name: "Ops", v: 18 },
  { name: "HR", v: 14 },
];
const COLORS = ["oklch(0.72 0.13 184)", "oklch(0.86 0.13 178)", "oklch(0.6 0.1 230)", "oklch(0.45 0.06 240)"];

export function AnalyticsSection() {
  return (
    <section id="analytics" className="bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-teal">Analytics</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">
            Decisions backed by <span className="text-gradient-teal">real-time data</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            Live dashboards that bring together payroll, attendance and workforce trends in one place.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 grid gap-4 lg:grid-cols-12"
        >
          {/* KPIs */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <Kpi label="Total Employees" value="1,248" sub="+4.2% MoM" />
            <Kpi label="Payroll Cost" value="$1.42M" sub="+1.8% MoM" />
            <Kpi label="Attendance Rate" value="96.7%" sub="+0.6% MoM" />
          </div>

          {/* Growth */}
          <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">Workforce growth</p>
                <p className="text-xs text-muted-foreground">Headcount over last 7 months</p>
              </div>
              <span className="rounded-full bg-teal/15 px-2 py-0.5 text-[11px] font-medium text-teal">+52%</span>
            </div>
            <div className="mt-4 h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={growth}>
                  <defs>
                    <linearGradient id="ag" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.72 0.13 184)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="oklch(0.72 0.13 184)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={11} />
                  <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid var(--border)", background: "var(--card)" }} />
                  <Area type="monotone" dataKey="v" stroke="oklch(0.72 0.13 184)" strokeWidth={2} fill="url(#ag)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Leave trends */}
          <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-5">
            <p className="text-sm font-semibold">Leave trends</p>
            <p className="text-xs text-muted-foreground">Days taken per month</p>
            <div className="mt-4 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={leave}>
                  <XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={11} />
                  <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid var(--border)", background: "var(--card)" }} />
                  <Bar dataKey="v" radius={[6, 6, 0, 0]} fill="oklch(0.72 0.13 184)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Department distribution */}
          <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-4">
            <p className="text-sm font-semibold">Department distribution</p>
            <p className="text-xs text-muted-foreground">By headcount</p>
            <div className="mt-4 flex h-44 items-center">
              <div className="h-full w-1/2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={dept} dataKey="v" innerRadius={36} outerRadius={60} paddingAngle={3}>
                      {dept.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="w-1/2 space-y-2 text-xs">
                {dept.map((d, i) => (
                  <li key={d.name} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i] }} />
                      {d.name}
                    </span>
                    <span className="text-muted-foreground">{d.v}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Payroll line */}
          <div className="rounded-2xl border border-border bg-card p-5 lg:col-span-3">
            <p className="text-sm font-semibold">Payroll cost</p>
            <p className="text-xs text-muted-foreground">Trend</p>
            <div className="mt-4 h-44">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={growth}>
                  <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid var(--border)", background: "var(--card)" }} />
                  <Line type="monotone" dataKey="v" stroke="oklch(0.86 0.13 178)" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Kpi({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-teal">{sub}</p>
    </div>
  );
}
