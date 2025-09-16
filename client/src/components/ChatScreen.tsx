import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import ChatMessage from './ChatMessage';
import { Send, MessageCircle } from 'lucide-react';

interface Message {
  id: string;
  sender: { id: string; name: string; avatar?: string };
  content: string;
  timestamp: string;
  isCurrentUser?: boolean;
  isSystemMessage?: boolean;
  expenseData?: {
    description: string;
    amount: number;
  };
}

export default function ChatScreen() {
  const [selectedGroup, setSelectedGroup] = useState('1');
  const [newMessage, setNewMessage] = useState('');
  const [isOnline, setIsOnline] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // todo: remove mock functionality - replace with real chat data and WebSocket
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: { id: '2', name: 'Jane Smith' },
      content: 'Hey everyone! Just added the dinner expense from last night',
      timestamp: '2:30 PM',
      isCurrentUser: false
    },
    {
      id: '2',
      sender: { id: 'system', name: 'System' },
      content: 'Jane added a new expense',
      timestamp: '2:30 PM',
      isSystemMessage: true,
      expenseData: {
        description: 'Dinner at Italian restaurant',
        amount: 85.50
      }
    },
    {
      id: '3',
      sender: { id: '1', name: 'You' },
      content: 'Thanks! The food was amazing 🍝',
      timestamp: '2:32 PM',
      isCurrentUser: true
    },
    {
      id: '4',
      sender: { id: '3', name: 'Mike Wilson' },
      content: 'Agreed! We should go back there soon',
      timestamp: '2:35 PM',
      isCurrentUser: false
    },
    {
      id: '5',
      sender: { id: '1', name: 'You' },
      content: 'I can settle up with you later today Jane',
      timestamp: '2:40 PM',
      isCurrentUser: true
    }
  ]);

  // todo: remove mock functionality - replace with real group data
  const groups = [
    { id: '1', name: 'Apartment 202' },
    { id: '2', name: 'Italy Trip 2024' },
    { id: '3', name: 'Weekend Getaway' }
  ];

  const currentGroup = groups.find(g => g.id === selectedGroup);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    console.log('Send message triggered:', newMessage);

    // todo: remove mock functionality - replace with real message sending via WebSocket
    const message: Message = {
      id: Date.now().toString(),
      sender: { id: '1', name: 'You' },
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isCurrentUser: true
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Mock other user responses for demo
    setTimeout(() => {
      if (newMessage.toLowerCase().includes('expense') || newMessage.toLowerCase().includes('bill')) {
        const systemMessage: Message = {
          id: (Date.now() + 1).toString(),
          sender: { id: 'system', name: 'System' },
          content: 'Quick tip: Use the Expenses tab to add new bills!',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isSystemMessage: true
        };
        setMessages(prev => [...prev, systemMessage]);
      }
    }, 2000);
  };

  // Simulate connection status
  useEffect(() => {
    const interval = setInterval(() => {
      setIsOnline(Math.random() > 0.1); // 90% chance of being online
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Header */}
      <div className="bg-card border-b border-card-border px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-semibold text-foreground">Chat</h1>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-xs text-muted-foreground">
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
        </div>

        <Select value={selectedGroup} onValueChange={setSelectedGroup}>
          <SelectTrigger data-testid="select-group-chat">
            <SelectValue placeholder="Select a group to chat" />
          </SelectTrigger>
          <SelectContent>
            {groups.map((group) => (
              <SelectItem key={group.id} value={group.id}>
                {group.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {currentGroup ? (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 pb-2">
            {messages.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent className="space-y-4">
                  <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto" />
                  <div>
                    <h3 className="font-medium text-foreground">No messages yet</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Start the conversation with your group
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-1">
                {messages.map((message) => (
                  <ChatMessage key={message.id} {...message} />
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Message Input */}
          <div className="border-t border-card-border bg-card p-4 pb-24">
            <form onSubmit={handleSendMessage} className="flex space-x-2">
              <Input
                placeholder={`Message ${currentGroup.name}...`}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="flex-1"
                disabled={!isOnline}
                data-testid="input-message"
              />
              <Button 
                type="submit" 
                size="icon"
                disabled={!newMessage.trim() || !isOnline}
                data-testid="button-send-message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
            {!isOnline && (
              <p className="text-xs text-muted-foreground mt-2">
                Connection lost. Messages will send when back online.
              </p>
            )}
          </div>
        </>
      ) : (
        <Card className="m-4 text-center py-12">
          <CardContent className="space-y-4">
            <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto" />
            <div>
              <h3 className="font-medium text-foreground">Select a group to chat</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Choose a group from the dropdown above
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}