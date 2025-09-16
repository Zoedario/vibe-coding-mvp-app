import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MoreVertical, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Member {
  id: string;
  name: string;
  avatar?: string;
}

interface GroupCardProps {
  id: string;
  name: string;
  members: Member[];
  recentActivity: string;
  timeAgo: string;
  balance?: number;
  onClick: (id: string) => void;
}

export default function GroupCard({ 
  id, 
  name, 
  members, 
  recentActivity, 
  timeAgo, 
  balance = 0, 
  onClick 
}: GroupCardProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const formatBalance = (amount: number) => {
    if (amount === 0) return null;
    const sign = amount > 0 ? '+' : '';
    return `${sign}$${Math.abs(amount).toFixed(2)}`;
  };

  const balanceColor = balance > 0 ? 'text-accent-foreground' : balance < 0 ? 'text-destructive' : '';

  return (
    <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer">
      <CardContent 
        className="p-4"
        onClick={() => {
          console.log(`Group ${name} clicked`);
          onClick(id);
        }}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1 min-w-0">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <Badge 
                variant="secondary" 
                className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                data-testid={`badge-member-count-${id}`}
              >
                {members.length}
              </Badge>
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-base text-foreground truncate" data-testid={`text-group-name-${id}`}>
                {name}
              </h3>
              
              <div className="flex items-center space-x-1 mt-1 mb-2">
                <div className="flex -space-x-1 overflow-hidden">
                  {members.slice(0, 3).map((member, index) => (
                    <Avatar key={member.id} className="h-5 w-5 border border-background">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback className="text-xs">
                        {getInitials(member.name)}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                  {members.length > 3 && (
                    <div className="h-5 w-5 rounded-full bg-muted border border-background flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">
                        +{members.length - 3}
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-xs text-muted-foreground ml-1">
                  {members.map(m => m.name.split(' ')[0]).join(', ')}
                </span>
              </div>
              
              <p className="text-sm text-muted-foreground truncate" data-testid={`text-recent-activity-${id}`}>
                {recentActivity}
              </p>
              
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-muted-foreground" data-testid={`text-time-${id}`}>
                  {timeAgo}
                </span>
                
                {balance !== 0 && (
                  <span className={`text-sm font-medium ${balanceColor}`} data-testid={`text-balance-${id}`}>
                    {formatBalance(balance)}
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 -mt-1"
            onClick={(e) => {
              e.stopPropagation();
              console.log(`Group ${name} options clicked`);
            }}
            data-testid={`button-group-options-${id}`}
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}