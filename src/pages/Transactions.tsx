import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const mockTransactions = [
  { id: 1, type: "Buy", asset: "Bitcoin", symbol: "BTC", amount: "0.1", price: "$60,000", total: "$6,000", date: "2024-03-15", status: "Completed" },
  { id: 2, type: "Sell", asset: "Ethereum", symbol: "ETH", amount: "2.5", price: "$3,200", total: "$8,000", date: "2024-03-10", status: "Completed" },
  { id: 3, type: "Buy", asset: "Solana", symbol: "SOL", amount: "50", price: "$140", total: "$7,000", date: "2024-03-05", status: "Completed" },
];

export function Transactions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >


      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'Buy' ? 'bg-neon-emerald/20 text-neon-emerald' : 'bg-neon-blue/20 text-neon-blue'}`}>
                    {tx.type === 'Buy' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                  </div>
                  <div>
                    <div className="font-semibold">{tx.type} {tx.asset}</div>
                    <div className="text-xs text-muted-foreground">{tx.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold">{tx.amount} {tx.symbol}</div>
                  <div className="text-xs text-muted-foreground">{tx.total}</div>
                </div>
                <div className="hidden md:block">
                  <Badge variant="outline">{tx.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
