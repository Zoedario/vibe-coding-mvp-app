import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { X, ExternalLink } from 'lucide-react';

interface SettlePaymentModalProps {
  balance: {
    id: string;
    from: { id: string; name: string; avatar?: string };
    to: { id: string; name: string; avatar?: string };
    amount: number;
  };
  onClose: () => void;
  onMarkSettled: (id: string) => void;
}

export default function SettlePaymentModal({ balance, onClose, onMarkSettled }: SettlePaymentModalProps) {
  const [isSettling, setIsSettling] = useState(false);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleVenmoPayment = () => {
    // todo: remove mock functionality - replace with real Venmo deep link
    const venmoUrl = `venmo://paycharge?txn=pay&recipients=${balance.to.name}&amount=${balance.amount}&note=SplitEase payment`;
    console.log('Opening Venmo with URL:', venmoUrl);
    
    // Fallback to web version
    const webVenmoUrl = `https://venmo.com/?txn=pay&recipients=${balance.to.name}&amount=${balance.amount}&note=SplitEase%20payment`;
    window.open(webVenmoUrl, '_blank');
  };

  const handleCashAppPayment = () => {
    // todo: remove mock functionality - replace with real Cash App deep link
    const cashAppUrl = `https://cash.app/$${balance.to.name.replace(' ', '')}/${balance.amount}`;
    console.log('Opening Cash App with URL:', cashAppUrl);
    window.open(cashAppUrl, '_blank');
  };

  const handleMarkSettled = () => {
    setIsSettling(true);
    console.log('Mark as settled triggered');
    
    // Mock delay for settling
    setTimeout(() => {
      onMarkSettled(balance.id);
      setIsSettling(false);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-xl">Settle Payment</CardTitle>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => {
              console.log('Close settle payment modal triggered');
              onClose();
            }}
            data-testid="button-close-modal"
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={balance.from.avatar} alt={balance.from.name} />
                <AvatarFallback>{getInitials(balance.from.name)}</AvatarFallback>
              </Avatar>
              <div className="text-center">
                <div className="text-2xl font-bold text-destructive" data-testid="text-settlement-amount">
                  ${balance.amount.toFixed(2)}
                </div>
                <div className="text-sm text-muted-foreground">
                  to pay
                </div>
              </div>
              <Avatar className="h-12 w-12">
                <AvatarImage src={balance.to.avatar} alt={balance.to.name} />
                <AvatarFallback>{getInitials(balance.to.name)}</AvatarFallback>
              </Avatar>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium">{balance.from.name}</span> owes{' '}
                <span className="font-medium">{balance.to.name}</span>
              </p>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h3 className="font-medium text-sm">Payment Options</h3>
            
            <Button 
              variant="outline" 
              className="w-full justify-between"
              onClick={handleVenmoPayment}
              data-testid="button-pay-venmo"
            >
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-[#3D95CE] rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">V</span>
                </div>
                <span>Pay with Venmo</span>
              </div>
              <ExternalLink className="h-4 w-4" />
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-between"
              onClick={handleCashAppPayment}
              data-testid="button-pay-cashapp"
            >
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-[#00C244] rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">$</span>
                </div>
                <span>Pay with Cash App</span>
              </div>
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>

          <Separator />

          <div className="space-y-3">
            <Button 
              variant="secondary" 
              className="w-full"
              onClick={handleMarkSettled}
              disabled={isSettling}
              data-testid="button-mark-settled"
            >
              {isSettling ? 'Marking as Settled...' : 'Mark as Settled'}
            </Button>
            
            <p className="text-xs text-muted-foreground text-center">
              Only mark as settled after payment is confirmed by both parties
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}