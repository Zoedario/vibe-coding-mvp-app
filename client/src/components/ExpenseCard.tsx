import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreVertical, Receipt, Users } from 'lucide-react';

interface Participant {
  id: string;
  name: string;
  avatar?: string;
  amount: number;
}

interface ExpenseCardProps {
  id: string;
  description: string;
  amount: number;
  paidBy: {
    id: string;
    name: string;
    avatar?: string;
  };
  participants: Participant[];
  category?: string;
  date: string;
  isSettled?: boolean;
  onClick: (id: string) => void;
}

export default function ExpenseCard({
  id,
  description,
  amount,
  paidBy,
  participants,
  category = 'General',
  date,
  isSettled = false,
  onClick
}: ExpenseCardProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getCategoryIcon = (category: string) => {
    // Simple icon mapping for common categories
    return Receipt; // Default icon
  };

  const CategoryIcon = getCategoryIcon(category);

  return (
    <Card className="hover-elevate active-elevate-2 transition-all cursor-pointer">
      <CardContent 
        className="p-4"
        onClick={() => {
          console.log(`Expense ${description} clicked`);
          onClick(id);
        }}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <CategoryIcon className="w-5 h-5 text-primary" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-base text-foreground truncate" data-testid={`text-expense-description-${id}`}>
                    {description}
                  </h3>
                  
                  <div className="flex items-center space-x-2 mt-1">
                    <Avatar className="h-5 w-5">
                      <AvatarImage src={paidBy.avatar} alt={paidBy.name} />
                      <AvatarFallback className="text-xs">
                        {getInitials(paidBy.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-muted-foreground">
                      Paid by {paidBy.name}
                    </span>
                  </div>
                </div>
                
                <div className="text-right ml-3">
                  <div className="font-semibold text-lg" data-testid={`text-expense-amount-${id}`}>
                    ${amount.toFixed(2)}
                  </div>
                  {isSettled && (
                    <Badge variant="secondary" className="text-xs">
                      Settled
                    </Badge>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2 mt-3">
                <Users className="w-4 h-4 text-muted-foreground" />
                <div className="flex -space-x-1 overflow-hidden">
                  {participants.slice(0, 4).map((participant) => (
                    <Avatar key={participant.id} className="h-5 w-5 border border-background">
                      <AvatarImage src={participant.avatar} alt={participant.name} />
                      <AvatarFallback className="text-xs">
                        {getInitials(participant.name)}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                  {participants.length > 4 && (
                    <div className="h-5 w-5 rounded-full bg-muted border border-background flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">
                        +{participants.length - 4}
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-sm text-muted-foreground ml-2">
                  {participants.length} people
                </span>
              </div>
              
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-muted-foreground" data-testid={`text-expense-date-${id}`}>
                  {date}
                </span>
                <Badge variant="outline" className="text-xs">
                  {category}
                </Badge>
              </div>
            </div>
          </div>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 -mt-1 ml-2"
            onClick={(e) => {
              e.stopPropagation();
              console.log(`Expense ${description} options clicked`);
            }}
            data-testid={`button-expense-options-${id}`}
          >
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}