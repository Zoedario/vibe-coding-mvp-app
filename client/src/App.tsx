import { useState } from 'react';
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Import screens
import AuthScreen from '@/components/AuthScreen';
import GroupsScreen from '@/components/GroupsScreen';
import ExpensesScreen from '@/components/ExpensesScreen';
import BalancesScreen from '@/components/BalancesScreen';
import ChatScreen from '@/components/ChatScreen';
import SettingsScreen from '@/components/SettingsScreen';
import BottomNavigation, { TabType } from '@/components/BottomNavigation';

interface User {
  id: string;
  email: string;
  name: string;
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('groups');

  const handleAuthSuccess = (user: User) => {
    console.log('User authenticated:', user);
    setCurrentUser(user);
  };

  const handleLogout = () => {
    console.log('User logged out');
    setCurrentUser(null);
    setActiveTab('groups');
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'groups':
        return <GroupsScreen />;
      case 'expenses':
        return <ExpensesScreen />;
      case 'balances':
        return <BalancesScreen />;
      case 'chat':
        return <ChatScreen />;
      case 'settings':
        return <SettingsScreen currentUser={currentUser!} onLogout={handleLogout} />;
      default:
        return <GroupsScreen />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          {!currentUser ? (
            <AuthScreen onAuthSuccess={handleAuthSuccess} />
          ) : (
            <div className="flex flex-col h-screen">
              <div className="flex-1 overflow-hidden">
                {renderScreen()}
              </div>
              <BottomNavigation 
                activeTab={activeTab} 
                onTabChange={setActiveTab}
                unreadCount={2} // todo: get real unread count
              />
            </div>
          )}
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
