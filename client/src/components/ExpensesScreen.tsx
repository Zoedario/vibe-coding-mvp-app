import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ExpenseCard from './ExpenseCard';
import AddExpenseForm from './AddExpenseForm';
import { Plus, Search, Receipt } from 'lucide-react';

interface Expense {
  id: string;
  description: string;
  amount: number;
  paidBy: { id: string; name: string; avatar?: string };
  participants: { id: string; name: string; avatar?: string; amount: number }[];
  category: string;
  date: string;
  isSettled: boolean;
}

export default function ExpensesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);

  // todo: remove mock functionality - replace with real expense data
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: '1',
      description: 'Grocery shopping for the week',
      amount: 120.00,
      paidBy: { id: '1', name: 'John Doe' },
      participants: [
        { id: '1', name: 'John Doe', amount: 30.00 },
        { id: '2', name: 'Jane Smith', amount: 30.00 },
        { id: '3', name: 'Mike Wilson', amount: 30.00 },
        { id: '4', name: 'Sarah Johnson', amount: 30.00 }
      ],
      category: 'Food & Drinks',
      date: 'Today, 2:30 PM',
      isSettled: false
    },
    {
      id: '2',
      description: 'Dinner at Italian restaurant',
      amount: 85.50,
      paidBy: { id: '2', name: 'Jane Smith' },
      participants: [
        { id: '1', name: 'John Doe', amount: 28.50 },
        { id: '2', name: 'Jane Smith', amount: 28.50 },
        { id: '3', name: 'Mike Wilson', amount: 28.50 }
      ],
      category: 'Food & Drinks',
      date: 'Yesterday, 7:45 PM',
      isSettled: true
    },
    {
      id: '3',
      description: 'Uber to airport',
      amount: 45.00,
      paidBy: { id: '3', name: 'Mike Wilson' },
      participants: [
        { id: '1', name: 'John Doe', amount: 15.00 },
        { id: '2', name: 'Jane Smith', amount: 15.00 },
        { id: '3', name: 'Mike Wilson', amount: 15.00 }
      ],
      category: 'Transportation',
      date: 'Dec 15, 3:20 PM',
      isSettled: false
    }
  ]);

  // todo: remove mock functionality - replace with real group members
  const mockGroupMembers = [
    { id: '1', name: 'John Doe' },
    { id: '2', name: 'Jane Smith' },
    { id: '3', name: 'Mike Wilson' },
    { id: '4', name: 'Sarah Johnson' }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'food', label: 'Food & Drinks' },
    { value: 'transportation', label: 'Transportation' },
    { value: 'accommodation', label: 'Accommodation' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'utilities', label: 'Utilities' },
    { value: 'other', label: 'Other' }
  ];

  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         expense.paidBy.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                          expense.category.toLowerCase().replace(' & ', '').replace(' ', '').includes(selectedCategory.replace('food', 'food'));
    return matchesSearch && matchesCategory;
  });

  const handleAddExpense = (expenseData: any) => {
    console.log('Add expense:', expenseData);
    
    // todo: remove mock functionality - replace with real expense creation
    const newExpense: Expense = {
      id: Date.now().toString(),
      description: expenseData.description,
      amount: expenseData.amount,
      paidBy: mockGroupMembers.find(m => m.id === expenseData.paidBy)!,
      participants: expenseData.participants.map((p: any) => ({
        ...mockGroupMembers.find(m => m.id === p.id)!,
        amount: p.amount
      })),
      category: expenseData.category,
      date: 'Just now',
      isSettled: false
    };
    
    setExpenses(prev => [newExpense, ...prev]);
    setIsAddExpenseOpen(false);
  };

  const handleExpenseClick = (expenseId: string) => {
    console.log('Navigate to expense details:', expenseId);
    // todo: implement navigation to expense details screen
  };

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Header */}
      <div className="bg-card border-b border-card-border px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-semibold text-foreground">Expenses</h1>
          <Button 
            onClick={() => setIsAddExpenseOpen(true)}
            size="sm"
            data-testid="button-add-expense"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Expense
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search expenses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-expenses"
            />
          </div>
          
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger data-testid="select-category-filter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Expenses List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-20">
        {filteredExpenses.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent className="space-y-4">
              <Receipt className="h-12 w-12 text-muted-foreground mx-auto" />
              <div>
                <h3 className="font-medium text-foreground">
                  {searchQuery || selectedCategory !== 'all' ? 'No expenses found' : 'No expenses yet'}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {searchQuery || selectedCategory !== 'all'
                    ? 'Try adjusting your search or filters'
                    : 'Add your first expense to start tracking costs'
                  }
                </p>
              </div>
              {!searchQuery && selectedCategory === 'all' && (
                <Button onClick={() => setIsAddExpenseOpen(true)} data-testid="button-add-first-expense">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Expense
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <>
            {filteredExpenses.map((expense) => (
              <ExpenseCard
                key={expense.id}
                {...expense}
                onClick={handleExpenseClick}
              />
            ))}
          </>
        )}
      </div>

      {/* Add Expense Modal */}
      {isAddExpenseOpen && (
        <AddExpenseForm
          groupMembers={mockGroupMembers}
          onSubmit={handleAddExpense}
          onClose={() => setIsAddExpenseOpen(false)}
        />
      )}
    </div>
  );
}