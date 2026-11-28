# HB+ Staff Sign-in

A cross-platform app (web, Android, iOS) built with **Expo + React Native + React Native Web**.
Staff sign in with Google, and **only verified `@hbplus.fit` accounts** can reach the dashboard.

**Live demo (web):** https://hbplus-staff-login1.netlify.app
**Android APK:** https://expo.dev/accounts/sksahabaz/projects/hbplus-auth/builds/82272374-e4fe-4266-9a2a-f4be8745db44 (open on an Android phone, tap Install)

---

## Features

- Google sign-in (Firebase Authentication)
- Access limited to verified `@hbplus.fit` emails, checked in two places
- Protected dashboard with profile (photo, name, email)
- Logout, with the Back button blocked after logout
- Session kept on refresh (web) and on app restart (Android)
- Loading states, friendly error messages
- Responsive, minimal UI from one shared theme (phone and desktop)
- Users saved in Firestore on login (name, email, photo, role, last login)
- Role-based access: `user` / `admin` badge, admin-only panel listing all staff
- Firestore Security Rules enforce the domain and roles on the server

## Tech stack

| Area | Choice |
|---|---|
| App | Expo SDK 58, React Native, React Native Web |
| Language | JavaScript |
| Routing | Expo Router (file-based, route groups) |
| Auth | Firebase Authentication with the Google provider |
| State | React Context (`AuthProvider`, `useAuth`) |
| Database | Cloud Firestore (`users` collection) + Security Rules |
| Native sign-in | `@react-native-google-signin/google-signin` → Firebase credential |
| Hosting | Netlify (web), EAS Build (Android APK) |

## Authentication flow & domain restriction

```
Login screen ── tap ──▶ Google (web: popup | Android: native account picker)
                                    │ ID token
                                    ▼
                               Firebase ──▶ user
                                                   │
         Gate 1: authService  ── not allowed? ──▶ sign out + error banner
                                                   │
         Gate 2: AuthContext (every auth change, incl. refresh)
                                                   │ allowed
                                                   ▼
                      (protected)/_layout guard ──▶ Dashboard
```

Web uses `signInWithPopup`. Android uses the native Google Sign-In SDK, which returns an ID token that is exchanged with `signInWithCredential`. Metro picks the right file (`googleAuth.web.js` / `googleAuth.native.js`), so the screens and the domain check are shared.

A user is allowed only if `emailVerified` is true **and** the email, trimmed and lowercased, ends with `@hbplus.fit`.

The same rule is enforced a third time on the server by **Firestore Security Rules** (`firestore.rules`), which check the signed-in user's Google token. A modified client still can't read or write data.

## Database & roles

```
Sign in ─▶ gates pass ─▶ saveUserProfile ─▶ users/{uid}
                            new user:  { email, name, photoURL, role: "user", createdAt, lastLoginAt }
                            returning: refresh name, photo, lastLoginAt (role untouched)
                                   │
                       AuthContext exposes { user, role, isAdmin }
                ┌──────────────────┴──────────────────┐
           role = user                           role = admin
      Dashboard + "User" badge      Dashboard + "Admin" badge + Admin panel (/admin)
```

| Rule (`firestore.rules`) | Effect |
|---|---|
| read | own profile; admins can read all |
| create | only your own profile, and role must be `user` |
| update | own profile, but `role` and `email` can't change |
| delete | never from the app |

**Making an admin:** Firebase Console → Firestore → `users` → pick the user → set `role` to `admin`. The app can never promote anyone, so nobody can make themselves admin.

**Route protection (defense in depth):** `(protected)/_layout.js` sends signed-out users to `/login`; `admin.js` sends non-admins to `/dashboard`; Firestore Rules refuse the data on the server.

## Project structure

```
app/
  _layout.js              Root layout, wraps the app in AuthProvider
  index.js                Redirects to /dashboard or /login
  login.js                Login screen
  (protected)/
    _layout.js            Guard: spinner, redirect, or show page
    dashboard.js          Profile, role badge, logout
    admin.js              Admin-only user list
src/
  components/             GoogleSignInButton, UserCard, ErrorBanner, LoadingScreen, BrandMark, RoleBadge
  context/AuthContext.js  Auth state, role, domain check (Gate 2)
  services/               firebase.js, authService.js (Gate 1),
                          googleAuth.web.js / .native.js, createAuth.web.js / .native.js,
                          userService.js (Firestore profile + user list)
  utils/                  isAllowedEmail.js, authErrors.js
  config/constants.js     ALLOWED_DOMAIN = 'hbplus.fit'
  config/theme.js         Shared colors, spacing, shapes
assets/                   App icon, adaptive icon, favicon, logo.png
firestore.rules           Firestore Security Rules (paste into Firebase Console → Firestore → Rules)
app.json                  App config (package name, Google Sign-In plugin)
eas.json                  EAS build profiles (preview = APK)
netlify.toml              Build settings + SPA rewrite
```

## Run it locally

**Needs:** Node 18 or newer, and a Firebase project with the Google sign-in provider enabled and a Firestore database (production mode). Publish `firestore.rules` in Firestore → Rules.

```bash
git clone https://github.com/sksahabaz/hbplus-auth.git
cd hbplus-auth
npm install
cp .env.example .env        # Windows: copy .env.example .env
```

Fill in `.env` with your Firebase web app config (Firebase Console → Project settings → Your apps), and set `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` to the Web client ID (Firebase → Authentication → Google provider → Web SDK configuration). Android needs it.

```bash
npx expo start --web        # dev server at http://localhost:8081
```

## Deployment (Netlify)

`netlify.toml` holds the settings:

- Build command: `npx expo export --platform web`
- Publish folder: `dist`
- Rewrite: `/*` → `/index.html` (200), so refreshing `/dashboard` works

Add the six `EXPO_PUBLIC_FIREBASE_*` variables in Netlify → Site configuration → Environment variables, and add the Netlify domain to Firebase → Authentication → Settings → Authorized domains.

## Run on Android

**Install:** open the APK link above on an Android phone, then tap Install (allow "install unknown apps" if asked).

**Build it yourself** (Google Sign-In is native code, so Expo Go can't run it):

```bash
npm install -g eas-cli
eas login
eas credentials -p android                       # shows the keystore SHA-1
eas env:push --environment preview --path .env   # send env vars to EAS
eas build -p android --profile preview           # builds an installable .apk
```

Firebase setup for Android: add an Android app with package `com.sksahabaz.hbplusauth`, and add the keystore's **SHA-1** fingerprint in Project settings. If they don't match, Google returns `DEVELOPER_ERROR`.

## Testing the domain rule

- Personal Gmail → blocked with "Access restricted. Please login using your official domain email." (web and Android).
- Allow path, database and roles: I don't have an `@hbplus.fit` account, so I tested them by temporarily allowing `gmail.com` in `constants.js` and in the Firestore Rules, then reverted both. HB+ accounts can sign in directly.
- Admin: promoted my test user in the console, checked the badge and the admin panel; a normal user typing `/admin` is sent back to the dashboard.

## Security notes

- No secrets in the repo: `.env` is git-ignored, and `.env.example` shows the keys with empty values.
- The Firebase web config (`EXPO_PUBLIC_*`) is public by design. It identifies the project, and access is controlled by Firebase authorized domains and the domain check.
- The domain and roles are enforced on the server by Firestore Security Rules (`request.auth.token.email`, `email_verified`, and the stored role), not only in the client.
- Tokens are handled by the Firebase SDK (stored and refreshed automatically); the app never stores tokens itself.

## Known limitations / next steps

- **iOS is not built or tested.** The code is shared and iOS-ready, but building needs a Mac or a paid Apple Developer account. Steps: add an iOS app in Firebase, set the `iosUrlScheme` option on the Google Sign-In plugin, then run `eas build -p ios`.
- Roles are assigned in the Firebase Console; there is no in-app role editor.
