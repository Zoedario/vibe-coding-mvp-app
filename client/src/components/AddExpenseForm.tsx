import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { X, DollarSign, Receipt, Users } from 'lucide-react';

interface Member {
  id: string;
  name: string;
  avatar?: string;
}

interface AddExpenseFormProps {
  groupMembers: Member[];
  onSubmit: (expense: {
    description: string;
    amount: number;
    paidBy: string;
    splitType: 'equal' | 'custom';
    participants: { id: string; amount?: number }[];
    category: string;
  }) => void;
  onClose: () => void;
}

export default function AddExpenseForm({ groupMembers, onSubmit, onClose }: AddExpenseFormProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [category, setCategory] = useState('general');
  const [splitType, setSplitType] = useState<'equal' | 'custom'>('equal');
  const [selectedParticipants, setSelectedParticipants] = useState<Set<string>>(new Set());
  const [customAmounts, setCustomAmounts] = useState<Record<string, string>>({});

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const toggleParticipant = (memberId: string) => {
    const newSelected = new Set(selectedParticipants);
    if (newSelected.has(memberId)) {
      newSelected.delete(memberId);
      // Remove custom amount if participant is deselected
      const newCustomAmounts = { ...customAmounts };
      delete newCustomAmounts[memberId];
      setCustomAmounts(newCustomAmounts);
    } else {
      newSelected.add(memberId);
    }
    setSelectedParticipants(newSelected);
  };

  const updateCustomAmount = (memberId: string, value: string) => {
    setCustomAmounts(prev => ({
      ...prev,
      [memberId]: value
    }));
  };

  const calculateEqualAmount = () => {
    const totalAmount = parseFloat(amount) || 0;
    const participantCount = selectedParticipants.size;
    return participantCount > 0 ? (totalAmount / participantCount).toFixed(2) : '0.00';
  };

  const getTotalCustomAmount = () => {
    return Object.values(customAmounts).reduce((sum, amt) => {
      return sum + (parseFloat(amt) || 0);
    }, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!description || !amount || !paidBy || selectedParticipants.size === 0) {
      console.log('Please fill all required fields');
      return;
    }

    const totalAmount = parseFloat(amount);
    const participants = Array.from(selectedParticipants).map(id => ({
      id,
      amount: splitType === 'equal' 
        ? totalAmount / selectedParticipants.size 
        : parseFloat(customAmounts[id] || '0')
    }));

    if (splitType === 'custom') {
      const totalCustom = getTotalCustomAmount();
      if (Math.abs(totalCustom - totalAmount) > 0.01) {
        console.log('Custom amounts do not add up to total amount');
        return;
      }
    }

    console.log('Add expense triggered', { description, amount: totalAmount, paidBy, splitType, participants, category });
    
    onSubmit({
      description,
      amount: totalAmount,
      paidBy,
      splitType,
      participants,
      category
    });
  };

  const categories = [
    { value: 'general', label: 'General' },
    { value: 'food', label: 'Food & Drinks' },
    { value: 'transportation', label: 'Transportation' },
    { value: 'accommodation', label: 'Accommodation' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'utilities', label: 'Utilities' },
    { value: 'other', label: 'Other' }
  ];

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-xl">Add Expense</CardTitle>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => {
              console.log('Close add expense form triggered');
              onClose();
            }}
            data-testid="button-close-form"
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <div className="relative">
                <Input
                  id="description"
                  placeholder="What was this expense for?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="pr-10"
                  required
                  data-testid="input-description"
                />
                <Receipt className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <div className="relative">
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pr-10"
                  required
                  data-testid="input-amount"
                />
                <DollarSign className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Paid by</Label>
              <Select value={paidBy} onValueChange={setPaidBy} required>
                <SelectTrigger data-testid="select-paid-by">
                  <SelectValue placeholder="Who paid this expense?" />
                </SelectTrigger>
                <SelectContent>
                  {groupMembers.map((member) => (
                    <SelectItem key={member.id} value={member.id}>
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={member.avatar} alt={member.name} />
                          <AvatarFallback className="text-xs">
                            {getInitials(member.name)}
                          </AvatarFallback>
                        </Avatar>
                        <span>{member.name}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger data-testid="select-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <Label className="text-sm font-medium">Split between</Label>
              </div>

              <div className="flex space-x-2">
                <Button
                  type="button"
                  variant={splitType === 'equal' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSplitType('equal')}
                  data-testid="button-split-equal"
                >
                  Split Equally
                </Button>
                <Button
                  type="button"
                  variant={splitType === 'custom' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSplitType('custom')}
                  data-testid="button-split-custom"
                >
                  Custom Amounts
                </Button>
              </div>

              <div className="space-y-3 max-h-40 overflow-y-auto">
                {groupMembers.map((member) => (
                  <div key={member.id} className="flex items-center space-x-3">
                    <Checkbox
                      id={`participant-${member.id}`}
                      checked={selectedParticipants.has(member.id)}
                      onCheckedChange={() => toggleParticipant(member.id)}
                      data-testid={`checkbox-participant-${member.id}`}
                    />
                    
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback className="text-xs">
                        {getInitials(member.name)}
                      </AvatarFallback>
                    </Avatar>
                    
                    <span className="flex-1 text-sm">{member.name}</span>
                    
                    {selectedParticipants.has(member.id) && (
                      <div className="text-sm">
                        {splitType === 'equal' ? (
                          <span className="text-muted-foreground">
                            ${calculateEqualAmount()}
                          </span>
                        ) : (
                          <Input
                            type="number"
                            step="0.01"
                            placeholder="0.00"
                            value={customAmounts[member.id] || ''}
                            onChange={(e) => updateCustomAmount(member.id, e.target.value)}
                            className="w-20 h-8 text-right"
                            data-testid={`input-custom-amount-${member.id}`}
                          />
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {splitType === 'custom' && selectedParticipants.size > 0 && (
                <div className="text-sm text-muted-foreground text-right">
                  Total: ${getTotalCustomAmount().toFixed(2)} / ${amount || '0.00'}
                </div>
              )}
            </div>

            <div className="flex space-x-2 pt-4">
              <Button 
                type="button" 
                variant="outline" 
                className="flex-1"
                onClick={onClose}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="flex-1"
                disabled={!description || !amount || !paidBy || selectedParticipants.size === 0}
                data-testid="button-add-expense"
              >
                Add Expense
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}