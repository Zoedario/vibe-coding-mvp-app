import ExpenseCard from '../ExpenseCard';

export default function ExpenseCardExample() {
  const mockParticipants = [
    { id: '1', name: 'John Doe', amount: 15.00 },
    { id: '2', name: 'Jane Smith', amount: 15.00 },
    { id: '3', name: 'Mike Wilson', amount: 15.00 },
    { id: '4', name: 'Sarah Johnson', amount: 15.00 }
  ];

  return (
    <div className="p-4 space-y-4">
      <ExpenseCard
        id="1"
        description="Grocery shopping for the week"
        amount={60.00}
        paidBy={{ id: '1', name: 'John Doe' }}
        participants={mockParticipants}
        category="Food & Drinks"
        date="Today, 2:30 PM"
        isSettled={false}
        onClick={(id) => console.log('Expense clicked:', id)}
      />
      
      <ExpenseCard
        id="2"
        description="Dinner at Italian restaurant"
        amount={120.00}
        paidBy={{ id: '2', name: 'Jane Smith' }}
        participants={mockParticipants.slice(0, 3)}
        category="Food & Drinks"
        date="Yesterday, 7:45 PM"
        isSettled={true}
        onClick={(id) => console.log('Expense clicked:', id)}
      />
    </div>
  );
}