## Project Lexor – Code Context

### Stack
- **Framework**: Expo SDK 53 with **Expo Router v5** (typed routes enabled)
- **Language**: TypeScript (strict)
- **React versions**: React 19, React Native 0.79
- **UI**: expo-linear-gradient, @expo/vector-icons, lucide-react-native
- **Navigation**: @react-navigation/native and @react-navigation/bottom-tabs via Expo Router
- **Camera**: expo-camera
- **Web**: react-native-web

### App Configuration
- Entry: `expo-router/entry` (from `package.json`)
- App config: `app.json` (icon, web bundler, scheme `myapp`, new arch enabled)
- TS config: `tsconfig.json` (paths alias `@/*` -> `./*`, strict mode)

### Routing Overview (Expo Router)
- `app/_layout.tsx`: Root `Stack` with hidden headers; registers `auth/login`, `auth/signup`, `camera-scanner`, `(tabs)`, `+not-found`
- `app/index.tsx`: Redirects to `/auth/login` (placeholder auth gate)
- `app/(tabs)/_layout.tsx`: Bottom tabs
  - `/(tabs)/index` → Home (Dashboard)
  - `/(tabs)/students` → Students list + scan flow
  - `/(tabs)/templates` → Exam templates
  - `/(tabs)/reports` → Reports & analytics

### Screens and Responsibilities
- `auth/login.tsx`
  - Email/password inputs; simulated login then `router.replace('/(tabs)')`
- `auth/signup.tsx`
  - Full name, email, password/confirm, T&C; simulated signup → tabs
- `camera-scanner.tsx`
  - Camera permission gate; live camera; capture/preview/retake/confirm
  - Success path shows alert and navigates back; accepts `studentId`, `studentName`
- `(tabs)/index.tsx` (Home)
  - Quick navigation to Students/Templates/Reports; simple stats
- `(tabs)/students.tsx`
  - Mock dataset; tap pending → `/camera-scanner?studentId=...&studentName=...`
  - Checked students show marks and last-checked via alert
- `(tabs)/templates.tsx`
  - Mock templates list; basic actions placeholders
- `(tabs)/reports.tsx`
  - Mock KPIs, subject breakdown, recent activity
- `+not-found.tsx`
  - Default 404-like route

### Hook
- `hooks/useFrameworkReady.ts`
  - Calls `window.frameworkReady?.()` on mount (useful for test harnesses/web)

### Styling & Theme
- Dark theme with green accent `#2ECC71`; gradients, rounded cards; custom headers

### Data & State
- Local component state only (mocked arrays)
- No persistence/API; auth is simulated

### Navigation Contracts
- Post-auth: `router.replace('/(tabs)')`
- Start scan: `router.push('/camera-scanner?studentId=ID&studentName=NAME')`

### Scripts
- `npm run dev`: Start Expo
- `npm run build:web`: Export for web
- `npm run lint`: Lint

### Future Work
- Real auth & secure storage
- Fetch real data for students/templates/reports
- Implement real image capture preview and upload
- Introduce state/query management (e.g., React Query/Zustand)
- Validation and error handling

### Directory Map
- `app/` → route-based screens/layouts
- `hooks/` → shared hooks
- `assets/` → app icons/favicons used by Expo