# Project Lexor (Expo Router + React Native)

A mobile-first app for scanning exam papers and managing students, templates, and reports. Built with Expo SDK 53, Expo Router v5, and TypeScript.

## Quick Start

```bash
# 1) Install dependencies
npm install

# 2) Run the app (starts Expo)
npm run dev

# 3) Press 'a' for Android, 'i' for iOS, or open web UI
```

## Scripts
- `npm run dev`: Start Expo in development
- `npm run build:web`: Export a web build
- `npm run lint`: Run linting

## Tech Stack
- Expo 53, Expo Router 5 (typed routes enabled)
- React 19, React Native 0.79, TypeScript (strict)
- UI: expo-linear-gradient, lucide-react-native
- Navigation: @react-navigation/native & bottom tabs (via Expo Router)
- Camera: expo-camera
- Web: react-native-web

## App Structure
```
project/
  app/
    _layout.tsx            # Root Stack
    index.tsx              # Redirects to /auth/login
    +not-found.tsx         # 404-like route
    (tabs)/
      _layout.tsx          # Bottom Tab layout
      index.tsx            # Home (Dashboard)
      students.tsx         # Students list + scan action
      templates.tsx        # Exam templates
      reports.tsx          # Reports/analytics
    auth/
      login.tsx            # Login (simulated)
      signup.tsx           # Signup (simulated)
    camera-scanner.tsx     # Camera view, capture, preview
  hooks/
    useFrameworkReady.ts   # Signals framework ready on web
  assets/images/           # Icons & favicon (linked from app.json)
  package.json, app.json, tsconfig.json
```

## Features
- Authentication flow (mocked) → navigates to tabbed dashboard
- Students list with statuses; tap pending to start camera scanning
- Templates list with metadata and placeholder actions
- Reports page with KPIs, subject breakdown, and recent activity
- Camera scanner with permission gating, capture, preview, retake, confirm

## Navigation
- Root Stack in `app/_layout.tsx` registers: `auth/login`, `auth/signup`, `camera-scanner`, `(tabs)`, `+not-found`
- Tabs in `app/(tabs)/_layout.tsx`: Home, Students, Templates, Reports
- `app/index.tsx` redirects to `/auth/login`

## Configuration
- Entry: `expo-router/entry`
- Scheme: `myapp`
- Typed routes: enabled via `{ experiments: { typedRoutes: true } }`
- TS path alias: `@/*` → `./*`

## Environment & Permissions
- Ensure camera permissions are granted when accessing `camera-scanner`
- On web, `hooks/useFrameworkReady` calls `window.frameworkReady?.()` for harnessing

## Next Steps
- Replace simulated auth with API-backed auth and secure token storage
- Fetch real data for students/templates/reports
- Implement real image preview/upload in `camera-scanner.tsx`
- Add validation and error handling; consider state/query libs

## License
MIT