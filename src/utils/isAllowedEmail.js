import { ALLOWED_DOMAIN } from '../config/constants';

export function isAllowedEmail(email) {
  if (typeof email !== 'string') return false;
  return email.trim().toLowerCase().endsWith('@' + ALLOWED_DOMAIN);
}

export function isAllowedUser(user) {
  return Boolean(user && user.emailVerified && isAllowedEmail(user.email));
}