import { useState, useEffect, useMemo } from 'react';
import { fetchCapitalGains, fetchHoldings } from '@/services/api';
import type { CapitalGains, HoldingItem } from '@/services/api';

export function useTaxHarvesting() {
  const [holdings, setHoldings] = useState<HoldingItem[]>([]);
  const [capitalGains, setCapitalGains] = useState<CapitalGains | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [selectedHoldingIds, setSelectedHoldingIds] = useState<Set<string>>(new Set());
  const [sellAmounts, setSellAmounts] = useState<Record<string, number>>({});
  const [isViewAll, setIsViewAll] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const [gainsRes, holdingsRes] = await Promise.all([
          fetchCapitalGains(),
          fetchHoldings()
        ]);
        setCapitalGains(gainsRes.capitalGains);
        setHoldings(holdingsRes);
      } catch (err) {
        setError('Failed to load tax harvesting data.');
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const toggleSelection = (coinId: string) => {
    setSelectedHoldingIds(prev => {
      const next = new Set(prev);
      if (next.has(coinId)) {
        next.delete(coinId);
      } else {
        next.add(coinId);
      }
      return next;
    });
  };

  const updateSellAmount = (coinId: string, amount: number) => {
    setSellAmounts(prev => ({ ...prev, [coinId]: amount }));
  };

  const toggleSelectAll = () => {
    if (selectedHoldingIds.size === holdings.length) {
      setSelectedHoldingIds(new Set());
    } else {
      setSelectedHoldingIds(new Set(holdings.map(h => h.coin)));
    }
  };

  const preHarvestingGains = useMemo(() => {
    if (!capitalGains) return { stcg: { profits: 0, losses: 0 }, ltcg: { profits: 0, losses: 0 } };
    return capitalGains;
  }, [capitalGains]);

  const postHarvestingGains = useMemo(() => {
    if (!capitalGains) return { stcg: { profits: 0, losses: 0 }, ltcg: { profits: 0, losses: 0 } };
    
    let stcgProfits = capitalGains.stcg.profits;
    let stcgLosses = capitalGains.stcg.losses;
    let ltcgProfits = capitalGains.ltcg.profits;
    let ltcgLosses = capitalGains.ltcg.losses;

    selectedHoldingIds.forEach(coinId => {
      const holding = holdings.find(h => h.coin === coinId);
      if (holding) {
        const amount = sellAmounts[coinId] !== undefined ? sellAmounts[coinId] : holding.totalHolding;
        const ratio = Math.min(Math.max(amount / holding.totalHolding, 0), 1); // Clamp between 0 and 1

        const stGain = holding.stcg.gain * ratio;
        const ltGain = holding.ltcg.gain * ratio;

        if (stGain > 0) stcgProfits += stGain;
        else if (stGain < 0) stcgLosses += Math.abs(stGain);

        if (ltGain > 0) ltcgProfits += ltGain;
        else if (ltGain < 0) ltcgLosses += Math.abs(ltGain);
      }
    });

    return {
      stcg: { profits: stcgProfits, losses: stcgLosses },
      ltcg: { profits: ltcgProfits, losses: ltcgLosses },
    };
  }, [capitalGains, selectedHoldingIds, holdings, sellAmounts]);

  const calculateNetAndRealised = (gains: CapitalGains) => {
    const netStcg = gains.stcg.profits - gains.stcg.losses;
    const netLtcg = gains.ltcg.profits - gains.ltcg.losses;
    const realised = netStcg + netLtcg;
    return { netStcg, netLtcg, realised };
  };

  const preMetrics = useMemo(() => calculateNetAndRealised(preHarvestingGains), [preHarvestingGains]);
  const postMetrics = useMemo(() => calculateNetAndRealised(postHarvestingGains), [postHarvestingGains]);

  const savings = preMetrics.realised - postMetrics.realised;

  return {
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
  };
}
