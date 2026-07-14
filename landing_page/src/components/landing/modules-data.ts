import {
  Users, UserPlus, Wallet, Clock, CalendarDays, Briefcase,
  TrendingUp, FileText, Laptop, BarChart3, type LucideIcon,
} from "lucide-react";

export type ModuleDef = {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: LucideIcon;
};
export type ModuleDefinition = {
  id: string;
  name: string;
  description: string;
  base_price: number;
  per_employee_price : number;
  code : string;
  is_core : boolean;
};

export const MODULES: ModuleDef[] = [
  { id: "hris",        name: "HRIS",            description: "Central employee records and workforce management.", price: 3, icon: Users },
  { id: "onboarding",  name: "Onboarding",      description: "Automate employee onboarding and document collection.", price: 1, icon: UserPlus },
  { id: "payroll",     name: "Payroll",         description: "Run payroll accurately and on time.", price: 4, icon: Wallet },
  { id: "attendance",  name: "Attendance",      description: "Track employee work hours and attendance.", price: 2, icon: Clock },
  { id: "leave",       name: "Leave Management",description: "Manage leave requests and approvals.", price: 1, icon: CalendarDays },
  { id: "recruitment", name: "Recruitment",     description: "Track applicants and hiring pipelines.", price: 3, icon: Briefcase },
  { id: "performance", name: "Performance",     description: "Manage goals, reviews and employee growth.", price: 2, icon: TrendingUp },
  { id: "documents",   name: "Documents",       description: "Secure employee document management.", price: 1, icon: FileText },
  { id: "assets",      name: "Assets",          description: "Assign and track company assets.", price: 1, icon: Laptop },
  { id: "analytics",   name: "Analytics",       description: "Real-time workforce insights.", price: 2, icon: BarChart3 },
];
