# HB+ Staff Sign-in

A cross-platform app (web, Android, iOS) built with **Expo + React Native + React Native Web**.
Staff sign in with Google, and **only verified `@hbplus.fit` accounts** can reach the dashboard.

**Live demo:** https://hbplus-staff-login1.netlify.app

---

## Features

- Google sign-in (Firebase Authentication)
- Access limited to verified `@hbplus.fit` emails, checked in two places
- Protected dashboard with profile (photo, name, email)
- Logout, with the Back button blocked after logout
- Session kept on refresh
- Loading states, friendly error messages
- Responsive layout (phone and desktop)

## Tech stack

| Area | Choice |
|---|---|
| App | Expo SDK 58, React Native, React Native Web |
| Language | JavaScript |
| Routing | Expo Router (file-based, route groups) |
| Auth | Firebase Authentication with the Google provider |
| State | React Context (`AuthProvider`, `useAuth`) |
| Hosting | Netlify |

## Authentication flow & domain restriction

```
Login screen ── tap ──▶ Google popup ──▶ Firebase ──▶ user
                                                   │
         Gate 1: authService  ── not allowed? ──▶ sign out + error banner
                                                   │
         Gate 2: AuthContext (every auth change, incl. refresh)
                                                   │ allowed
                                                   ▼
                      (protected)/_layout guard ──▶ Dashboard
```

A user is allowed only if `emailVerified` is true **and** the email, trimmed and lowercased, ends with `@hbplus.fit`.

## Project structure

```
app/
  _layout.js              Root layout, wraps the app in AuthProvider
  index.js                Redirects to /dashboard or /login
  login.js                Login screen
  (protected)/
    _layout.js            Guard: spinner, redirect, or show page
    dashboard.js          Profile + logout
src/
  components/             GoogleSignInButton, UserCard, ErrorBanner, LoadingScreen
  context/AuthContext.js  Auth state + domain check (Gate 2)
  services/               firebase.js, authService.js (Gate 1), googleAuth.web.js / .native.js
  utils/                  isAllowedEmail.js, authErrors.js
  config/constants.js     ALLOWED_DOMAIN = 'hbplus.fit'
netlify.toml              Build settings + SPA rewrite
```

## Run it locally

**Needs:** Node 18 or newer, and a Firebase project with the Google sign-in provider enabled.

```bash
git clone https://github.com/sksahabaz/hbplus-auth.git
cd hbplus-auth
npm install
cp .env.example .env        # Windows: copy .env.example .env
```

Fill in `.env` with your Firebase web app config (Firebase Console → Project settings → Your apps).

```bash
npx expo start --web        # dev server at http://localhost:8081
```

## Deployment (Netlify)

`netlify.toml` holds the settings:

- Build command: `npx expo export --platform web`
- Publish folder: `dist`
- Rewrite: `/*` → `/index.html` (200), so refreshing `/dashboard` works

Add the six `EXPO_PUBLIC_FIREBASE_*` variables in Netlify → Site configuration → Environment variables, and add the Netlify domain to Firebase → Authentication → Settings → Authorized domains.

## Security notes

- No secrets in the repo: `.env` is git-ignored, and `.env.example` shows the keys with empty values.
- The Firebase web config (`EXPO_PUBLIC_*`) is public by design. It identifies the project, and access is controlled by Firebase authorized domains and the domain check.
- The domain check runs in the client, which is enough for this app because it stores no data. If a database is added, server-side rules (for example Firestore Rules checking `request.auth.token.email`) must enforce the domain too.

## Known limitations / next steps

- Google sign-in on Android and iOS needs a native development build (`@react-native-google-signin/google-signin` + EAS Build). The web version is complete, and mobile sign-in is the next step.
