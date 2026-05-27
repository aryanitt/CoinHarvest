import React, { useState, useRef, useEffect } from "react";
import { Search, Bell, Wallet, User, Moon, AlertTriangle, TrendingUp, Info } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const ALERTS = [
  { id: 1, type: 'warning', title: 'Tax Harvest Opportunity', message: 'You have significant unrealized losses on MATIC.', time: '2h ago', icon: AlertTriangle, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { id: 2, type: 'success', title: 'Portfolio Up', message: 'Your portfolio is up 5% today.', time: '5h ago', icon: TrendingUp, color: 'text-neon-emerald', bg: 'bg-neon-emerald/10' },
  { id: 3, type: 'info', title: 'New Feature', message: 'Try our new AI Tax insights.', time: '1d ago', icon: Info, color: 'text-neon-blue', bg: 'bg-neon-blue/10' },
];

export function TopNav() {
  const [showNotification, setShowNotification] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotification(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-20 border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-40 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md hidden md:block group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-neon-blue transition-colors" />
          <input
            type="text"
            placeholder="Search assets, transactions..."
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-neon-blue/50 focus:border-neon-blue/50 transition-all placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:border-white/20 transition-colors cursor-pointer">
          <Wallet className="w-4 h-4 text-neon-emerald" />
          <span className="text-sm font-semibold">{formatINR(124532)}</span>
        </div>
        
        <div className="relative" ref={notificationRef}>
          <button 
            onClick={() => setShowNotification(!showNotification)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors relative focus:outline-none"
          >
            <Bell className={`w-5 h-5 transition-colors ${showNotification ? 'text-neon-blue' : 'text-muted-foreground'}`} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-neon-blue rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)] animate-pulse"></span>
          </button>

          <AnimatePresence>
            {showNotification && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-80 bg-card border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
              >
                <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                  <h3 className="font-semibold text-sm">Smart Alerts</h3>
                  <span className="text-xs text-neon-blue cursor-pointer hover:underline">Mark all as read</span>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {ALERTS.map((alert) => (
                    <div key={alert.id} className="p-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors cursor-pointer flex gap-3">
                      <div className={`mt-1 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${alert.bg}`}>
                        <alert.icon className={`w-4 h-4 ${alert.color}`} />
                      </div>
                      <div>
                        <h4 className="text-sm font-medium">{alert.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1 leading-snug">{alert.message}</p>
                        <span className="text-[10px] text-muted-foreground/60 mt-2 block">{alert.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 text-center border-t border-white/5 bg-white/[0.02]">
                  <span className="text-xs font-medium text-muted-foreground hover:text-white cursor-pointer transition-colors">View all notifications</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button className="w-10 h-10 hidden sm:flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
          <Moon className="w-5 h-5 text-muted-foreground" />
        </button>

        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-neon-purple to-neon-blue p-[2px] cursor-pointer hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all">
          <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
            <User className="w-5 h-5 text-muted-foreground" />
          </div>
        </div>
      </div>
    </header>
  );
}
