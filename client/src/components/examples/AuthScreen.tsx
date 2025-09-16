import AuthScreen from '../AuthScreen';

export default function AuthScreenExample() {
  return (
    <AuthScreen 
      onAuthSuccess={(user) => console.log('User authenticated:', user)}
    />
  );
}