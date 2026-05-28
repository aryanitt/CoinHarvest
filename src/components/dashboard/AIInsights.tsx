import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, TrendingUp, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function AIInsights() {
  return (
    <Card className="col-span-1 lg:col-span-1 bg-gradient-to-br from-neon-purple/10 to-background border-neon-purple/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-neon-purple" />
          AI Copilot Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-neon-purple/50 transition-colors">
          <div className="flex items-start justify-between mb-2">
            <h4 className="font-medium text-sm flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-neon-emerald" />
              Tax Harvest Opportunity
            </h4>
            <Badge variant="neon">Action Needed</Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            You have $3,500 in unrealized losses on ADA and XRP. Harvesting them now could save you approximately $700 in taxes.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-yellow-500/50 transition-colors">
          <div className="flex items-start justify-between mb-2">
            <h4 className="font-medium text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-500" />
              High Concentration
            </h4>
            <Badge variant="outline">Warning</Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            Your portfolio is 45% Bitcoin. Consider diversifying to lower your overall risk score.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
