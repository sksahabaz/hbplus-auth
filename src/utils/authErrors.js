const MESSAGES = {
  'auth/domain-not-allowed': 'Only @hbplus.fit Google accounts can sign in.',
  'auth/popup-blocked': 'Your browser blocked the sign-in popup. Please allow popups and try again.',
  'auth/network-request-failed': 'Network error. Check your internet connection and try again.',
  'auth/unauthorized-domain': 'This website is not allowed to sign in yet. Please contact the admin.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
};

const SILENT = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request'];

export function getAuthErrorMessage(code) {
  if (SILENT.includes(code)) return null;
  return MESSAGES[code] || 'Sign-in failed. Please try again.';
}
