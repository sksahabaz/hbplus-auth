import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import { saveUserProfile } from '../services/userService';
import { isAllowedUser } from '../utils/isAllowedEmail';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      // Gate 2: block anyone outside the allowed domain.
      if (firebaseUser && !isAllowedUser(firebaseUser)) {
        await signOut(auth);
        setUser(null);
        setRole(null);
        setLoading(false);
        return;
      }

      if (firebaseUser) {
        try {
          setRole(await saveUserProfile(firebaseUser));
        } catch (error) {
          // If the database can't be reached, fall back to the lowest role.
          console.warn('Could not load user profile:', error.code, error.message);
          setRole('user');
        }
      } else {
        setRole(null);
      }

      setUser(firebaseUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ user, role, isAdmin: role === 'admin', loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
