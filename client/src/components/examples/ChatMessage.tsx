import ChatMessage from '../ChatMessage';

export default function ChatMessageExample() {
  return (
    <div className="p-4 space-y-4 max-w-md">
      <ChatMessage
        id="1"
        sender={{ id: '1', name: 'John Doe' }}
        content="Hey, I just added the grocery bill from today!"
        timestamp="2:30 PM"
        isCurrentUser={false}
      />
      
      <ChatMessage
        id="2"
        sender={{ id: '2', name: 'You' }}
        content="Thanks! I'll settle up with you later today"
        timestamp="2:32 PM"
        isCurrentUser={true}
      />
      
      <ChatMessage
        id="3"
        sender={{ id: 'system', name: 'System' }}
        content="John added a new expense"
        timestamp="2:30 PM"
        isSystemMessage={true}
        expenseData={{
          description: "Grocery shopping",
          amount: 60.00
        }}
      />
    </div>
  );
}