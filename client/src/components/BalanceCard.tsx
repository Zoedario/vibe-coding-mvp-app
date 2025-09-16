import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface BalanceCardProps {
  id: string;
  from: {
    id: string;
    name: string;
    avatar?: string;
  };
  to: {
    id: string;
    name: string;
    avatar?: string;
  };
  amount: number;
  onSettle: (id: string) => void;
}

export default function BalanceCard({ id, from, to, amount, onSettle }: BalanceCardProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <Card className="hover-elevate">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            <Avatar className="h-10 w-10">
              <AvatarImage src={from.avatar} alt={from.name} />
              <AvatarFallback>{getInitials(from.name)}</AvatarFallback>
            </Avatar>
            
            <div className="flex items-center space-x-2 flex-1">
              <span className="text-sm text-foreground" data-testid={`text-debtor-${id}`}>
                {from.name}
              </span>
              <ArrowRight className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-foreground" data-testid={`text-creditor-${id}`}>
                {to.name}
              </span>
            </div>
            
            <Avatar className="h-10 w-10">
              <AvatarImage src={to.avatar} alt={to.name} />
              <AvatarFallback>{getInitials(to.name)}</AvatarFallback>
            </Avatar>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <div className="text-right">
            <div className="text-lg font-semibold text-destructive" data-testid={`text-amount-${id}`}>
              ${amount.toFixed(2)}
            </div>
            <div className="text-xs text-muted-foreground">
              owes
            </div>
          </div>
          
          <Button 
            variant="default"
            size="sm"
            onClick={() => {
              console.log(`Settle debt of $${amount} triggered`);
              onSettle(id);
            }}
            data-testid={`button-settle-${id}`}
          >
            Settle Up
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}