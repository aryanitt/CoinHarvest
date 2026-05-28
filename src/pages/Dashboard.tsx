import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, PiggyBank, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { PortfolioChart } from "@/components/dashboard/PortfolioChart";
import { AIInsights } from "@/components/dashboard/AIInsights";
import { fetchHoldings } from "@/services/api";
import type { HoldingItem } from "@/services/api";
import { formatINR } from "@/lib/utils";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const stats = [
  {
    title: "Total Portfolio Value",
    value: 124532.00,
    isCurrency: true,
    change: "+2.5%",
    trend: "up",
    icon: Wallet,
    color: "text-neon-blue",
    bg: "from-neon-blue/20 to-transparent",
  },
  {
    title: "Current Profit/Loss",
    value: 14230.50,
    isCurrency: true,
    prefix: "+",
    change: "+12.5%",
    trend: "up",
    icon: TrendingUp,
    color: "text-neon-emerald",
    bg: "from-neon-emerald/20 to-transparent",
  },
  {
    title: "Tax Harvest Opps",
    value: 3500.00,
    isCurrency: true,
    change: "-₹120 today",
    trend: "down",
    icon: PiggyBank,
    color: "text-neon-purple",
    bg: "from-neon-purple/20 to-transparent",
  },
  {
    title: "Portfolio Risk Score",
    value: 72,
    isCurrency: false,
    suffix: "/100",
    change: "Moderate",
    trend: "neutral",
    icon: ShieldCheck,
    color: "text-yellow-500",
    bg: "from-yellow-500/20 to-transparent",
  },
];

export function Dashboard() {
  const [gainers, setGainers] = useState<HoldingItem[]>([]);
  const [losers, setLosers] = useState<HoldingItem[]>([]);

  useEffect(() => {
    fetchHoldings().then(data => {
      const sorted = [...data].sort((a, b) => {
        const plA = (a.currentPrice - a.averageBuyPrice) / a.averageBuyPrice;
        const plB = (b.currentPrice - b.averageBuyPrice) / b.averageBuyPrice;
        return plB - plA; // Descending
      });
      // Filter out invalid math if averageBuyPrice is 0
      const valid = sorted.filter(h => h.averageBuyPrice > 0);
      setGainers(valid.slice(0, 3));
      setLosers(valid.slice(-3).reverse()); // Worst first
    });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Card className="relative overflow-hidden group hover:border-white/20">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.bg} opacity-50`} />
              <CardHeader className="flex flex-row items-center justify-between pb-2 relative z-10">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent className="relative z-10">
                <div className="text-2xl font-bold font-mono tracking-tight">
                  <AnimatedCounter value={stat.value} isCurrency={stat.isCurrency} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <p className={`text-xs flex items-center mt-2 ${stat.trend === 'up' ? 'text-profit' : stat.trend === 'down' ? 'text-loss' : 'text-muted-foreground'}`}>
                  {stat.trend === 'up' && <ArrowUpRight className="w-3 h-3 mr-1" />}
                  {stat.trend === 'down' && <ArrowDownRight className="w-3 h-3 mr-1" />}
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-4">
        <PortfolioChart />
        <AIInsights />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-neon-emerald flex items-center gap-2"><ArrowUpRight className="w-5 h-5" /> Top Gainers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {gainers.map((coin) => {
                const plPercent = ((coin.currentPrice - coin.averageBuyPrice) / coin.averageBuyPrice) * 100;
                return (
                  <div key={coin.coin} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-3">
                      <img src={coin.logo} alt={coin.coin} className="w-8 h-8 rounded-full" />
                      <div>
                        <div className="font-semibold">{coin.coin}</div>
                        <div className="text-xs text-muted-foreground">{formatINR(coin.currentPrice)}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-profit font-semibold">+{plPercent.toFixed(2)}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-loss flex items-center gap-2"><ArrowDownRight className="w-5 h-5" /> Top Losers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {losers.map((coin) => {
                const plPercent = ((coin.currentPrice - coin.averageBuyPrice) / coin.averageBuyPrice) * 100;
                return (
                  <div key={coin.coin} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                    <div className="flex items-center gap-3">
                      <img src={coin.logo} alt={coin.coin} className="w-8 h-8 rounded-full" />
                      <div>
                        <div className="font-semibold">{coin.coin}</div>
                        <div className="text-xs text-muted-foreground">{formatINR(coin.currentPrice)}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-loss font-semibold">{plPercent.toFixed(2)}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
