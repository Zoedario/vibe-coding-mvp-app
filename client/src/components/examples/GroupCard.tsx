import GroupCard from '../GroupCard';

export default function GroupCardExample() {
  const mockMembers = [
    { id: '1', name: 'John Doe' },
    { id: '2', name: 'Jane Smith' },
    { id: '3', name: 'Mike Wilson' },
    { id: '4', name: 'Sarah Johnson' }
  ];

  return (
    <div className="p-4 space-y-4">
      <GroupCard
        id="1"
        name="Apartment 202"
        members={mockMembers}
        recentActivity="John added grocery bill"
        timeAgo="2 hours ago"
        balance={-15.50}
        onClick={(id) => console.log('Group clicked:', id)}
      />
      
      <GroupCard
        id="2"
        name="Italy Trip 2024"
        members={mockMembers.slice(0, 3)}
        recentActivity="Jane paid for dinner"
        timeAgo="1 day ago"
        balance={42.30}
        onClick={(id) => console.log('Group clicked:', id)}
      />
    </div>
  );
}