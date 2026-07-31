# EcoClean

EcoClean is a polished mock SaaS dashboard for municipal waste management. It blends premium page design, role-based workflows, and fully local demo data so the app feels production-ready without requiring any backend.

## What this project includes
- Fully designed landing page with hero section, feature panels, and role summaries
- Shared header and footer across landing, auth, and dashboard views
- Local mock authentication for Citizen, Collector, and Admin users
- Role-specific dashboards with task summaries, reports, and profile management
- Smooth static deployment using Vite + `HashRouter` for client-side routing
- Build-ready production bundle and local preview support

## Primary features
- Premium landing page with SaaS-style marketing sections
- Login and signup flow with demo credential autofill
- Citizen reporting experience using local mock data
- Collector workflow management and task progress panels
- Admin oversight, report management, and dashboard analytics
- Profile editing and reward redemption features

## Local development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open the app in your browser:
   ```text
   http://localhost:5173
   ```

## Demo login credentials
Use these mock accounts on the login page:

- Citizen
  - Email: `citizen@test.com`
  - Password: `Citizen123`
- Collector
  - Email: `collector@test.com`
  - Password: `Collector123`
- Admin
  - Email: `admin@test.com`
  - Password: `Admin123`

## Hosting and deployment
### Local production preview
Build the app and preview the static bundle locally:

```bash
npm run build
npm run preview
```

### Deploying to Vercel
This app is ready for static hosting. Use the following settings in Vercel:

- Root Directory: `.`
- Framework Preset: `Other`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

Because the app uses `HashRouter`, it works on static hosts without extra rewrite configuration.

## How the login page works
- The login page supports both **Sign in** and **Sign up** modes.
- Demo creds can be filled automatically with the quick buttons.
- Signup creates a local mock user in memory and navigates to the selected role dashboard.
- The app does not use a real backend; state reset occurs on refresh.

## What was improved
- Added a shared `SiteHeader` for navigation and improved landing-page realism.
- Updated `LoginPage.jsx` with a cleaner auth card, demo credential buttons, and consistent layout.
- Reworked `Footer.jsx` to use realistic product links and stronger visual branding.
- Improved the README with setup, hosting, login details, and feature descriptions.
- Fixed the login page JSX compile issue so the app now builds successfully.

## Notes for future upgrades
If you add real integrations later, use environment variables for secrets and keep all API keys out of the source code.
