import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Calculator,
  LineChart,
  ReceiptText,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Portfolio", path: "/portfolio", icon: Briefcase },
  { name: "Tax Harvesting", path: "/tax-harvesting", icon: Calculator },
  { name: "Analytics", path: "/analytics", icon: LineChart },
  { name: "Transactions", path: "/transactions", icon: ReceiptText },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-border/50 bg-background/80 backdrop-blur-xl h-screen sticky top-0 flex flex-col pt-6 hidden md:flex">
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
          <Calculator className="w-4 h-4 text-white" />
        </div>
        <span className="text-xl font-bold text-gradient">CoinHarvest</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300",
                isActive
                  ? "bg-primary/10 text-neon-blue font-medium shadow-[inset_4px_0_0_0_rgba(59,130,246,1)]"
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )
            }
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-muted-foreground hover:bg-white/5 hover:text-foreground transition-all duration-300">
          <Settings className="w-5 h-5" />
          Settings
        </button>
      </div>
    </aside>
  );
}
