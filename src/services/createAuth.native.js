import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Android/iOS: save the session in AsyncStorage so the user stays signed in.
export function createAuth(app) {
  try {
    return initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
  } catch {
    // Already initialised (for example after a fast refresh).
    return getAuth(app);
  }
}
