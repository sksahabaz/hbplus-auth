import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';

// Saves the signed-in user to users/{uid} and returns their role.
// First login creates the profile with role "user". Later logins only refresh name, photo and time.
export async function saveUserProfile(user) {
  const ref = doc(db, 'users', user.uid);
  const snapshot = await getDoc(ref);

  const details = {
    name: user.displayName || '',
    photoURL: user.photoURL || '',
    lastLoginAt: serverTimestamp(),
  };

  if (snapshot.exists()) {
    await updateDoc(ref, details);
    return snapshot.data().role;
  }

  await setDoc(ref, {
    ...details,
    email: user.email,
    role: 'user',
    createdAt: serverTimestamp(),
  });
  return 'user';
}

// Admin only (Firestore Rules block everyone else): all users, newest login first.
export async function listUsers() {
  const snapshot = await getDocs(query(collection(db, 'users'), orderBy('lastLoginAt', 'desc')));
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}
