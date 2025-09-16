import BalanceCard from '../BalanceCard';

export default function BalanceCardExample() {
  return (
    <div className="p-4 space-y-4">
      <BalanceCard
        id="1"
        from={{ id: '1', name: 'John Doe' }}
        to={{ id: '2', name: 'Jane Smith' }}
        amount={25.50}
        onSettle={(id) => console.log('Settle debt:', id)}
      />
      
      <BalanceCard
        id="2"
        from={{ id: '3', name: 'Mike Wilson' }}
        to={{ id: '1', name: 'John Doe' }}
        amount={15.75}
        onSettle={(id) => console.log('Settle debt:', id)}
      />
    </div>
  );
}