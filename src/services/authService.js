import { signOut } from 'firebase/auth';
import { auth } from './firebase';
import { signInWithGoogle as googleSignIn, signOutGoogle } from './googleAuth';
import { isAllowedUser } from '../utils/isAllowedEmail';

export async function signInWithGoogle() {
  const user = await googleSignIn();
  if (!isAllowedUser(user)) {
    await signOutUser();
    const error = new Error('Only verified @hbplus.fit accounts can sign in.');
    error.code = 'auth/domain-not-allowed';
    throw error;
  }
  return user;
}

export async function signOutUser() {
  await signOutGoogle();
  return signOut(auth);
}
