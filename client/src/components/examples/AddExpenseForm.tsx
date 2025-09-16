import AddExpenseForm from '../AddExpenseForm';

export default function AddExpenseFormExample() {
  const mockMembers = [
    { id: '1', name: 'John Doe' },
    { id: '2', name: 'Jane Smith' },
    { id: '3', name: 'Mike Wilson' },
    { id: '4', name: 'Sarah Johnson' }
  ];

  return (
    <AddExpenseForm
      groupMembers={mockMembers}
      onSubmit={(expense) => console.log('Expense submitted:', expense)}
      onClose={() => console.log('Form closed')}
    />
  );
}