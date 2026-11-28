import { getAuth } from 'firebase/auth';

// Web: Firebase saves the session in the browser automatically.
export function createAuth(app) {
  return getAuth(app);
}
