import { GoogleSignin, isSuccessResponse } from '@react-native-google-signin/google-signin';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { auth } from './firebase';

GoogleSignin.configure({
  webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
});

export async function signInWithGoogle() {
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  await signOutGoogle(); // always show the account picker

  const response = await GoogleSignin.signIn();
  if (!isSuccessResponse(response)) {
    const error = new Error('Sign-in cancelled.');
    error.code = 'auth/popup-closed-by-user'; // treated as a silent cancel
    throw error;
  }

  const credential = GoogleAuthProvider.credential(response.data.idToken);
  const result = await signInWithCredential(auth, credential);
  return result.user;
}

export async function signOutGoogle() {
  try {
    await GoogleSignin.signOut();
  } catch {
    // Not signed in to Google on this device: nothing to clear.
  }
}
