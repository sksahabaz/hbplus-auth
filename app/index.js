import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import LoadingScreen from '../src/components/LoadingScreen';

export default function Index() {
  const { user, loading } = useAuth();
  if (loading) return <LoadingScreen />;
  return <Redirect href={user ? '/dashboard' : '/login'} />;
}
