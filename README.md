# EcoClean

EcoClean is a responsive mock-first waste management dashboard for citizens, collectors, and administrators. It uses local mock data and local state only, so it can be deployed on Vercel without any API keys or backend services.

## Features
- Citizen reporting dashboard with mock complaint submission
- Collector task board with mock assignment updates
- Admin overview with mock fleet and report management
- Responsive layout for desktop and mobile
- Fully local mock data and no external API dependency

## Local development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```

## Deployment on Vercel
This project is ready to deploy as a static React app.

### Recommended Vercel setup
1. Push the repository to GitHub or connect your Git provider.
2. In Vercel, create a new project and import this repository.
3. Use these settings in the Vercel dashboard:
   - Framework Preset: `Other`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Add `vercel.json` to the root of the project (already included).
5. Deploy the project.

### Local build verification
Before pushing to Vercel, verify locally:
```bash
npm install
npm run build
```
If the build succeeds, Vercel will be able to deploy the app successfully.

### Route handling for Vercel
The `vercel.json` file includes a fallback route that sends all client-side routes to `index.html`, which enables React Router to work correctly.

### Security notes
- This app is fully mock-based and does not require any API keys for the hosted version.
- Do not commit any real Firebase or Gemini credentials.
- If you add live integrations later, store secrets in Vercel environment variables instead of the source code.
