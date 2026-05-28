import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, AreaChart, Area, XAxis, YAxis, CartesianGrid, BarChart, Bar } from "recharts";
import { allocationData, performanceData } from "@/data/mockData";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const taxSavingsData = [
  { month: "Jan", savings: 1200 },
  { month: "Feb", savings: 3000 },
  { month: "Mar", savings: 800 },
  { month: "Apr", savings: 4500 },
  { month: "May", savings: 2100 },
  { month: "Jun", savings: 5600 },
];

export function Analytics() {
  const gaugeValue = 72;
  const gaugeRadius = 100;
  const gaugeStrokeWidth = 16;
  const gaugeCircumference = gaugeRadius * Math.PI;
  const gaugeDashoffset = gaugeCircumference - (gaugeValue / 100) * gaugeCircumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gradient-to-br from-neon-blue/10 to-transparent border-neon-blue/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Health Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-blue">
              <AnimatedCounter value={85} isCurrency={false} suffix="/100" />
            </div>
            <p className="text-xs text-neon-blue/70 mt-1">Excellent diversification</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-yellow-500/10 to-transparent border-yellow-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Risk Meter</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-500">Moderate</div>
            <p className="text-xs text-yellow-500/70 mt-1">Balanced crypto exposure</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-neon-emerald/10 to-transparent border-neon-emerald/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Tax Saved (YTD)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-emerald">
              <AnimatedCounter value={17200} />
            </div>
            <p className="text-xs text-neon-emerald/70 mt-1">Across 4 harvest events</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-neon-purple/10 to-transparent border-neon-purple/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Best Performing</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-neon-purple">SOL</div>
            <p className="text-xs text-neon-purple/70 mt-1">+145.2% this year</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-1 lg:col-span-1 border-white/5 bg-black/20">
          <CardHeader>
            <CardTitle>Monthly Performance</CardTitle>
            <CardDescription>Portfolio value trajectory over time.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                  itemStyle={{ color: '#3b82f6', fontWeight: 600 }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, "Value"]}
                />
                <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-1 border-white/5 bg-black/20">
          <CardHeader>
            <CardTitle>Tax Savings Analytics</CardTitle>
            <CardDescription>Harvested losses offset against gains.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taxSavingsData}>
                <defs>
                  <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.2}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                  itemStyle={{ color: '#10b981', fontWeight: 600 }}
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, "Savings"]}
                />
                <Bar dataKey="savings" fill="url(#colorSavings)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-1 lg:col-span-1">
          <CardHeader>
            <CardTitle>Asset Allocation</CardTitle>
            <CardDescription>Your portfolio distributed by asset.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] p-6">
            <div className="flex flex-col xl:flex-row items-center justify-center w-full h-full gap-8">
              <div className="w-full xl:w-1/2 h-[200px] xl:h-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={allocationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={65}
                      outerRadius={85}
                      paddingAngle={6}
                      dataKey="value"
                      stroke="none"
                      cornerRadius={6}
                    >
                      {allocationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} style={{ filter: `drop-shadow(0px 0px 8px ${entry.color}60)` }} />
                      ))}
                    </Pie>
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
                      itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 500 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Total</span>
                  <span className="text-2xl font-bold">{allocationData.length}</span>
                </div>
              </div>
              
              <div className="w-full xl:w-1/2 flex flex-col gap-3">
                {allocationData.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }} />
                      <span className="font-medium text-sm">{item.name}</span>
                    </div>
                    <span className="font-semibold text-sm">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-1">
          <CardHeader>
            <CardTitle>Fear & Greed Index</CardTitle>
            <CardDescription>Market sentiment indicator.</CardDescription>
          </CardHeader>
          <CardContent className="h-[350px] flex flex-col items-center justify-center relative">
            <div className="relative flex flex-col items-center justify-center w-full max-w-[280px]">
              <svg className="w-full overflow-visible" viewBox="0 0 240 130">
                <path
                  d="M 20 120 A 100 100 0 0 1 220 120"
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth={gaugeStrokeWidth}
                  strokeLinecap="round"
                />
                <motion.path
                  d="M 20 120 A 100 100 0 0 1 220 120"
                  fill="none"
                  stroke="url(#gauge-gradient)"
                  strokeWidth={gaugeStrokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={gaugeCircumference}
                  initial={{ strokeDashoffset: gaugeCircumference }}
                  animate={{ strokeDashoffset: gaugeDashoffset }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                  style={{ filter: "drop-shadow(0 0 12px rgba(16,185,129,0.4))" }}
                />
                <defs>
                  <linearGradient id="gauge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="40%" stopColor="#eab308" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute bottom-0 text-center flex flex-col items-center">
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.8, duration: 0.5, type: "spring" }}
                  className="text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70"
                >
                  <AnimatedCounter value={gaugeValue} isCurrency={false} />
                </motion.div>
                <div className="text-sm font-semibold uppercase tracking-widest text-neon-emerald mt-2">Greed</div>
              </div>
            </div>
            
            <div className="absolute bottom-6 w-full px-8 flex justify-between text-xs font-medium text-muted-foreground uppercase tracking-wider">
              <span>Extreme Fear</span>
              <span>Extreme Greed</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
