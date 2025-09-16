import SettlePaymentModal from '../SettlePaymentModal';

export default function SettlePaymentModalExample() {
  const mockBalance = {
    id: '1',
    from: { id: '1', name: 'John Doe' },
    to: { id: '2', name: 'Jane Smith' },
    amount: 25.50
  };

  return (
    <SettlePaymentModal
      balance={mockBalance}
      onClose={() => console.log('Modal closed')}
      onMarkSettled={(id) => console.log('Marked as settled:', id)}
    />
  );
}