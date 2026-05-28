import React, { useState, useEffect, useMemo } from 'react';
import { fetchHoldings } from "@/services/api";
import type { HoldingItem } from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, ArrowDownRight, Search, ArrowUpDown, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { cn, formatINR } from '@/lib/utils';

type SortKey = 'name' | 'balance' | 'pl';
type SortOrder = 'asc' | 'desc';
type FilterKey = 'all' | 'gainers' | 'losers';

export function HoldingsTable() {
  const [holdings, setHoldings] = useState<HoldingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterKey>('all');
  const [sortKey, setSortKey] = useState<SortKey>('pl');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetchHoldings().then(data => {
      setHoldings(data);
      setIsLoading(false);
    });
  }, []);

  const filteredAndSorted = useMemo(() => {
    let result = [...holdings];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(h => h.coin.toLowerCase().includes(q) || h.coinName.toLowerCase().includes(q));
    }

    if (filter === 'gainers') {
      result = result.filter(h => (h.currentPrice - h.averageBuyPrice) >= 0);
    } else if (filter === 'losers') {
      result = result.filter(h => (h.currentPrice - h.averageBuyPrice) < 0);
    }

    result.sort((a, b) => {
      let valA, valB;
      const plA = (a.currentPrice - a.averageBuyPrice) * a.totalHolding;
      const plB = (b.currentPrice - b.averageBuyPrice) * b.totalHolding;

      switch(sortKey) {
        case 'name':
          valA = a.coinName; valB = b.coinName;
          return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        case 'balance':
          valA = a.currentPrice * a.totalHolding; valB = b.currentPrice * b.totalHolding;
          return sortOrder === 'asc' ? valA - valB : valB - valA;
        case 'pl':
          valA = plA; valB = plB;
          return sortOrder === 'asc' ? valA - valB : valB - valA;
      }
    });

    return result;
  }, [holdings, search, filter, sortKey, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / itemsPerPage));
  const paginated = filteredAndSorted.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, filter, sortKey, sortOrder]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  if (isLoading) {
    return (
      <Card className="w-full flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-neon-blue" />
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4">
        <CardTitle>Your Assets</CardTitle>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="flex bg-white/5 p-1 rounded-lg">
            <button 
              onClick={() => setFilter('all')} 
              className={cn("px-3 py-1.5 text-xs font-medium rounded-md transition-all", filter === 'all' ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}
            >
              All
            </button>
            <button 
              onClick={() => setFilter('gainers')} 
              className={cn("px-3 py-1.5 text-xs font-medium rounded-md transition-all", filter === 'gainers' ? "bg-neon-emerald/20 text-neon-emerald" : "text-muted-foreground hover:text-neon-emerald")}
            >
              Gainers
            </button>
            <button 
              onClick={() => setFilter('losers')} 
              className={cn("px-3 py-1.5 text-xs font-medium rounded-md transition-all", filter === 'losers' ? "bg-loss/20 text-loss" : "text-muted-foreground hover:text-loss")}
            >
              Losers
            </button>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search assets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-neon-blue transition-all placeholder:text-muted-foreground"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto max-h-[500px] overflow-y-auto relative rounded-md border border-white/5">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-[#0B0E14] sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="px-4 py-4 font-medium cursor-pointer hover:text-white transition-colors" onClick={() => toggleSort('name')}>
                  <div className="flex items-center gap-1">Asset <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="px-4 py-4 font-medium text-right cursor-pointer hover:text-white transition-colors" onClick={() => toggleSort('balance')}>
                  <div className="flex items-center justify-end gap-1">Balance <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="px-4 py-4 font-medium text-right">Avg Price</th>
                <th className="px-4 py-4 font-medium text-right">Market Price</th>
                <th className="px-4 py-4 font-medium text-right cursor-pointer hover:text-white transition-colors" onClick={() => toggleSort('pl')}>
                  <div className="flex items-center justify-end gap-1">Profit/Loss <ArrowUpDown className="w-3 h-3" /></div>
                </th>
                <th className="px-4 py-4 font-medium text-center">Recommendation</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((holding) => {
                const totalInvested = holding.totalHolding * holding.averageBuyPrice;
                const currentValue = holding.totalHolding * holding.currentPrice;
                const pl = currentValue - totalInvested;
                const plPercent = totalInvested > 0 ? (pl / totalInvested) * 100 : 0;
                const isLoss = pl < 0;

                return (
                  <tr key={holding.coin} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <img src={holding.logo} alt={holding.coinName} className="w-8 h-8 rounded-full" />
                        <div>
                          <div className="font-semibold text-foreground">{holding.coin}</div>
                          <div className="text-xs text-muted-foreground max-w-[120px] truncate" title={holding.coinName}>{holding.coinName}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="font-medium">{holding.totalHolding.toFixed(4)}</div>
                      <div className="text-xs text-muted-foreground">{formatINR(currentValue)}</div>
                    </td>
                    <td className="px-4 py-4 text-right font-medium text-muted-foreground">
                      {formatINR(holding.averageBuyPrice)}
                    </td>
                    <td className="px-4 py-4 text-right font-medium">
                      {formatINR(holding.currentPrice)}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className={cn("font-medium flex items-center justify-end gap-1", isLoss ? "text-loss" : "text-profit")}>
                        {isLoss ? <ArrowDownRight className="w-4 h-4" /> : <ArrowUpRight className="w-4 h-4" />}
                        {Math.abs(plPercent).toFixed(2)}%
                      </div>
                      <div className={cn("text-xs", isLoss ? "text-loss/70" : "text-profit/70")}>
                        {isLoss ? "-" : "+"}{formatINR(Math.abs(pl))}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      {isLoss && plPercent < -5 ? (
                        <Badge variant="neon" className="bg-loss/20 text-loss hover:bg-loss/30 hover:scale-105 transition-all border-loss/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]">Good to Harvest</Badge>
                      ) : isLoss ? (
                        <Badge variant="outline" className="text-muted-foreground border-white/10">Watchlist</Badge>
                      ) : plPercent > 20 ? (
                        <Badge variant="outline" className="bg-neon-emerald/10 text-neon-emerald border-neon-emerald/30">Strong Hold</Badge>
                      ) : (
                        <Badge variant="outline" className="text-muted-foreground border-white/10">Hold</Badge>
                      )}
                    </td>
                  </tr>
                );
              })}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-muted-foreground">
                    No assets match your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
          <div>
            Showing <span className="text-white font-medium">{Math.min((currentPage - 1) * itemsPerPage + 1, filteredAndSorted.length)}</span> to <span className="text-white font-medium">{Math.min(currentPage * itemsPerPage, filteredAndSorted.length)}</span> of <span className="text-white font-medium">{filteredAndSorted.length}</span> assets
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-1 rounded hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-medium text-white px-2">Page {currentPage} of {totalPages}</span>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1 rounded hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
