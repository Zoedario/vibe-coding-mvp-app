import { Users, Receipt, Scale, MessageCircle, Settings } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export type TabType = 'groups' | 'expenses' | 'balances' | 'chat' | 'settings';

interface BottomNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  unreadCount?: number;
}

export default function BottomNavigation({ activeTab, onTabChange, unreadCount = 0 }: BottomNavigationProps) {
  const tabs = [
    { id: 'groups' as TabType, icon: Users, label: 'Groups' },
    { id: 'expenses' as TabType, icon: Receipt, label: 'Expenses' },
    { id: 'balances' as TabType, icon: Scale, label: 'Balances' },
    { id: 'chat' as TabType, icon: MessageCircle, label: 'Chat' },
    { id: 'settings' as TabType, icon: Settings, label: 'Settings' }
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-card-border safe-area-pb">
      <div className="flex justify-around items-center py-2 px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => {
                console.log(`Navigation to ${tab.label} triggered`);
                onTabChange(tab.id);
              }}
              className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-colors relative min-w-0 flex-1 hover-elevate ${
                isActive 
                  ? 'text-primary' 
                  : 'text-muted-foreground'
              }`}
              data-testid={`tab-${tab.id}`}
            >
              <div className="relative">
                <Icon className={`h-5 w-5 ${isActive ? 'text-primary' : ''}`} />
                {tab.id === 'chat' && unreadCount > 0 && (
                  <Badge 
                    variant="destructive" 
                    className="absolute -top-2 -right-2 h-4 w-4 p-0 flex items-center justify-center text-xs min-w-4"
                    data-testid="badge-unread-count"
                  >
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </Badge>
                )}
              </div>
              <span className={`text-xs mt-1 truncate ${isActive ? 'text-primary font-medium' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}