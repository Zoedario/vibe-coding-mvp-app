import SettingsScreen from '../SettingsScreen';

export default function SettingsScreenExample() {
  const mockUser = {
    id: '1',
    email: 'demo@splitease.com',
    name: 'Demo User'
  };

  return (
    <SettingsScreen 
      currentUser={mockUser}
      onLogout={() => console.log('Logout triggered')}
    />
  );
}