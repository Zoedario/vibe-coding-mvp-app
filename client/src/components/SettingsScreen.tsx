import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  User, 
  Bell, 
  Moon, 
  Sun, 
  Shield, 
  CreditCard, 
  Download, 
  HelpCircle, 
  LogOut,
  Settings as SettingsIcon,
  ChevronRight
} from 'lucide-react';

interface SettingsScreenProps {
  currentUser: { id: string; email: string; name: string };
  onLogout: () => void;
}

export default function SettingsScreen({ currentUser, onLogout }: SettingsScreenProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [expenseReminders, setExpenseReminders] = useState(true);
  const [settlementReminders, setSettlementReminders] = useState(true);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleDarkModeToggle = (enabled: boolean) => {
    setIsDarkMode(enabled);
    console.log('Dark mode toggled:', enabled);
    
    // Toggle dark class on document
    if (enabled) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLogout = () => {
    console.log('Logout triggered');
    onLogout();
  };

  const settingsSections = [
    {
      title: 'Account',
      items: [
        {
          icon: User,
          label: 'Profile Settings',
          description: 'Update your personal information',
          action: () => console.log('Profile settings clicked'),
          testId: 'button-profile-settings'
        },
        {
          icon: Shield,
          label: 'Privacy & Security',
          description: 'Manage your privacy preferences',
          action: () => console.log('Privacy settings clicked'),
          testId: 'button-privacy-settings'
        }
      ]
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: Bell,
          label: 'Push Notifications',
          description: 'Receive notifications for new expenses',
          isToggle: true,
          value: notificationsEnabled,
          onToggle: setNotificationsEnabled,
          testId: 'toggle-notifications'
        },
        {
          icon: Bell,
          label: 'Expense Reminders',
          description: 'Reminders for unsettled expenses',
          isToggle: true,
          value: expenseReminders,
          onToggle: setExpenseReminders,
          testId: 'toggle-expense-reminders'
        },
        {
          icon: Bell,
          label: 'Settlement Reminders',
          description: 'Reminders to settle outstanding balances',
          isToggle: true,
          value: settlementReminders,
          onToggle: setSettlementReminders,
          testId: 'toggle-settlement-reminders'
        }
      ]
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: isDarkMode ? Moon : Sun,
          label: 'Dark Mode',
          description: 'Toggle between light and dark theme',
          isToggle: true,
          value: isDarkMode,
          onToggle: handleDarkModeToggle,
          testId: 'toggle-dark-mode'
        },
        {
          icon: CreditCard,
          label: 'Payment Methods',
          description: 'Manage Venmo and Cash App links',
          action: () => console.log('Payment methods clicked'),
          testId: 'button-payment-methods'
        },
        {
          icon: Download,
          label: 'Export Data',
          description: 'Download your expense history',
          action: () => console.log('Export data clicked'),
          testId: 'button-export-data'
        }
      ]
    },
    {
      title: 'Support',
      items: [
        {
          icon: HelpCircle,
          label: 'Help & FAQ',
          description: 'Get answers to common questions',
          action: () => console.log('Help clicked'),
          testId: 'button-help'
        }
      ]
    }
  ];

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Header */}
      <div className="bg-card border-b border-card-border px-4 py-3">
        <h1 className="text-xl font-semibold text-foreground">Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-20">
        {/* Profile Section */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src="" alt={currentUser.name} />
                <AvatarFallback className="text-lg">
                  {getInitials(currentUser.name)}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-foreground" data-testid="text-user-name">
                  {currentUser.name}
                </h2>
                <p className="text-sm text-muted-foreground" data-testid="text-user-email">
                  {currentUser.email}
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge variant="secondary" className="text-xs">
                    Free Plan
                  </Badge>
                  <Button variant="outline" size="sm" data-testid="button-upgrade-plan">
                    Upgrade
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings Sections */}
        {settingsSections.map((section) => (
          <div key={section.title} className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
              {section.title}
            </h3>
            
            <Card>
              <CardContent className="p-0">
                {section.items.map((item, index) => {
                  const Icon = item.icon;
                  
                  return (
                    <div key={index}>
                      <div className="flex items-center justify-between p-4">
                        <div className="flex items-center space-x-3 flex-1">
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                            <Icon className="w-5 h-5 text-muted-foreground" />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-foreground">{item.label}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {item.isToggle ? (
                            <Switch
                              checked={item.value}
                              onCheckedChange={item.onToggle}
                              data-testid={item.testId}
                            />
                          ) : (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={item.action}
                              data-testid={item.testId}
                            >
                              <ChevronRight className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                      {index < section.items.length - 1 && <Separator />}
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        ))}

        {/* Logout Button */}
        <Card>
          <CardContent className="p-4">
            <Button
              variant="destructive"
              className="w-full"
              onClick={handleLogout}
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </CardContent>
        </Card>

        {/* App Info */}
        <div className="text-center space-y-2">
          <p className="text-xs text-muted-foreground">
            SplitEase v1.0.0
          </p>
          <div className="flex justify-center space-x-4">
            <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </button>
            <button className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}