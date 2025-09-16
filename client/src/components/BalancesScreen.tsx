import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import BalanceCard from './BalanceCard';
import SettlePaymentModal from './SettlePaymentModal';
import { Scale, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

interface Balance {
  id: string;
  from: { id: string; name: string; avatar?: string };
  to: { id: string; name: string; avatar?: string };
  amount: number;
}

export default function BalancesScreen() {
  const [selectedBalance, setSelectedBalance] = useState<Balance | null>(null);

  // todo: remove mock functionality - replace with real balance data
  const [balances, setBalances] = useState<Balance[]>([
    {
      id: '1',
      from: { id: '2', name: 'Jane Smith' },
      to: { id: '1', name: 'John Doe' },
      amount: 25.50
    },
    {
      id: '2',
      from: { id: '3', name: 'Mike Wilson' },
      to: { id: '1', name: 'John Doe' },
      amount: 15.75
    },
    {
      id: '3',
      from: { id: '1', name: 'John Doe' },
      to: { id: '4', name: 'Sarah Johnson' },
      amount: 42.30
    }
  ]);

  // Calculate summary
  const currentUserId = '1'; // todo: get from auth context
  const amountOwedToYou = balances
    .filter(b => b.to.id === currentUserId)
    .reduce((sum, b) => sum + b.amount, 0);
  
  const amountYouOwe = balances
    .filter(b => b.from.id === currentUserId)
    .reduce((sum, b) => sum + b.amount, 0);
  
  const netBalance = amountOwedToYou - amountYouOwe;

  const handleSettle = (balanceId: string) => {
    const balance = balances.find(b => b.id === balanceId);
    if (balance) {
      setSelectedBalance(balance);
    }
  };

  const handleMarkSettled = (balanceId: string) => {
    console.log('Mark balance as settled:', balanceId);
    // todo: remove mock functionality - replace with real settlement
    setBalances(prev => prev.filter(b => b.id !== balanceId));
    setSelectedBalance(null);
  };

  const simplifyDebts = () => {
    console.log('Simplify debts triggered');
    // todo: implement debt simplification algorithm
  };

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Header */}
      <div className="bg-card border-b border-card-border px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-semibold text-foreground">Balances</h1>
          {balances.length > 2 && (
            <Button variant="outline" size="sm" onClick={simplifyDebts} data-testid="button-simplify-debts">
              Simplify Debts
            </Button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <TrendingUp className="h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Owed to you</span>
              </div>
              <div className="text-lg font-semibold text-accent-foreground" data-testid="text-owed-to-you">
                ${amountOwedToYou.toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <TrendingDown className="h-4 w-4 text-destructive" />
                <span className="text-sm font-medium text-muted-foreground">You owe</span>
              </div>
              <div className="text-lg font-semibold text-destructive" data-testid="text-you-owe">
                ${amountYouOwe.toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Net balance</span>
              </div>
              <div className={`text-lg font-semibold ${
                netBalance > 0 ? 'text-accent-foreground' : 
                netBalance < 0 ? 'text-destructive' : 'text-muted-foreground'
              }`} data-testid="text-net-balance">
                {netBalance >= 0 ? '+' : ''}${netBalance.toFixed(2)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Balances List */}
        {balances.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent className="space-y-4">
              <Scale className="h-12 w-12 text-muted-foreground mx-auto" />
              <div>
                <h3 className="font-medium text-foreground">All settled up!</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  You have no outstanding balances
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-semibold text-foreground">Outstanding Balances</h2>
              <Badge variant="secondary" data-testid="badge-balance-count">
                {balances.length}
              </Badge>
            </div>
            
            {balances.map((balance) => (
              <BalanceCard
                key={balance.id}
                {...balance}
                onSettle={handleSettle}
              />
            ))}
          </div>
        )}
      </div>

      {/* Settlement Modal */}
      {selectedBalance && (
        <SettlePaymentModal
          balance={selectedBalance}
          onClose={() => setSelectedBalance(null)}
          onMarkSettled={handleMarkSettled}
        />
      )}
    </div>
  );
}