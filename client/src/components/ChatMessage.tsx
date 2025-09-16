import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Receipt } from 'lucide-react';

interface ChatMessageProps {
  id: string;
  sender: {
    id: string;
    name: string;
    avatar?: string;
  };
  content: string;
  timestamp: string;
  isCurrentUser?: boolean;
  isSystemMessage?: boolean;
  expenseData?: {
    description: string;
    amount: number;
  };
}

export default function ChatMessage({
  id,
  sender,
  content,
  timestamp,
  isCurrentUser = false,
  isSystemMessage = false,
  expenseData
}: ChatMessageProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  if (isSystemMessage) {
    return (
      <div className="flex justify-center my-4" data-testid={`message-system-${id}`}>
        <div className="bg-muted rounded-lg px-4 py-2 max-w-xs">
          <div className="flex items-center space-x-2">
            {expenseData && <Receipt className="w-4 h-4 text-primary" />}
            <p className="text-sm text-muted-foreground text-center">
              {content}
            </p>
          </div>
          {expenseData && (
            <div className="mt-2 p-2 bg-background rounded border text-center">
              <p className="font-medium text-sm">{expenseData.description}</p>
              <p className="text-primary font-semibold">${expenseData.amount.toFixed(2)}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-4`}
      data-testid={`message-${id}`}
    >
      <div className={`flex space-x-2 max-w-xs lg:max-w-md ${isCurrentUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
        {!isCurrentUser && (
          <Avatar className="h-8 w-8 flex-shrink-0">
            <AvatarImage src={sender.avatar} alt={sender.name} />
            <AvatarFallback className="text-xs">
              {getInitials(sender.name)}
            </AvatarFallback>
          </Avatar>
        )}
        
        <div className="flex flex-col">
          {!isCurrentUser && (
            <span className="text-xs text-muted-foreground mb-1 px-1">
              {sender.name}
            </span>
          )}
          
          <div 
            className={`rounded-lg px-3 py-2 ${
              isCurrentUser 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-muted text-foreground'
            }`}
          >
            <p className="text-sm" data-testid={`text-message-content-${id}`}>
              {content}
            </p>
          </div>
          
          <span 
            className={`text-xs text-muted-foreground mt-1 px-1 ${
              isCurrentUser ? 'text-right' : 'text-left'
            }`}
            data-testid={`text-timestamp-${id}`}
          >
            {timestamp}
          </span>
        </div>
        
        {isCurrentUser && (
          <Avatar className="h-8 w-8 flex-shrink-0">
            <AvatarImage src={sender.avatar} alt={sender.name} />
            <AvatarFallback className="text-xs">
              {getInitials(sender.name)}
            </AvatarFallback>
          </Avatar>
        )}
      </div>
    </div>
  );
}