import { useState } from 'react';
import BottomNavigation, { TabType } from '../BottomNavigation';

export default function BottomNavigationExample() {
  const [activeTab, setActiveTab] = useState<TabType>('groups');

  return (
    <div className="relative h-20">
      <BottomNavigation 
        activeTab={activeTab}
        onTabChange={setActiveTab}
        unreadCount={3}
      />
    </div>
  );
}