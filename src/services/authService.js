import { signOut } from 'firebase/auth';
import { auth } from './firebase';
import { signInWithGoogle as googleSignIn } from './googleAuth';
import { isAllowedUser } from '../utils/isAllowedEmail';

export async function signInWithGoogle() {
  const user = await googleSignIn();
  if (!isAllowedUser(user)) {
    await signOut(auth);
    const error = new Error('Only verified @hbplus.fit accounts can sign in.');
    error.code = 'auth/domain-not-allowed';
    throw error;
  }
  return user;
}

export function signOutUser() {
  return signOut(auth);
}