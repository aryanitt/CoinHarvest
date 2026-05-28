import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info, Loader2 } from "lucide-react";
import { useTaxHarvesting } from "@/hooks/useTaxHarvesting";
import { formatINR } from "@/lib/utils";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { toast } from "sonner";

export function TaxHarvesting() {
  const {
    holdings,
    isLoading,
    error,
    selectedHoldingIds,
    toggleSelection,
    toggleSelectAll,
    updateSellAmount,
    isViewAll,
    setIsViewAll,
    preHarvestingGains,
    postHarvestingGains,
    preMetrics,
    postMetrics,
    savings
  } = useTaxHarvesting();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-neon-blue" />
        <span className="ml-3 text-lg font-medium text-muted-foreground">Loading Tax Data...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 p-8 border border-red-500/20 rounded-xl bg-red-500/5">
        {error}
      </div>
    );
  }

  const displayedHoldings = isViewAll ? holdings : holdings.slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {/* Pre-Harvesting Card (Dark Theme) */}
        <Card className="bg-card border-white/10 shadow-lg">
          <CardHeader className="pb-4 border-b border-white/5">
            <CardTitle className="text-lg font-semibold">Pre-Harvesting Capital Gains</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground font-medium">Short-Term (STCG)</div>
                <div className="flex justify-between text-sm">
                  <span>Profits</span>
                  <span className="text-profit">{formatINR(preHarvestingGains.stcg.profits)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Losses</span>
                  <span className="text-loss">{formatINR(preHarvestingGains.stcg.losses)}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold pt-2 border-t border-white/5">
                  <span>Net STCG</span>
                  <span className={preMetrics.netStcg >= 0 ? "text-profit" : "text-loss"}>
                    {formatINR(preMetrics.netStcg)}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground font-medium">Long-Term (LTCG)</div>
                <div className="flex justify-between text-sm">
                  <span>Profits</span>
                  <span className="text-profit">{formatINR(preHarvestingGains.ltcg.profits)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Losses</span>
                  <span className="text-loss">{formatINR(preHarvestingGains.ltcg.losses)}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold pt-2 border-t border-white/5">
                  <span>Net LTCG</span>
                  <span className={preMetrics.netLtcg >= 0 ? "text-profit" : "text-loss"}>
                    {formatINR(preMetrics.netLtcg)}
                  </span>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-white/5">
              <div className="flex justify-between items-center">
                <span className="text-base font-semibold text-muted-foreground">Realised Capital Gains</span>
                <span className={`text-2xl font-bold ${preMetrics.realised >= 0 ? 'text-white' : 'text-loss'}`}>
                  {formatINR(preMetrics.realised)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* After Harvesting Card (Blue Theme) */}
        <Card className="bg-gradient-to-br from-blue-900/40 to-slate-900 border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.15)] flex flex-col justify-between">
          <div>
            <CardHeader className="pb-4 border-b border-blue-500/20">
              <CardTitle className="text-lg font-semibold text-blue-100">After Harvesting Capital Gains</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-sm text-blue-300 font-medium">Short-Term (STCG)</div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-100/70">Profits</span>
                    <span className="text-neon-emerald">{formatINR(postHarvestingGains.stcg.profits)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-100/70">Losses</span>
                    <span className="text-red-400">{formatINR(postHarvestingGains.stcg.losses)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold pt-2 border-t border-blue-500/20">
                    <span className="text-blue-100">Net STCG</span>
                    <span className={postMetrics.netStcg >= 0 ? "text-neon-emerald" : "text-red-400"}>
                      {formatINR(postMetrics.netStcg)}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-blue-300 font-medium">Long-Term (LTCG)</div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-100/70">Profits</span>
                    <span className="text-neon-emerald">{formatINR(postHarvestingGains.ltcg.profits)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-blue-100/70">Losses</span>
                    <span className="text-red-400">{formatINR(postHarvestingGains.ltcg.losses)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold pt-2 border-t border-blue-500/20">
                    <span className="text-blue-100">Net LTCG</span>
                    <span className={postMetrics.netLtcg >= 0 ? "text-neon-emerald" : "text-red-400"}>
                      {formatINR(postMetrics.netLtcg)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-blue-500/20">
                <div className="flex justify-between items-center">
                  <span className="text-base font-semibold text-blue-200">Realised Capital Gains</span>
                  <AnimatedCounter 
                    value={postMetrics.realised} 
                    className={`text-2xl font-bold ${postMetrics.realised >= 0 ? 'text-white' : 'text-red-400'}`} 
                  />
                </div>
              </div>
            </CardContent>
          </div>
          {savings > 0 && (
            <div className="bg-neon-emerald/20 border-t border-neon-emerald/30 p-4 text-center mt-4">
              <span className="text-neon-emerald font-semibold flex items-center justify-center gap-2">
                <Info className="w-4 h-4" />
                You're going to save <AnimatedCounter value={savings} className="mx-1" /> on taxes!
              </span>
            </div>
          )}
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Harvesting Opportunities</CardTitle>
          <button 
            onClick={() => setIsViewAll(!isViewAll)}
            className="text-sm font-medium text-neon-blue hover:text-neon-blue/80 transition-colors"
          >
            {isViewAll ? "Show Less" : "View All"}
          </button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-muted-foreground uppercase bg-white/5 border-b border-white/10">
                <tr>
                  <th className="p-4 w-12">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 rounded border-white/20 bg-background accent-neon-blue cursor-pointer"
                      checked={selectedHoldingIds.size === holdings.length && holdings.length > 0}
                      onChange={toggleSelectAll}
                    />
                  </th>
                  <th className="p-4">Asset</th>
                  <th className="p-4">Holdings & Avg Buy Price</th>
                  <th className="p-4">Current Price</th>
                  <th className="p-4">Short-Term Gain</th>
                  <th className="p-4">Long-Term Gain</th>
                  <th className="p-4">Amount to Sell</th>
                </tr>
              </thead>
              <tbody>
                {displayedHoldings.map((h) => {
                  const isSelected = selectedHoldingIds.has(h.coin);
                  return (
                    <tr key={h.coin} className={`border-b border-white/5 hover:bg-white/[0.02] transition-colors ${isSelected ? 'bg-blue-500/5' : ''}`}>
                      <td className="p-4">
                        <input 
                          type="checkbox" 
                          className="w-4 h-4 rounded border-white/20 bg-background accent-neon-blue cursor-pointer"
                          checked={isSelected}
                          onChange={() => toggleSelection(h.coin)}
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img src={h.logo} alt={h.coinName} className="w-8 h-8 rounded-full" />
                          <div>
                            <div className="font-semibold text-white">{h.coin}</div>
                            <div className="text-xs text-muted-foreground truncate max-w-[120px]" title={h.coinName}>{h.coinName}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="font-medium">{h.totalHolding.toFixed(4)}</div>
                        <div className="text-xs text-muted-foreground">{formatINR(h.averageBuyPrice)} avg</div>
                      </td>
                      <td className="p-4 font-medium">
                        {formatINR(h.currentPrice)}
                      </td>
                      <td className="p-4">
                        <div className={h.stcg.gain >= 0 ? "text-profit" : "text-loss"}>
                          {h.stcg.gain > 0 ? "+" : ""}{formatINR(h.stcg.gain)}
                        </div>
                        <div className="text-xs text-muted-foreground">{h.stcg.balance.toFixed(4)} qty</div>
                      </td>
                      <td className="p-4">
                        <div className={h.ltcg.gain >= 0 ? "text-profit" : "text-loss"}>
                          {h.ltcg.gain > 0 ? "+" : ""}{formatINR(h.ltcg.gain)}
                        </div>
                        <div className="text-xs text-muted-foreground">{h.ltcg.balance.toFixed(4)} qty</div>
                      </td>
                      <td className="p-4 font-medium">
                        {isSelected ? (
                          <div className="flex items-center gap-2">
                            <input 
                              type="number"
                              className="w-20 bg-black/40 border border-neon-blue/50 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all text-neon-blue"
                              defaultValue={h.totalHolding.toFixed(4)}
                              step="0.0001"
                              onChange={(e) => {
                                const val = parseFloat(e.target.value);
                                if (!isNaN(val)) {
                                  updateSellAmount(h.coin, val);
                                }
                              }}
                            />
                            <button 
                              className="text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded transition-colors"
                              onClick={() => toast.success(`Harvested ${h.coin} successfully!`)}
                            >
                              Harvest
                            </button>
                          </div>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
